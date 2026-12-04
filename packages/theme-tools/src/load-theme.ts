/*
 * Theme loading and validation.
 *
 * `loadTheme(path)` reads a theme JSON from disk, parses it, validates it as a
 * Style Dictionary (DTCG) token file, converts it to the generator's per-color
 * {@link ColorInput} shape, and returns the expanded {@link Theme} the
 * generator consumes (via `expandTheme`).
 *
 * INPUT FORMAT — Style Dictionary / DTCG tokens (`theme.tokens.json`):
 *
 *   {
 *     "colors": {
 *       "blue": {
 *         "0":  { "$type": "color", "$value": "#010d29" }, ... "14": { ... },
 *         "origin": {
 *           "base":  { "$type": "color", "$value": "#1455c0" },
 *           "light": { "default": {...}, "hovered": {...} },
 *           "dark":  { "default": {...}, "hovered": {...} }
 *         },
 *         "vibrant": { "default": {...}, "hovered": {...} },
 *         "on": {
 *           "origin": { "light": { "default": {...} }, "dark": { ... } },
 *           "vibrant": { "default": {...} }
 *         },
 *         "vibrant-content": {
 *           "basic": {
 *             "light": { "text": { "$value": "{colors.blue.6}" }, "text-hovered": ..., "visual": ..., "visual-hovered": ... },
 *             "dark": { ... }
 *           },
 *           "basic-level-1": ..., "basic-level-2": ..., "basic-level-3": ..., "inverted": ..., "vibrant": ...
 *         }
 *       }
 *     }
 *   }
 *
 * Conversion rules (confirmed product decisions):
 *   - Colors live under the fixed `colors` group. The 15 palette steps `0..14`,
 *     `origin.{light,dark}.{default,hovered}`, `on.origin.{light,dark}.default`,
 *     `vibrant.{default,hovered}` and `on.vibrant.default` become a
 *     {@link ColorInput}. There is no `pressed` state.
 *   - `vibrant-content` is an optional step mapping into the color's OWN
 *     palette (`{colors.<this color>.<step>}` references). Without it the
 *     built-in DB mapping applies. The neutral colors (`grey`, `neutral` and
 *     every alias onto them) have no vibrant tint.
 *   - ALIAS colors — whose palette step `0` is a Style Dictionary reference
 *     like `"{colors.red.0}"` — get the palette of the referenced color and
 *     share its CSS rules (`:is([data-adaptive-color="red"],
 *     [data-adaptive-color="primary"])`). The semantic colors `neutral`,
 *     `primary`, `informational`, `successful`, `warning` and `critical` are
 *     REQUIRED (usually aliases); `primary` is the theme's brand color.
 *   - An optional top-level `semanticColors` group (as exported by the Theme
 *     Builder) defines the semantic colors. Each entry is a DTCG color alias
 *     token onto the origin of the mapped color
 *     (`"primary": { "$type": "color", "$value": "{colors.red.origin.base}" }`);
 *     the referenced color is the mapping. Their copies and every other alias
 *     color under `colors` (exported for Figma) are then ignored.
 *   - NON-COLOR tokens (`border` radii, `font` families), `origin.base` and
 *     any other extra groups of a color are IGNORED.
 *
 * The loader never returns a partial theme: any failure rejects with a
 * {@link ThemeValidationError} naming the offending color and the missing /
 * malformed key, so an incomplete input is reported at its source rather than
 * surfacing as an empty `color-mix()` deep in the generated CSS.
 */

import { readFile } from 'node:fs/promises';

import { expandTheme } from './generate/expand-theme.js';
import { ThemeValidationError } from './types/generate.js';
import {
	type ColorIndex,
	type ColorInput,
	type ColorName,
	neutralColors,
	type OriginStates,
	requiredSemanticColors,
	type Theme,
	type ThemeInput,
	type VibrantContentGroup,
	type VibrantContentInput
} from './types/theme.js';

/** The fixed top-level group the colors live under in the token file. */
const COLORS_GROUP = 'colors';

