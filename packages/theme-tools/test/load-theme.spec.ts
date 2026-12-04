/*
 * `loadTheme` — Style Dictionary (DTCG) token parsing.
 *
 * `loadTheme` reads a `theme.tokens.json` (the `colors` group, DTCG `$type`/
 * `$value` leaves) and converts it to the generator's `Theme`. This suite
 * covers the conversion rules — `neutral` -> `grey`, alias colors skipped,
 * non-color groups ignored, palette/origin/on-origin mapping — plus the error
 * cases that must reject rather than emit a partial theme.
 */
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { loadTheme } from '../src/load-theme.js';
import { ThemeValidationError } from '../src/types/generate.js';
import type { Theme } from '../src/types/theme.js';

const tokensFixture = fileURLToPath(
	new URL('./fixtures/db-tokens.json', import.meta.url)
);

let tmp: string;

/** Write an ad-hoc tokens file in a temp dir and return its path. */
const writeTokens = (name: string, data: unknown): string => {
	const path = join(tmp, name);
	writeFileSync(path, JSON.stringify(data), 'utf8');
	return path;
};

beforeAll(() => {
	tmp = mkdtempSync(join(tmpdir(), 'theme-tools-load-'));
});

afterAll(() => {
	rmSync(tmp, { recursive: true, force: true });
});

