/*
 * Content modes: `[data-vibrant-content="true"]` and `[data-emphasis="low"]`.
 *
 * `[data-vibrant-content="true"]` overwrites the regular text, visual and
 * border tokens with the tinted colors of the current material and color —
 * there are no separate vibrant-content tokens. The `grey` / `neutral` colors
 * have no vibrant tint, so their vibrant-content colors are their regular
 * colors. High contrast never applies vibrant content. There are no
 * `-pressed` and no `-vibrant` tokens anymore.
 */
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { generate, loadTheme } from '../src/index.js';

const theme = await loadTheme(
	fileURLToPath(
		new URL('./fixtures/vite-app/theme.tokens.json', import.meta.url)
	)
);
const css = generate(theme, { layer: false });
const materialCss = css.slice(
	0,
	css.indexOf('@layer material-high-contrast {')
);

const VIBRANT = '[data-vibrant-content="true"]';
const GUARD = ':where(:not([data-contrast="more"] *))';

/**
 * The declared value of a property in the first rule whose selector list
 * contains exactly this selector line.
 */
const valueOf = (selector: string, prop: string): string =>
	valueIn(materialCss, selector, prop);

/** `valueOf` for another part of the generated CSS. */
function valueIn(source: string, selector: string, prop: string): string {
	for (const block of source.split('}\n')) {
		// Skip the header of an enclosing at-rule (`@media … {`, `@layer … {`).
		const body = block.replace(/^(?:\s*@[^{;]*\{)*\s*/, '');
		/*
		 * The generator writes every selector with the same values into one
		 * rule, so the selector may be anywhere in the list.
		 */
		const selectorList = body.slice(0, body.indexOf(' {\n'));
		if (
			!selectorList
				.split(',\n')
				.map((part) => part.trim())
				.includes(selector)
		) {
			continue;
		}
		const match = new RegExp(`${prop}: ([^;]+);`).exec(body);
		if (match) {
			return match[1];
		}
	}
	throw new Error(`no ${prop} in "${selector}"`);
}

/**
 * The declared value of a property in the first rule whose selector list
 * contains exactly this selector (anywhere in the list).
 */
const valueWith = (selector: string, prop: string): string => {
	for (const block of materialCss.split('}\n')) {
		const body = block.trimStart();
		const selectorList = body.slice(0, body.indexOf(' {\n'));
		if (!selectorList.split(',\n').includes(selector)) {
			continue;
		}
		const match = new RegExp(`${prop}: ([^;]+);`).exec(body);
		if (match) {
			return match[1];
		}
	}
	throw new Error(`no ${prop} with "${selector}"`);
};

/** The selector of the vibrant-content rule of a material selector. */
const vibrant = (selector: string): string => `${selector}${VIBRANT}${GUARD}`;

/** `light-dark(light, dark)` of two palette steps, as emitted. */
const steps = (color: string, light: number, dark: number): string =>
	`light-dark(${theme.colors[color][light][0]}, ${theme.colors[color][dark][0]})`.toLowerCase();

/**
 * The color selector the generator emits for a color: an aliased color (e.g.
 * `red` with `primary` and `critical`) shares one `:is(...)` selector with its
 * aliases.
 */
const colorSel = (name: string, attribute = 'data-adaptive-color'): string => {
	const target = theme.aliases?.[name] ?? name;
	const parts = Object.keys(theme.colors)
		.filter((color) => (theme.aliases?.[color] ?? color) === target)
		.map((color) => `[${attribute}="${color}"]`);
	return parts.length === 1 ? parts[0] : `:is(${parts.join(', ')})`;
};

const RED_FILLED_1 = `[data-material="filled-1"]${colorSel('red')}`;
const GREY_FILLED_1 = `[data-material="filled-1"]${colorSel('grey')}`;

describe('content modes', () => {
	it('removes the pressed, vibrant and internal vibrant-content tokens', () => {
		expect(css).not.toMatch(/--db-(?:alt-state-)?(?:bg|text)-pressed/);
		expect(css).not.toMatch(
			// the old role tokens; `--db-(text|visual|border)-vibrant-hovered` etc. are new
			/--db-(?:alt-state-)?(?:border-vibrant(?!-hovered)|(?:text|visual)-vibrant(?!-(?:default|hovered)))\b/
		);
		expect(css).not.toContain('--db-vibrant-content');
		expect(css).not.toContain('--db-alt-state-vibrant-content');
	});

	it('overwrites the regular tokens with the tinted colors', () => {
		// The regular text stays the max-contrast color ...
		expect(valueOf(RED_FILLED_1, '--db-text-default')).toContain(
			steps('red', 1, 12)
		);
		// ... and vibrant content writes the tint (red basic-level-1: 6 / 8).
		expect(valueOf(vibrant(RED_FILLED_1), '--db-text-default')).toContain(
			steps('red', 6, 8)
		);
		expect(valueOf(vibrant(RED_FILLED_1), '--db-border-default')).toContain(
			steps('red', 7, 7)
		);
	});

	it('applies to the element, to material elements inside and to plain elements inside', () => {
		const rule = css.indexOf(`\n${vibrant(RED_FILLED_1)},\n`);
		const start = css.lastIndexOf('}\n', rule) + 2;
		const selectorList = css
			.slice(start, css.indexOf(' {\n', rule))
			.split(',\n')
			.map((part) => part.trim());
		// The rule also carries the other selectors with the same values.
		expect(selectorList).toEqual(
			expect.arrayContaining([
				vibrant(RED_FILLED_1),
				`${VIBRANT} ${RED_FILLED_1}:not([data-vibrant-content="false"])${GUARD}`,
				`${RED_FILLED_1} ${VIBRANT}:not(:is([data-material], [data-adaptive-color]))${GUARD}`
			])
		);
	});

	it('derives hovered text and visual from the text unless vibrant content sets them', () => {
		// No literal hovered text or visual colors in the material matrix ...
		expect(materialCss).not.toMatch(
			/--db-(?:alt-state-)?(?:text-hovered|visual-(?:default|hovered)): color-mix/
		);
		// ... one fallback rule on every element that redefines the text ...
		expect(materialCss).toContain(
			'--db-text-hovered: var(--db-text-vibrant-hovered, var(--db-text-default));'
		);
		expect(materialCss).toContain(
			'--db-visual-default: var(--db-visual-vibrant-default, var(--db-text-default));'
		);
		expect(materialCss).toContain(
			'--db-alt-state-visual-hovered: var(--db-alt-state-visual-vibrant-hovered, var(--db-alt-state-text-hovered));'
		);
		// ... and vibrant content sets the vibrant colors (red basic-level-1:
		// hovered text 4 / 10, visual 7 / 7).
		expect(
			valueOf(vibrant(RED_FILLED_1), '--db-text-vibrant-hovered')
		).toContain(steps('red', 4, 10));
		expect(
			valueOf(vibrant(RED_FILLED_1), '--db-visual-vibrant-default')
		).toContain(steps('red', 7, 7));
		expect(materialCss).toContain(
			'[data-vibrant-content="false"] {\n\t--db-text-vibrant-hovered: initial;'
		);
	});

	it('keeps the regular colors as vibrant content for grey', () => {
		expect(valueOf(vibrant(GREY_FILLED_1), '--db-text-default')).toBe(
			valueOf(GREY_FILLED_1, '--db-text-default')
		);
	});

	it('resolves the alt state only against data-alt-state-material', () => {
		const ALT_COLOR_RED = colorSel('red', 'data-alt-state-adaptive-color');

		// An explicit alt-state material + color uses the same values as the
		// base token set for that material + color.
		expect(
			valueOf(
				`[data-alt-state-material="transparent"]${ALT_COLOR_RED}`,
				'--db-alt-state-bg-hovered'
			)
		).toBe(
			valueOf(
				`[data-material="transparent"]${colorSel('red')}`,
				'--db-bg-hovered'
			)
		);
		/*
		 * No fallback to the own `data-material`: an alt-state color without
		 * an alt-state material uses `filled-1` (the components default the
		 * alt-state material to their own material instead).
		 */
		expect(css).not.toContain(
			`[data-material="transparent"]${ALT_COLOR_RED}:not([data-alt-state-material])`
		);
		expect(css).not.toContain(
			'[data-material="transparent"]:not([data-alt-state-adaptive-color], [data-alt-state-material], [data-alt-state-material] *)'
		);
		expect(
			valueWith(
				`${ALT_COLOR_RED}:not([data-alt-state-material])`,
				'--db-alt-state-bg-default'
			)
		).toBe(
			valueOf(
				`[data-material="filled-1"]${colorSel('red')}`,
				'--db-bg-default'
			)
		);
	});

	it('keeps all names of a color group when one of them is kept', () => {
		// Only `critical` detected: red's rules still match all its names.
		const lean = generate(theme, { layer: false, colors: ['critical'] });
		expect(lean).toContain(`[data-material="filled-1"]${colorSel('red')}`);
		// The grey baseline also serves `neutral`.
		expect(lean).toContain(`[data-material="filled-1"]${colorSel('grey')}`);
		// Other colors stay out.
		expect(lean).not.toContain('[data-adaptive-color="blue"]');
	});

	it('emits the semantic colors in the rules of their target, without brand', () => {
		expect(css).not.toContain('[data-adaptive-color="brand"]');
		// primary and critical -> red, neutral -> grey in the DB theme.
		expect(colorSel('red')).toBe(
			':is([data-adaptive-color="red"], [data-adaptive-color="primary"], [data-adaptive-color="critical"])'
		);
		expect(colorSel('grey')).toBe(
			':is([data-adaptive-color="grey"], [data-adaptive-color="neutral"])'
		);
		// No rules of their own.
		expect(css).not.toMatch(/^\[data-adaptive-color="primary"\]/m);
		expect(css).not.toContain(
			'[data-material="filled-1"][data-adaptive-color="primary"]'
		);
		// neutral -> grey: no vibrant tint either.
		expect(valueOf(vibrant(GREY_FILLED_1), '--db-text-default')).toBe(
			valueOf(GREY_FILLED_1, '--db-text-default')
		);
	});

	it('uses the vibrant anchors for the vibrant material', () => {
		const [anchor] = theme.colors.red['vibrant-default'];
		expect(
			valueOf(
				`[data-material="vibrant"]${colorSel('red')}`,
				'--db-bg-default'
			)
		).toContain(`light-dark(${anchor}, ${anchor})`.toLowerCase());
	});

	it('switches vibrant content off in high contrast', () => {
		// Attribute branch: every selector carries the guard.
		expect(css).toContain(`${vibrant(RED_FILLED_1)},\n`);
		// Media branch: the rules sit inside `not (prefers-contrast: more)`.
		const media = css.indexOf('@media not (prefers-contrast: more) {');
		expect(media).toBeGreaterThan(-1);
		expect(css.indexOf(vibrant(RED_FILLED_1))).toBeGreaterThan(media);
		// Without high-contrast output there is nothing to guard.
		const plain = generate(theme, { layer: false, highContrast: 'none' });
		expect(plain).not.toContain(GUARD);
		expect(plain).not.toContain('@media not (prefers-contrast: more)');
		expect(plain).toContain(`${RED_FILLED_1}${VIBRANT}`);
	});

	it('gives the alt-state token set its own vibrant-content and emphasis attributes', () => {
		const ALT_RED_FILLED_1 = `[data-alt-state-material="filled-1"]${colorSel(
			'red',
			'data-alt-state-adaptive-color'
		)}`;
		// Vibrant content of the alt state.
		expect(
			valueOf(
				`${ALT_RED_FILLED_1}[data-alt-state-vibrant-content="true"]${GUARD}`,
				'--db-alt-state-text-default'
			)
		).toContain(steps('red', 6, 8));
		// Low emphasis of the alt state, in the emphasis layer.
		const emphasisCss = css.slice(
			css.indexOf('@layer material-emphasis {')
		);
		expect(
			valueIn(
				emphasisCss,
				`${ALT_RED_FILLED_1}[data-alt-state-emphasis="low"]${GUARD}`,
				'--db-alt-state-text-default'
			)
		).toContain('0.75)');
		// High emphasis switches the font weight per token set.
		expect(materialCss).toContain(
			'[data-alt-state-emphasis="high"] {\n\t--db-alt-state-font-weight: bold;\n}'
		);
		expect(materialCss).toContain(
			'[data-emphasis="high"] {\n\t--db-font-weight: bold;\n\tfont-weight: var(--db-font-weight);\n}'
		);
		// The base attributes no longer drive the alt-state tokens.
		expect(css).not.toContain(
			`${ALT_RED_FILLED_1}[data-vibrant-content="true"]`
		);
	});

	it('uses precomputed low-emphasis colors in the last layer', () => {
		const emphasisCss = css.slice(
			css.indexOf('@layer material-emphasis {')
		);
		const low = (selector: string): string =>
			`${selector}[data-emphasis="low"]${GUARD}`;
		/** `rgba(r, g, b, 0.75)` of a palette step's light channel. */
		const rgba75 = (color: string, step: number): string => {
			const hex = theme.colors[color][step][0].replace('#', '');
			const [r, g, b] = [0, 2, 4].map((i) =>
				Number.parseInt(hex.slice(i, i + 2), 16)
			);
			return `rgba(${r}, ${g}, ${b}, 0.75)`;
		};

		// The layer comes after vibrant content (only disabled comes later).
		expect(css.split('\n')[0]).toBe(
			'@layer material, material-high-contrast, material-emphasis, material-disabled, size;'
		);
		// filled: palette 0 / 14 at 75%, inverted: 14 / 0 at 75%.
		expect(
			valueIn(emphasisCss, low(RED_FILLED_1), '--db-text-default')
		).toContain(`light-dark(${rgba75('red', 0)}, ${rgba75('red', 14)})`);
		expect(
			valueIn(
				emphasisCss,
				low(`[data-material="inverted"]${colorSel('red')}`),
				'--db-text-default'
			)
		).toContain(`light-dark(${rgba75('red', 14)}, ${rgba75('red', 0)})`);
		/*
		 * Drops the vibrant colors (so hovered text and visual follow it) in one
		 * shared rule, not per material + color.
		 */
		const ruleOf = (selector: string): string => {
			const start = emphasisCss.indexOf(`\n${selector},\n`);
			expect(start).toBeGreaterThan(-1);
			return emphasisCss.slice(start, emphasisCss.indexOf('}', start));
		};
		expect(ruleOf(low(''))).toContain(
			'--db-text-vibrant-hovered: initial;'
		);
		expect(ruleOf(low(''))).toContain(
			`[data-emphasis="low"] :is([data-material], [data-adaptive-color]):not([data-emphasis="high"])${GUARD}`
		);
		expect(ruleOf(low(RED_FILLED_1))).not.toContain('initial');
		// No dynamic emphasis transparency anymore.
		expect(css).not.toContain('--db-emphasis-transparency');
	});

	it('precomputes the disabled tokens per material and color', () => {
		/** `rgba(r, g, b, a)` of a `#rrggbb` channel. */
		const faded = (hex: string, alpha: number): string => {
			const digits = hex.replace('#', '');
			const [r, g, b] = [0, 2, 4].map((i) =>
				Number.parseInt(digits.slice(i, i + 2), 16)
			);
			return `rgba(${r}, ${g}, ${b}, ${alpha})`;
		};
		const regular = (prop: string): [string, string] => {
			const match = /light-dark\(([^,]+), ([^)]+)\)/.exec(
				valueOf(RED_FILLED_1, prop)
			);
			if (!match) {
				throw new Error(`no light-dark() for ${prop}`);
			}
			return [match[1], match[2]];
		};

		// Text and background at 32%.
		const [textLight, textDark] = regular('--db-text-default');
		expect(valueOf(RED_FILLED_1, '--db-text-disabled')).toBe(
			`light-dark(${faded(textLight, 0.32)}, ${faded(textDark, 0.32)})`
		);
		const [bgLight, bgDark] = regular('--db-bg-default');
		expect(valueOf(RED_FILLED_1, '--db-bg-disabled')).toBe(
			`light-dark(${faded(bgLight, 0.32)}, ${faded(bgDark, 0.32)})`
		);
		/*
		 * No own visual / border disabled tokens: the icons use the disabled
		 * text, the border the decorative border (16%, like the design).
		 */
		expect(css).not.toMatch(/--db-(alt-state-)?(visual|border)-disabled:/);
		expect(valueOf(RED_FILLED_1, '--db-border-decorative')).toMatch(
			/, 0\.16\), rgba\(\d+, \d+, \d+, 0\.16\)\)$/
		);
		// The alt-state token set has its own disabled tokens.
		expect(
			valueOf(
				`[data-alt-state-material="filled-1"]${colorSel('red', 'data-alt-state-adaptive-color')}`,
				'--db-alt-state-text-disabled'
			)
		).toMatch(/^light-dark\(rgba\(/);
		// No runtime transparency anymore.
		expect(css).not.toContain('--db-adaptive-transparency');
	});

	it('falls back to the border for the hovered border', () => {
		// Not part of the matrix: it equals the border everywhere.
		expect(materialCss).not.toMatch(
			/--db-(alt-state-)?border-hovered: light-dark/
		);
		expect(materialCss).toContain(
			'--db-border-hovered: var(--db-border-vibrant-hovered, var(--db-border-default));'
		);
		// Only vibrant content sets a hovered (tinted) border.
		expect(
			valueOf(vibrant(RED_FILLED_1), '--db-border-vibrant-hovered')
		).toMatch(/^light-dark\(/);
	});

	it('switches a disabled area to the disabled tokens in the last layer', () => {
		const disabledCss = css.slice(
			css.indexOf('@layer material-disabled {')
		);
		expect(disabledCss).toContain('\n[data-disabled="true"],\n');
		// Elements inside it that redefine the text, unless they opt out.
		expect(disabledCss).toMatch(
			/\[data-disabled="true"\] :is\(\[data-material\], [^)]*\[data-alt-state-emphasis\]\):not\(\[data-disabled="false"\], \[data-disabled="false"\] \*\)/
		);
		const targets: Record<string, string> = {
			text: 'text-disabled',
			visual: 'text-disabled',
			bg: 'bg-disabled',
			border: 'border-decorative'
		};
		for (const p of ['', 'alt-state-']) {
			for (const [token, target] of Object.entries(targets)) {
				expect(disabledCss).toContain(
					`--db-${p}${token}-default: var(--db-${p}${target});`
				);
				// Nothing inside a disabled area changes on hover.
				expect(disabledCss).toContain(
					`--db-${p}${token}-hovered: var(--db-${p}${target});`
				);
			}
		}
		// It wins over low emphasis and vibrant content.
		const layers = css.split('\n')[0];
		expect(layers.indexOf('material-disabled')).toBeGreaterThan(
			layers.indexOf('material-emphasis')
		);
	});
});