/**
 * The optional top-level group mapping each semantic color onto a color. Each
 * entry is a regular DTCG color alias token onto the color's origin
 * (`"primary": { "$type": "color", "$value": "{colors.red.origin.base}" }`),
 * so every DTCG tool resolves it; the loader only reads the referenced color.
 * When present it wins over the semantic copies under `colors`.
 */
const SEMANTIC_COLORS_KEY = 'semanticColors';

/** The mapping's path, for messages. */
const SEMANTIC_COLORS_PATH = SEMANTIC_COLORS_KEY;

/** The semantic color that never has a vibrant tint. */
const NEUTRAL_KEY = 'neutral';

/** The fifteen palette steps `0..14` every color must supply. */
const PALETTE_STEPS: readonly string[] = Array.from(
	{ length: 15 },
	(_, index) => `${index}`
);

/** The origin / vibrant states every color must supply. */
const ORIGIN_STATES: ReadonlyArray<keyof OriginStates> = ['default', 'hovered'];

/** The material groups a `vibrant-content` mapping must cover. */
const VIBRANT_CONTENT_GROUPS: readonly VibrantContentGroup[] = [
	'basic',
	'basic-level-1',
	'basic-level-2',
	'basic-level-3',
	'inverted',
	'vibrant'
];

/** The roles of one `vibrant-content` scheme. */
const VIBRANT_CONTENT_ROLES = [
	'text',
	'text-hovered',
	'visual',
	'visual-hovered'
] as const;

const SCHEMES = ['light', 'dark'] as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Read a DTCG token leaf's concrete string `$value`, or `undefined` when the
 * leaf is absent, malformed, or an unresolved Style Dictionary reference
 * (a `"{colors.x.y}"` string). References are treated as "not a concrete value" so
 * ALIAS colors (whose every leaf is a reference) are detected and skipped.
 */
const tokenValue = (leaf: unknown): string | undefined => {
	if (!isRecord(leaf)) {
		return undefined;
	}
	const value = leaf.$value;
	if (typeof value !== 'string') {
		return undefined;
	}
	// A `{colors.blue.0}`-style reference is not a concrete value.
	if (value.startsWith('{') && value.endsWith('}')) {
		return undefined;
	}
	return value;
};

/**
 * True when a token entry is an ALIAS color — its palette step `0` resolves to
 * a reference rather than a concrete value. The semantic colors (primary,
 * neutral, informational, ...) are aliases onto a concrete color.
 */
const isAliasColor = (entry: Record<string, unknown>): boolean => {
	const step0 = entry['0'];
	return (
		isRecord(step0) &&
		typeof step0.$value === 'string' &&
		step0.$value.startsWith('{')
	);
};

/**
 * The concrete color an alias color maps onto: the color of its palette step
 * `0` reference (`"{colors.red.0}"` -> `red`). The whole alias follows it.
 */
const aliasTarget = (entry: Record<string, unknown>): string | undefined => {
	const step0 = entry['0'] as { $value: string };
	return /^\{colors\.([^.]+)\.0\}$/.exec(step0.$value)?.[1];
};

/**
 * True for the colors without a vibrant tint: the built-in neutral colors
 * (`grey`) and the `neutral` semantic color. An alias additionally inherits it
 * from its target (the cloned target input carries the flag).
 */
const isNeutralColor = (name: string): boolean =>
	neutralColors.includes(name) || name === NEUTRAL_KEY;

/**
 * True when a token entry is a color (carries a palette step `0` leaf at all),
 * as opposed to the non-color groups (`border` radii, `font` families) that
 * have no numeric steps.
 */
const isColorEntry = (entry: Record<string, unknown>): boolean =>
	isRecord(entry['0']);

/**
 * Read a step reference leaf (`"{colors.<color>.<step>}"`) of a per-color
 * mapping. The mappings select steps of the color's OWN palette, so a
 * reference to another color is rejected (`undefined`).
 */
const stepRef = (leaf: unknown, rawName: string): ColorIndex | undefined => {
	if (!isRecord(leaf) || typeof leaf.$value !== 'string') {
		return undefined;
	}
	const match = /^\{colors\.([^.]+)\.(\d{1,2})\}$/.exec(leaf.$value);
	if (match?.[1] !== rawName) {
		return undefined;
	}
	const step = Number(match![2]);
	return step <= 14 ? (step as ColorIndex) : undefined;
};