describe('loadTheme — token conversion', () => {
	let theme: Theme;

	beforeAll(async () => {
		theme = await loadTheme(tokensFixture);
	});

	it('keeps the grey baseline color', () => {
		// grey step 0 light channel is grey.0; dark is the mirror (14).
		expect(theme.colors.grey[0]).toEqual(['#000000', '#ffffff']);
	});

	it('keeps concrete colors with expanded palette + origin', () => {
		expect(Object.keys(theme.colors)).toContain('blue');
		// origin-default is [light.default, dark.default].
		expect(theme.colors.blue['origin-default']).toEqual([
			'#144bb8',
			'#144bb8'
		]);
		// on-origin-default is [light.default, dark.default].
		expect(theme.colors.blue['on-origin-default']).toEqual([
			'#ffffff',
			'#ffffff'
		]);
	});

	it('reads the vibrant anchors, identical in both schemes', () => {
		const [light, dark] = theme.colors.blue['vibrant-default'];
		expect(light).toMatch(/^#[0-9a-f]{6}$/);
		expect(dark).toBe(light);
		expect(theme.colors.blue['on-vibrant-default'][0]).toMatch(
			/^#[0-9a-f]{6}$/
		);
	});

	it('gives a tinted color the built-in vibrant-content mapping', () => {
		// Figma: basic/light/text -> palette.6, basic/dark/text -> palette.9
		expect(theme.colors.blue.mappings.vibrantContent?.basic.text).toEqual({
			light: 6,
			dark: 9
		});
	});

	it('gives the neutral colors no vibrant-content mapping', () => {
		expect(theme.colors.grey.mappings.vibrantContent).toBeUndefined();
		expect(theme.colors.neutral.mappings.vibrantContent).toBeUndefined();
	});

	it('resolves the semantic aliases to the palette of their target', () => {
		expect(theme.colors.primary).toEqual(theme.colors.red);
		expect(theme.colors.informational).toEqual(theme.colors.blue);
		expect(theme.colors.neutral[0]).toEqual(theme.colors.grey[0]);
	});

	it('records the semantic aliases, so they share the rules of their target', () => {
		expect(theme.aliases).toEqual({
			primary: 'red',
			neutral: 'grey',
			informational: 'blue',
			successful: 'green',
			warning: 'orange',
			critical: 'red'
		});
	});

	it('ignores non-color token groups (border radii)', () => {
		expect(Object.keys(theme.colors)).not.toContain('border');
	});

	it('exposes the concrete and the semantic colors of the fixture', () => {
		expect(Object.keys(theme.colors).sort()).toEqual([
			'blue',
			'critical',
			'green',
			'grey',
			'informational',
			'neutral',
			'orange',
			'primary',
			'red',
			'successful',
			'warning'
		]);
	});
});

describe('loadTheme — error handling', () => {
	it('rejects when the file cannot be read', async () => {
		await expect(
			loadTheme(join(tmp, 'does-not-exist.json'))
		).rejects.toBeInstanceOf(ThemeValidationError);
	});

	it('rejects invalid JSON', async () => {
		const path = join(tmp, 'bad.json');
		writeFileSync(path, '{ not json', 'utf8');
		await expect(loadTheme(path)).rejects.toThrow(/not valid JSON/);
	});

	it('rejects when the `colors` group is missing', async () => {
		const path = writeTokens('no-colors.json', { other: {} });
		await expect(loadTheme(path)).rejects.toThrow(/"colors"/);
	});

	it('rejects when no concrete colors remain after filtering', async () => {
		// Only an alias color + a non-color group: nothing concrete survives.
		const path = writeTokens('only-alias.json', {
			colors: {
				informational: {
					0: { $type: 'color', $value: '{colors.blue.0}' }
				},
				border: {
					radius: { sm: { $type: 'dimension', $value: '1rem' } }
				}
			}
		});
		await expect(loadTheme(path)).rejects.toThrow(/no concrete colors/);
	});

	it('rejects a concrete color missing palette steps, naming the gap', async () => {
		const path = writeTokens('incomplete.json', {
			colors: {
				blue: {
					0: { $type: 'color', $value: '#010d29' }
					// steps 1..14 + origin + on.origin all missing
				}
			}
		});
		await expect(loadTheme(path)).rejects.toThrow(/blue/);
	});

	it('rejects a vibrant-content step that references another color', async () => {
		const tokens = JSON.parse(readFileSync(tokensFixture, 'utf8'));
		tokens.colors.blue['vibrant-content'] = {
			basic: {
				light: { text: { $type: 'color', $value: '{colors.grey.6}' } }
			}
		};
		const path = writeTokens('foreign-ref.json', tokens);
		await expect(loadTheme(path)).rejects.toThrow(
			/vibrant-content\.basic\.light\.text/
		);
	});

	it('rejects a theme without a required semantic color', async () => {
		const tokens = JSON.parse(readFileSync(tokensFixture, 'utf8'));
		delete tokens.colors.primary;
		const path = writeTokens('no-primary.json', tokens);
		await expect(loadTheme(path)).rejects.toThrow(
			/required semantic color "primary"/
		);
	});

	it('rejects a semantic color that maps onto an unknown color', async () => {
		const tokens = JSON.parse(readFileSync(tokensFixture, 'utf8'));
		tokens.colors.primary['0'].$value = '{colors.lilac.0}';
		const path = writeTokens('unknown-target.json', tokens);
		await expect(loadTheme(path)).rejects.toThrow(
			/"primary" must reference a concrete color/
		);
	});
});

describe('loadTheme — semanticColors mapping', () => {
	/** A DTCG color alias token onto the origin of a color. */
	const token = (color: string) => ({
		$type: 'color',
		$value: `{colors.${color}.origin.base}`
	});
	const mapping = {
		neutral: 'grey',
		primary: 'green',
		informational: 'blue',
		successful: 'green',
		warning: 'orange',
		critical: 'red'
	};
	/**
	 * The fixture with a top-level `semanticColors` token group and semantic
	 * copies under `colors`.
	 */
	const withMapping = (
		targets: Record<string, string | undefined>
	): Record<string, any> => {
		const tokens = JSON.parse(readFileSync(tokensFixture, 'utf8'));
		/*
		 * The copies under `colors` (exported for Figma) point somewhere else
		 * on purpose: the mapping has to win.
		 */
		tokens.colors.primary['0'].$value = '{colors.blue.0}';
		// Another alias color (the Theme Builder exports `brand`) is ignored too.
		tokens.colors.brand = structuredClone(tokens.colors.primary);
		tokens.semanticColors = Object.fromEntries(
			Object.entries(targets)
				.filter(([, target]) => target !== undefined)
				.map(([name, target]) => [name, token(target!)])
		);
		return tokens;
	};

	it('maps the semantic colors from the `semanticColors` tokens and ignores their copies under `colors`', async () => {
		const theme = await loadTheme(
			writeTokens('semantic-colors.json', withMapping(mapping))
		);
		expect(theme.aliases).toEqual(mapping);
		expect(theme.colors).not.toHaveProperty('brand');
		expect(theme.colors.primary).toBe(theme.colors.green);
		expect(theme.colors.critical).toBe(theme.colors.red);
	});

	it('ignores the group metadata', async () => {
		const tokens = withMapping(mapping);
		tokens.semanticColors.$description = 'Semantic color -> color family.';
		const theme = await loadTheme(
			writeTokens('semantic-colors-description.json', tokens)
		);
		expect(theme.aliases).toEqual(mapping);
	});

	it('requires every semantic color in the mapping', async () => {
		const tokens = withMapping({ ...mapping, primary: undefined });
		delete tokens.colors.primary;
		await expect(
			loadTheme(writeTokens('semantic-colors-missing.json', tokens))
		).rejects.toThrow(/required semantic color "primary"/);
	});

	it('rejects an entry that is not a reference to a color', async () => {
		const tokens = withMapping(mapping);
		tokens.semanticColors.primary = { $type: 'color', $value: '#ec0016' };
		await expect(
			loadTheme(writeTokens('semantic-colors-literal.json', tokens))
		).rejects.toThrow(
			/semanticColors\.primary must be a token referencing a color of the theme/
		);
	});

	it('rejects a mapping onto an unknown color', async () => {
		await expect(
			loadTheme(
				writeTokens(
					'semantic-colors-unknown.json',
					withMapping({ ...mapping, primary: 'lilac' })
				)
			)
		).rejects.toThrow(
			/semanticColors\.primary must name a concrete color of the theme, got "lilac"/
		);
	});
});
