/*
 * `expandTheme(input)` — turn the authored `ThemeInput` into the fully-resolved
 * `Theme` the generator consumes.
 *
 * The theme INPUT (see `../types/theme.ts`) carries, per color:
 *
 *   - `palette`: the 15 single step values `"0".."14"`. One value per step,
 *     shared by both schemes.
 *   - `origin` / `on-origin`: the per-scheme (`light` / `dark`) brand anchors.
 *
 * The GENERATOR's internal representation is a `ColorPalette`: every step and
 * named role is a `[light, dark]` pair, because `materials.ts` emits
 * `light-dark(pair[0], pair[1])`. `expandColor` bridges the two:
 *
 *   - Step `N` becomes `[palette[N], palette[14 - N]]`. There is no per-scheme
 *     palette value; the dark channel is the MIRROR step, so the dark scheme is
 *     reproduced by selecting a different step number (the generator reads the
 *     matching channel of each).
 *   - `origin-{default,hovered}` becomes
 *     `[origin.light.state, origin.dark.state]`, `on-origin-default` becomes
 *     `[on-origin.light.default, on-origin.dark.default]`.
 *   - `vibrant-{default,hovered}` / `on-vibrant-default` carry the same value
 *     in both channels (the vibrant anchors do not differ per scheme).
 *   - The per-color `vibrant-content` step mapping is carried as `mappings`; it
 *     selects steps of the color's own palette.
 *
 * The transparent-material steps are NOT part of the palette: opacity now lives
 * on the material role refs (see `materials-config.ts`), composed at resolve
 * time, so `expandColor` only produces the concrete palette + origin values.
 *
 * Non-color settings (`materials`, `defaultColor`, `roles`, `opacities`) are not
 * authored per color: they are the fixed built-in `defaultThemeSettings`, which
 * a consumer cannot override.
 */

import type {
	ColorIndex,
	ColorInput,
	ColorName,
	ColorPalette,
	LightDark,
	Theme,
	ThemeInput,
	VibrantContentGroup,
	VibrantContentInput,
	VibrantContentSteps
} from '../types/theme.js';
import {
	defaultThemeSettings,
	defaultVibrantContent
} from './materials-config.js';

/** The fifteen palette step indices `0..14`. */
const PALETTE_INDICES: readonly ColorIndex[] = [
	0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14
];

/** Convert the authored per-scheme vibrant-content steps to per-role steps. */
const expandVibrantContent = (
	input: Record<VibrantContentGroup, VibrantContentInput>
): Record<VibrantContentGroup, VibrantContentSteps> =>
	Object.fromEntries(
		Object.entries(input).map(([group, { light, dark }]) => [
			group,
			{
				text: { light: light.text, dark: dark.text },
				textHovered: {
					light: light['text-hovered'],
					dark: dark['text-hovered']
				},
				visual: { light: light.visual, dark: dark.visual },
				visualHovered: {
					light: light['visual-hovered'],
					dark: dark['visual-hovered']
				}
			}
		])
	) as Record<VibrantContentGroup, VibrantContentSteps>;

/**
 * Build a color's full `ColorPalette` from its authored {@link ColorInput}.
 */
const expandColor = (input: ColorInput): ColorPalette => {
	const { palette, origin, vibrant } = input;
	const onOrigin = input['on-origin'];
	const onVibrant = input['on-vibrant'];
	// A neutral color has no vibrant tint; every other color falls back to the
	// built-in DB mapping when its theme entry authors none.
	const vibrantContent = input.neutral
		? undefined
		: (input['vibrant-content'] ?? defaultVibrantContent);

	// Steps 0..14: [palette[N], palette[14 - N]] (dark channel is the mirror).
	const steps = {} as Record<ColorIndex, LightDark>;
	for (const index of PALETTE_INDICES) {
		const mirror = (14 - index) as ColorIndex;
		steps[index] = [palette[`${index}`], palette[`${mirror}`]];
	}

	return {
		...steps,
		'origin-default': [origin.light.default, origin.dark.default],
		'origin-hovered': [origin.light.hovered, origin.dark.hovered],
		'on-origin-default': [onOrigin.light.default, onOrigin.dark.default],
		// The vibrant anchors are the same in both schemes.
		'vibrant-default': [vibrant.default, vibrant.default],
		'vibrant-hovered': [vibrant.hovered, vibrant.hovered],
		'on-vibrant-default': [onVibrant.default, onVibrant.default],
		mappings: vibrantContent
			? { vibrantContent: expandVibrantContent(vibrantContent) }
			: {}
	};
};

/**
 * @public Expand a {@link ThemeInput} into the fully-resolved {@link Theme} the
 * generator consumes.
 *
 * Each color's nested `palette` / `origin` / `on-origin` input is turned into a
 * complete {@link ColorPalette} of `[light, dark]` pairs (steps mirrored, origin
 * / on-origin carried per scheme). The non-color settings are the fixed built-in
 * `defaultThemeSettings` — a consumer cannot override them.
 */
export const expandTheme = (input: ThemeInput): Theme => {
	const expandedColors = Object.fromEntries(
		Object.entries(input.colors).map(([name, colorInput]) => [
			name,
			expandColor(colorInput)
		])
	) as Record<ColorName, ColorPalette>;

	/*
	 * An alias is listed as a color of its own (so it can be validated, kept
	 * and detected by name) with the palette of its target; the generator
	 * emits its selectors together with the target's.
	 */
	const aliases: Partial<Record<ColorName, ColorName>> = {};
	for (const [alias, target] of Object.entries(input.aliases ?? {})) {
		if (target === undefined || alias in input.colors) {
			continue;
		}
		const palette = expandedColors[target];
		if (!palette) {
			continue;
		}
		expandedColors[alias] = palette;
		aliases[alias] = target;
	}

	return {
		colors: expandedColors,
		materials: defaultThemeSettings.materials,
		defaultColor: defaultThemeSettings.defaultColor,
		roles: defaultThemeSettings.roles,
		opacities: defaultThemeSettings.opacities,
		...(Object.keys(aliases).length > 0 && { aliases })
	};
};