/**
 * Read the optional `vibrant-content` mapping of a color. Every group, scheme
 * and role has to be a step reference into the color's own palette.
 */
const convertVibrantContent = (
	colorName: string,
	rawName: string,
	group: Record<string, unknown>,
	messages: string[]
): Record<VibrantContentGroup, VibrantContentInput> => {
	const out = {} as Record<VibrantContentGroup, VibrantContentInput>;
	for (const name of VIBRANT_CONTENT_GROUPS) {
		const schemes = group[name];
		if (!isRecord(schemes)) {
			messages.push(
				`color "${colorName}" vibrant-content is missing the "${name}" group.`
			);
			continue;
		}
		const groupOut = {} as VibrantContentInput;
		for (const scheme of SCHEMES) {
			const roles = schemes[scheme];
			const roleOut = {} as VibrantContentInput['light'];
			for (const role of VIBRANT_CONTENT_ROLES) {
				const step = isRecord(roles)
					? stepRef(roles[role], rawName)
					: undefined;
				if (step === undefined) {
					messages.push(
						`color "${colorName}" vibrant-content.${name}.${scheme}.${role} is missing or not a reference to its own palette.`
					);
				} else {
					roleOut[role] = step;
				}
			}
			groupOut[scheme] = roleOut;
		}
		out[name] = groupOut;
	}
	return out;
};

/** Read the vibrant anchors: `vibrant.{default,hovered}` + `on.vibrant.default`. */
const convertVibrant = (
	colorName: string,
	entry: Record<string, unknown>,
	messages: string[]
): { vibrantOut: OriginStates; onVibrantValue: string | undefined } => {
	const vibrantOut = {} as OriginStates;
	const { vibrant, on } = entry;
	for (const state of ORIGIN_STATES) {
		const value = isRecord(vibrant)
			? tokenValue(vibrant[state])
			: undefined;
		if (value === undefined) {
			messages.push(
				`color "${colorName}" vibrant.${state} is missing or not a concrete color.`
			);
		} else {
			vibrantOut[state] = value;
		}
	}
	const onVibrant = isRecord(on) ? on.vibrant : undefined;
	const onVibrantValue = isRecord(onVibrant)
		? tokenValue(onVibrant.default)
		: undefined;
	if (onVibrantValue === undefined) {
		messages.push(
			`color "${colorName}" on.vibrant.default is missing or not a concrete color.`
		);
	}
	return { vibrantOut, onVibrantValue };
};

/**
 * Convert one DTCG color entry into a {@link ColorInput}, collecting every
 * problem. Returns `{ input }` when valid or `{ messages }` when not.
 * `rawName` is the token key, used to validate the step references.
 */
const convertColor = (
	colorName: string,
	rawName: string,
	entry: Record<string, unknown>
): { input?: ColorInput; messages: string[] } => {
	const messages: string[] = [];

	// Palette: 15 steps, each a concrete color token.
	const palette = {} as ColorInput['palette'];
	for (const step of PALETTE_STEPS) {
		const value = tokenValue(entry[step]);
		if (value === undefined) {
			messages.push(
				`color "${colorName}" palette step "${step}" is missing or not a concrete color.`
			);
		} else {
			palette[step as keyof ColorInput['palette']] = value;
		}
	}

	// Origin: { light, dark } each with default/hovered.
	const originOut = { light: {}, dark: {} } as {
		light: OriginStates;
		dark: OriginStates;
	};
	const { origin } = entry;
	if (isRecord(origin)) {
		for (const scheme of ['light', 'dark'] as const) {
			const states = origin[scheme];
			if (isRecord(states)) {
				for (const state of ORIGIN_STATES) {
					const value = tokenValue(states[state]);
					if (value === undefined) {
						messages.push(
							`color "${colorName}" origin.${scheme}.${state} is missing or not a concrete color.`
						);
					} else {
						originOut[scheme][state] = value;
					}
				}
			} else {
				messages.push(
					`color "${colorName}" origin is missing the "${scheme}" scheme.`
				);
			}
		}
	} else {
		messages.push(`color "${colorName}" is missing an "origin" map.`);
	}

	// On-origin: `on.origin.{light,dark}.default`.
	const onOut = { light: { default: '' }, dark: { default: '' } };
	const { on } = entry;
	const onOrigin = isRecord(on) ? on.origin : undefined;
	if (isRecord(onOrigin)) {
		for (const scheme of ['light', 'dark'] as const) {
			const states = onOrigin[scheme];
			const value = isRecord(states)
				? tokenValue(states.default)
				: undefined;
			if (value === undefined) {
				messages.push(
					`color "${colorName}" on.origin.${scheme}.default is missing or not a concrete color.`
				);
			} else {
				onOut[scheme].default = value;
			}
		}
	} else {
		messages.push(`color "${colorName}" is missing an "on.origin" map.`);
	}

	const { vibrantOut, onVibrantValue } = convertVibrant(
		colorName,
		entry,
		messages
	);

	/*
	 * Optional per-color mappings. The default color (`grey`) never takes a
	 * vibrant-content mapping: it has no vibrant tint, so
	 * `[data-vibrant-content="true"]` keeps its regular colors.
	 */
	const vibrantContent = entry['vibrant-content'];
	const vibrantContentOut = isRecord(vibrantContent)
		? convertVibrantContent(colorName, rawName, vibrantContent, messages)
		: undefined;

	if (messages.length > 0) {
		return { messages };
	}

	return {
		input: {
			palette,
			origin: originOut,
			'on-origin': onOut,
			vibrant: vibrantOut,
			'on-vibrant': { default: onVibrantValue! },
			...(vibrantContentOut && { 'vibrant-content': vibrantContentOut })
		},
		messages
	};
};

/**
 * Convert the parsed Style Dictionary token file into the per-color
 * {@link ColorInput} map `expandTheme` consumes. Applies the skip/map/ignore
 * rules; collects every per-color problem into one error. Throws on structural
 * failure (not an object, missing `colors`, no colors after filtering).
 */
/**
 * Read the optional top-level `semanticColors` group: each entry is a DTCG
 * alias token whose `$value` references a token of the mapped color
 * (`"{colors.red.origin.base}"`); the referenced color name is the mapping.
 * Returns `undefined` when the theme has none; collects malformed entries into
 * `problems`.
 */
const readSemanticColors = (
	data: Record<string, unknown>,
	problems: string[]
): Record<string, string> | undefined => {
	const group = data[SEMANTIC_COLORS_KEY];
	if (group === undefined) {
		return undefined;
	}
	if (!isRecord(group)) {
		problems.push(
			`"${SEMANTIC_COLORS_PATH}" must be a token group mapping each semantic color onto a color (e.g. "primary": { "$type": "color", "$value": "{colors.red.origin.base}" }).`
		);
		return {};
	}
	const mapping: Record<string, string> = {};
	for (const [name, token] of Object.entries(group)) {
		// Group metadata ($description, $type, ...) is not a mapping.
		if (name.startsWith('$')) {
			continue;
		}
		const value = isRecord(token) ? token.$value : undefined;
		const target =
			typeof value === 'string'
				? /^\{colors\.([^.}]+)(?:\.[^}]+)?\}$/.exec(value)?.[1]
				: undefined;
		if (target === undefined) {
			problems.push(
				`${SEMANTIC_COLORS_PATH}.${name} must be a token referencing a color of the theme (e.g. { "$type": "color", "$value": "{colors.red.origin.base}" }).`
			);
			continue;
		}
		mapping[name] = target;
	}
	return mapping;
};

const convertTokens = (data: unknown): ThemeInput => {
	if (!isRecord(data)) {
		throw new ThemeValidationError('Theme is not a valid object.');
	}

	const colorGroup = data[COLORS_GROUP];
	if (!isRecord(colorGroup)) {
		throw new ThemeValidationError(
			`Theme is missing the required "${COLORS_GROUP}" token group.`
		);
	}

	const concrete = {} as Record<string, ColorInput>;
	const aliases: Array<[name: string, target: string | undefined]> = [];
	const problems: string[] = [];
	const semanticColors = readSemanticColors(data, problems);

	for (const [name, entry] of Object.entries(colorGroup)) {
		if (!isRecord(entry)) {
			continue;
		}
		// Ignore non-color groups (border radii, font families, ...).
		if (!isColorEntry(entry)) {
			continue;
		}
		/*
		 * With a `semanticColors` mapping, the semantic colors are defined by
		 * it: their copies under `colors` (exported for Figma) and every other
		 * alias color there (e.g. the Theme Builder's `brand`) are ignored.
		 */
		if (semanticColors && (name in semanticColors || isAliasColor(entry))) {
			continue;
		}
		// Alias colors (the semantic colors) are resolved after all concrete ones.
		if (isAliasColor(entry)) {
			aliases.push([name, aliasTarget(entry)]);
			continue;
		}

		const { input, messages } = convertColor(name, name, entry);
		problems.push(...messages);
		if (input) {
			concrete[name] = {
				...input,
				...(isNeutralColor(name) && { neutral: true })
			};
		}
	}

	if (Object.keys(concrete).length === 0 && problems.length === 0) {
		throw new ThemeValidationError(
			`Theme defines no concrete colors under "${COLORS_GROUP}".`
		);
	}

	for (const [name, target] of Object.entries(semanticColors ?? {})) {
		aliases.push([name, target]);
	}

	/*
	 * An alias shares the CSS rules of its target, so
	 * `[data-adaptive-color="primary"]` follows the theme mapping. Only a
	 * semantic `neutral` mapped onto a tinted color differs from its target
	 * (it is neutral itself): it is generated as a color of its own.
	 */
	const colors = { ...concrete };
	const aliasMap: Record<string, string> = {};
	for (const [name, target] of aliases) {
		const input = target === undefined ? undefined : concrete[target];
		if (!input) {
			problems.push(
				semanticColors && name in semanticColors
					? `${SEMANTIC_COLORS_PATH}.${name} must name a concrete color of the theme, got "${target}".`
					: `color "${name}" must reference a concrete color of the theme (e.g. "{colors.red.0}").`
			);
			continue;
		}
		if (!isNeutralColor(name) || input.neutral) {
			aliasMap[name] = target!;
			continue;
		}
		colors[name] = { ...structuredClone(input), neutral: true };
	}

	// An alias with an invalid target is already reported above.
	const authored = new Set([
		...Object.keys(colors),
		...aliases.map(([alias]) => alias)
	]);
	for (const name of requiredSemanticColors) {
		if (!authored.has(name)) {
			problems.push(
				`Theme is missing the required semantic color "${name}" (map it onto one of its colors, e.g. "{colors.red.0}").`
			);
		}
	}

	if (problems.length > 0) {
		throw new ThemeValidationError(problems.join('\n'));
	}

	return {
		colors: colors as Record<ColorName, ColorInput>,
		...(Object.keys(aliasMap).length > 0 && {
			aliases: aliasMap as Record<ColorName, ColorName>
		})
	};
};

/**
 * @public Load and validate a Style Dictionary (DTCG) theme token file from
 * disk, returning the expanded {@link Theme} the generator consumes.
 *
 * The file carries colors under the fixed `colors` group (`theme.tokens.json`).
 * Alias colors (reference `$value`s) and non-color groups are skipped, `neutral`
 * is mapped to `grey`. Rejects with a {@link ThemeValidationError} when the file
 * cannot be read, does not parse as JSON, is missing the `colors` group, defines
 * no concrete colors, or any color is missing / malforms its palette steps,
 * `origin`, or `on.origin`. A partial theme is never returned.
 */
export const loadTheme = async (path: string): Promise<Theme> => {
	let contents: string;
	try {
		contents = await readFile(path, 'utf8');
	} catch (error) {
		throw new ThemeValidationError(
			`Theme file could not be read: "${path}".`,
			{ cause: error }
		);
	}

	let data: unknown;
	try {
		data = JSON.parse(contents);
	} catch (error) {
		throw new ThemeValidationError(
			`Theme file "${path}" is not valid JSON.`,
			{ cause: error }
		);
	}

	return expandTheme(convertTokens(data));
};
