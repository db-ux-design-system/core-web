/*
 * The built-in DB material definitions, expressed directly as per-role scheme
 * LEAVES.
 *
 * Each material maps its roles to a leaf `{ light, dark, opacity? }`:
 *   - `light` / `dark`: a palette step `0..14` (NUMBER) or an `OriginRef` enum
 *     for the brand origin / vibrant anchors.
 *   - `opacity?`: an optional `OpacityRef` composed on top via color-mix.
 *
 * The handful of leaves shared across materials (the basic on-background colors
 * and the transparent background base) are extracted as `const` variables so
 * there is a single source for each; everything else is inlined per material.
 *
 * A resolver (`resolveMaterials`) joins these definitions with a color's
 * expanded `ColorPalette` into the flat `MaterialConfig` the matrix generator
 * (`materials.ts`) consumes, so every role resolves to a `[light, dark]` value
 * pair the generator emits as `light-dark(l, d)`.
 *
 * There is no `pressed` state: `:active` uses the `hovered` colors. The
 * regular (max-contrast) text, visual and border colors do not change on
 * hover; only `[data-vibrant-content="true"]` brings hovered tints, which the
 * resolver takes from the color's own vibrant-content mapping (see
 * `ColorMappings`).
 *
 * This module is also the single home for ALL built-in DB settings a consumer
 * does NOT author per color: the material definitions, the base opacity values
 * and enums, the high-contrast overrides, and the focus / backdrop / indicator
 * / tap-highlight role anchors + default color. They are assembled into
 * `defaultThemeSettings`, which `expandTheme` applies (and a consumer cannot
 * override). The color palettes are never bundled here — a consumer always
 * supplies them via a `ThemeInput`.
 */

import type {
	ColorIndex,
	ColorPalette,
	ContainerContrastProps,
	ContentContrastProps,
	LightDark,
	MaterialConfig,
	MaterialDefinition,
	MaterialDefinitions,
	MaterialName,
	MaterialRoleRef,
	SchemeSteps,
	ThemeRoleAnchors,
	ThemeSettings,
	VibrantContentGroup,
	VibrantContentInput
} from '../types/theme.js';

/*
 * ---------------------------------------------------------------------------
 * Internal settings: origin references, opacity references + their values.
 * ---------------------------------------------------------------------------
 */

/**
 * @public The known anchor references a leaf's `light` / `dark` may carry
 * instead of a palette step number. Each selects a channel of a color's
 * `origin` / `on-origin` / `vibrant` / `on-vibrant` anchors (the brand colors a
 * palette step cannot express). The vibrant anchors are the same in both
 * schemes, so they carry no scheme.
 */
export enum OriginRef {
	OriginLightDefault = 'origin/light/default',
	OriginLightHovered = 'origin/light/hovered',
	OriginDarkDefault = 'origin/dark/default',
	OriginDarkHovered = 'origin/dark/hovered',
	OnOriginLightDefault = 'on-origin/light/default',
	OnOriginDarkDefault = 'on-origin/dark/default',
	VibrantDefault = 'vibrant/default',
	VibrantHovered = 'vibrant/hovered',
	OnVibrantDefault = 'on-vibrant/default'
}

/**
 * @public The known opacity references a leaf may carry. `TransparentBase` is
 * the literal-zero opacity of the fully transparent material bases; the others
 * are the named Figma Scheme/Material opacities.
 */
export enum OpacityRef {
	TransparentBase = 'opacity/transparent-base',
	MaterialsEnabled = 'opacity/materials/enabled',
	MaterialsHovered = 'opacity/materials/hovered',
	Decorative = 'opacity/decorative',
	EmphasisLow = 'opacity/low-emphasis'
}

/**
 * Internal setting: the numeric value each {@link OpacityRef} resolves to. The
 * fully transparent bases use a literal `0`; the named material/decorative
 * opacities carry the Figma Scheme values.
 */
const OPACITY_VALUES: Record<OpacityRef, number> = {
	[OpacityRef.TransparentBase]: 0,
	[OpacityRef.MaterialsEnabled]: 0.08,
	[OpacityRef.MaterialsHovered]: 0.16,
	[OpacityRef.Decorative]: 0.16,
	[OpacityRef.EmphasisLow]: 0.75
};

/**
 * @public The named base opacity VALUES keyed by their string reference, for
 * wiring into `Theme.opacities` so a validated theme carries every named
 * opacity a consumer could reference. (The internal `transparent-base` literal
 * is omitted — it is not one of the authored named opacities.)
 */
export const OPACITY_VALUES_BY_NAME: Record<string, number> = {
	[OpacityRef.Decorative]: OPACITY_VALUES[OpacityRef.Decorative],
	[OpacityRef.MaterialsEnabled]: OPACITY_VALUES[OpacityRef.MaterialsEnabled],
	[OpacityRef.MaterialsHovered]: OPACITY_VALUES[OpacityRef.MaterialsHovered],
	[OpacityRef.EmphasisLow]: OPACITY_VALUES[OpacityRef.EmphasisLow]
};

/**
 * @public The opacity of the disabled tokens (`--db-*-disabled`, the
 * `data-disabled="true"` mode), applied on top of the regular colors of each
 * material and color, like in the Figma Scheme: text (also the icons) and
 * background at 32%. The disabled border is the decorative border (16%, see
 * {@link OpacityRef.Decorative}).
 */
export const DISABLED_OPACITY = {
	content: 0.32
} as const;

/** A leaf's color reference: a palette step `0..14` or an anchor. */
type ColorRef = ColorIndex | OriginRef;

/**
 * @public One resolved leaf: the light/dark color references plus an optional
 * opacity. `light` / `dark` are a palette step NUMBER or an {@link OriginRef};
 * `opacity` (when present) is an {@link OpacityRef} composed on top.
 */
export type SchemeLeaf = {
	light: ColorRef;
	dark: ColorRef;
	opacity?: OpacityRef;
};

/*
 * ---------------------------------------------------------------------------
 * Shared leaves (single source, referenced by several materials).
 * ---------------------------------------------------------------------------
 */

/**
 * The basic on-background (max-contrast) color, shared by the filled and
 * transparent materials for text, visual and border.
 */
const onBg = { light: 1, dark: 12 } as const satisfies SchemeLeaf;

/** The shared decorative-border base (filled + transparent materials). */
const decorativeBasic = { light: 1, dark: 13 } as const satisfies SchemeLeaf;

/**
 * The transparent background base (no opacity). The per-state opacity is applied
 * by the transparent / semi-transparent materials via each role's `opacity`.
 */
const transparentBg = { light: 6, dark: 9 } as const satisfies SchemeLeaf;

/** The low-emphasis text color of the basic surfaces (filled, transparent). */
const emphasisLowBasic = { light: 0, dark: 14 } as const satisfies SchemeLeaf;

/**
 * The text, visual and border roles of a material whose content color does not
 * change on hover (every material: only the vibrant-content mapping carries
 * hovered tints), plus its low-emphasis text color at the low-emphasis
 * opacity. Without an own low-emphasis color the regular text color is
 * dimmed.
 */
const content = (
	leaf: SchemeLeaf,
	decorative: SchemeLeaf,
	{
		borderOpacity,
		emphasisLow = leaf
	}: { borderOpacity?: OpacityRef; emphasisLow?: SchemeLeaf } = {}
): Pick<MaterialDefinition, 'text' | 'visual' | 'border' | 'emphasisLow'> => {
	const border: SchemeLeaf = borderOpacity
		? { ...leaf, opacity: borderOpacity }
		: leaf;
	return {
		text: { default: leaf, hovered: leaf },
		visual: { default: leaf, hovered: leaf },
		border: { default: border, hovered: border, decorative },
		emphasisLow: { ...emphasisLow, opacity: OpacityRef.EmphasisLow }
	};
};

/*
 * ---------------------------------------------------------------------------
 * Material definitions.
 * ---------------------------------------------------------------------------
 */

/**
 * Build a basic-surface material definition (`filled-1/2/3`). The three levels
 * differ in their background step pairs (level 1 -> 2 -> 3 get lighter) and
 * the Figma group of their vibrant-content mapping.
 */
const filledMaterial = (
	bg: MaterialDefinition['background'],
	vibrantContent: 'basic-level-1' | 'basic-level-2' | 'basic-level-3'
): MaterialDefinition => ({
	background: bg,
	...content(
		onBg,
		{ ...decorativeBasic, opacity: OpacityRef.Decorative },
		{ emphasisLow: emphasisLowBasic }
	),
	vibrantContent
});

/**
 * Build a transparent material (`transparent` / `semi-transparent`). The two
 * differ only in the DEFAULT background opacity (the hovered background
 * opacity and the text/visual/border roles are identical); every border role
 * carries `TransparentBase`.
 */
const transparentMaterial = (
	defaultBgOpacity: OpacityRef
): MaterialDefinition => ({
	background: {
		default: { ...transparentBg, opacity: defaultBgOpacity },
		hovered: { ...transparentBg, opacity: OpacityRef.MaterialsHovered }
	},
	...content(
		onBg,
		{ ...decorativeBasic, opacity: OpacityRef.TransparentBase },
		{
			borderOpacity: OpacityRef.TransparentBase,
			emphasisLow: emphasisLowBasic
		}
	),
	vibrantContent: 'basic'
});

/** The on-origin content color (both schemes). */
const onOrigin = {
	light: OriginRef.OnOriginLightDefault,
	dark: OriginRef.OnOriginDarkDefault
} as const satisfies SchemeLeaf;

/** The on-vibrant content color (same in both schemes). */
const onVibrant = {
	light: OriginRef.OnVibrantDefault,
	dark: OriginRef.OnVibrantDefault
} as const satisfies SchemeLeaf;

/**
 * @public The built-in DB material definitions. Each material's roles are
 * resolved leaves (`{ light, dark, opacity? }`); the `disabled` role is
 * intentionally dropped — the generator derives the disabled tokens from the
 * regular colors with {@link DISABLED_OPACITY}.
 */
export const materials: MaterialDefinitions = {
	'filled-1': filledMaterial(
		{ default: { light: 14, dark: 0 }, hovered: { light: 12, dark: 2 } },
		'basic-level-1'
	),
	'filled-2': filledMaterial(
		{ default: { light: 13, dark: 1 }, hovered: { light: 11, dark: 3 } },
		'basic-level-2'
	),
	'filled-3': filledMaterial(
		{ default: { light: 12, dark: 2 }, hovered: { light: 10, dark: 4 } },
		'basic-level-3'
	),
	/*
	 * The transparent surface with the borders of the filled materials: a
	 * visible max-contrast border and the 16% decorative border.
	 */
	outlined: {
		background: {
			default: { ...transparentBg, opacity: OpacityRef.TransparentBase },
			hovered: { ...transparentBg, opacity: OpacityRef.MaterialsHovered }
		},
		...content(
			onBg,
			{ ...decorativeBasic, opacity: OpacityRef.Decorative },
			{ emphasisLow: emphasisLowBasic }
		),
		vibrantContent: 'basic'
	},
	'semi-transparent': transparentMaterial(OpacityRef.MaterialsEnabled),
	transparent: transparentMaterial(OpacityRef.TransparentBase),
	vibrant: {
		background: {
			default: {
				light: OriginRef.VibrantDefault,
				dark: OriginRef.VibrantDefault
			},
			hovered: {
				light: OriginRef.VibrantHovered,
				dark: OriginRef.VibrantHovered
			}
		},
		...content(onVibrant, { light: 6, dark: 9 }),
		vibrantContent: 'vibrant'
	},
	inverted: {
		background: {
			default: { light: 0, dark: 14 },
			hovered: { light: 2, dark: 12 }
		},
		...content(
			{ light: 14, dark: 3 },
			{ light: 3, dark: 11 },
			{ emphasisLow: { light: 14, dark: 0 } }
		),
		vibrantContent: 'inverted'
	},
	origin: {
		background: {
			default: {
				light: OriginRef.OriginLightDefault,
				dark: OriginRef.OriginDarkDefault
			},
			hovered: {
				light: OriginRef.OriginLightHovered,
				dark: OriginRef.OriginDarkHovered
			}
		},
		...content(onOrigin, {
			...onOrigin,
			opacity: OpacityRef.Decorative
		})
	}
};

/*
 * ---------------------------------------------------------------------------
 * Internal setting: high-contrast (WCAG Max) overrides.
 * ---------------------------------------------------------------------------
 *
 * Index-based (the simplest form that reproduces today's high-contrast layer),
 * resolved through the palette mirror rule `{ light: idx, dark: 14 - idx }`. The
 * `border: 6` override is basic-surface only; the decorative override is shared
 * across every material. Vibrant content does not apply in high contrast at
 * all (the generator guards its rules), so it needs no override here.
 */

/** High-contrast overrides for the basic-surface materials (adds `border: 6`). */
const basicHc = {
	border: 6,
	borderHovered: 6,
	borderDecorative: 1
} as const;

/** High-contrast overrides for the non-basic materials (shared roles only). */
const nonBasicHc = { borderDecorative: 1 } as const;

/**
 * The high-contrast container override set per material, index-based.
 * Resolved via the mirror rule in {@link resolveMaterials}.
 */
const highContrastOverrides: Record<
	MaterialName,
	Partial<Record<keyof ContainerContrastProps, ColorIndex>>
> = {
	'filled-1': basicHc,
	'filled-2': basicHc,
	'filled-3': basicHc,
	outlined: basicHc,
	'semi-transparent': basicHc,
	transparent: basicHc,
	vibrant: basicHc,
	inverted: nonBasicHc,
	origin: nonBasicHc
};

/*
 * ---------------------------------------------------------------------------
 * The resolver: material leaves + palette -> flat `MaterialConfig` value pairs.
 * ---------------------------------------------------------------------------
 */

/** Parse a `#RRGGBB` string into its decimal `r, g, b` channels. */
const hexToRgb = (hex: string): [number, number, number] => {
	const value = hex.replace('#', '');
	return [
		Number.parseInt(value.slice(0, 2), 16),
		Number.parseInt(value.slice(2, 4), 16),
		Number.parseInt(value.slice(4, 6), 16)
	];
};

/** Format a resolved channel as `rgba(r, g, b, a)` (opacity baked into value). */
const rgba = (hex: string, alpha: number): string => {
	const [r, g, b] = hexToRgb(hex);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/* Each anchor ref -> the `[namedRole, channel]` it reads from a palette. */
const ORIGIN_REF_SOURCE: Record<
	OriginRef,
	[
		(
			| 'origin-default'
			| 'origin-hovered'
			| 'on-origin-default'
			| 'vibrant-default'
			| 'vibrant-hovered'
			| 'on-vibrant-default'
		),
		0 | 1
	]
> = {
	[OriginRef.OriginLightDefault]: ['origin-default', 0],
	[OriginRef.OriginLightHovered]: ['origin-hovered', 0],
	[OriginRef.OriginDarkDefault]: ['origin-default', 1],
	[OriginRef.OriginDarkHovered]: ['origin-hovered', 1],
	[OriginRef.OnOriginLightDefault]: ['on-origin-default', 0],
	[OriginRef.OnOriginDarkDefault]: ['on-origin-default', 1],
	[OriginRef.VibrantDefault]: ['vibrant-default', 0],
	[OriginRef.VibrantHovered]: ['vibrant-hovered', 0],
	[OriginRef.OnVibrantDefault]: ['on-vibrant-default', 0]
};

/**
 * Resolve a single color reference (a palette step number or an anchor enum)
 * to its hex value against the expanded palette. A palette step reads that
 * step's base light hex; an anchor ref reads the matching channel of the named
 * role.
 */
const resolveColorRef = (
	ref: number | string,
	palette: ColorPalette
): string => {
	if (typeof ref === 'number') {
		return palette[ref as ColorIndex][0];
	}
	const [role, channel] = ORIGIN_REF_SOURCE[ref as OriginRef];
	return palette[role][channel];
};

/** Resolve one role leaf to a `[light, dark]` value pair for a palette. */
const resolveLeaf = (
	leaf: MaterialRoleRef,
	palette: ColorPalette
): LightDark => {
	const light = resolveColorRef(leaf.light, palette);
	const dark = resolveColorRef(leaf.dark, palette);
	if (leaf.opacity === undefined) {
		return [light, dark];
	}
	const alpha = OPACITY_VALUES[leaf.opacity as OpacityRef];
	return [rgba(light, alpha), rgba(dark, alpha)];
};

/** Resolve an index-based high-contrast override via the palette mirror rule. */
const resolveHcIndex = (
	index: ColorIndex,
	palette: ColorPalette
): LightDark => {
	const mirror = (14 - index) as ColorIndex;
	return [palette[index][0], palette[mirror][0]];
};

/** A per-color step mapping as a role leaf, keeping an optional opacity. */
const stepsLeaf = (steps: SchemeSteps, opacity?: string): MaterialRoleRef =>
	opacity === undefined ? { ...steps } : { ...steps, opacity };

/**
 * The vibrant-content leaves of a material for one color. Without a mapping
 * (the material has no vibrant-content group, or the color has no vibrant
 * tint, like the default `grey`) they are the regular roles, so
 * `[data-vibrant-content="true"]` changes nothing. The borders follow the
 * visual color but keep the opacity of the regular border, so a transparent
 * material keeps its invisible border.
 */
const vibrantContentLeaves = (
	def: MaterialDefinition,
	palette: ColorPalette
): {
	text: MaterialRoleRef;
	textHovered: MaterialRoleRef;
	visual: MaterialRoleRef;
	visualHovered: MaterialRoleRef;
	border: MaterialRoleRef;
	borderHovered: MaterialRoleRef;
} => {
	const steps =
		def.vibrantContent === undefined
			? undefined
			: palette.mappings.vibrantContent?.[def.vibrantContent];
	if (!steps) {
		return {
			text: def.text.default,
			textHovered: def.text.hovered,
			visual: def.visual.default,
			visualHovered: def.visual.hovered,
			border: def.border.default,
			borderHovered: def.border.hovered
		};
	}

	return {
		text: stepsLeaf(steps.text),
		textHovered: stepsLeaf(steps.textHovered),
		visual: stepsLeaf(steps.visual),
		visualHovered: stepsLeaf(steps.visualHovered),
		border: stepsLeaf(steps.visual, def.border.default.opacity),
		borderHovered: stepsLeaf(
			steps.visualHovered,
			def.border.hovered.opacity
		)
	};
};

/**
 * @public Resolve the material definitions against a color's expanded
 * {@link ColorPalette}, producing the flat {@link MaterialConfig} shape the
 * matrix generator consumes.
 *
 * Every material role is resolved to a concrete `[light, dark]` value pair
 * (opacities baked into `rgba(...)`), and the high-contrast overrides are
 * resolved via the palette mirror rule.
 */
export const resolveMaterials = (
	definitions: MaterialDefinitions,
	palette: ColorPalette
): Record<MaterialName, MaterialConfig> => {
	const resolved: Partial<Record<MaterialName, MaterialConfig>> = {};

	for (const [name, def] of Object.entries(definitions) as Array<
		[MaterialName, MaterialDefinition]
	>) {
		const vibrant = vibrantContentLeaves(def, palette);

		/*
		 * Key order matters: the generator emits the props in object insertion
		 * order, which must match the committed output.
		 */
		const container: ContainerContrastProps = {
			border: resolveLeaf(def.border.default, palette),
			borderHovered: resolveLeaf(def.border.hovered, palette),
			borderDecorative: resolveLeaf(def.border.decorative, palette),
			bgDefault: resolveLeaf(def.background.default, palette),
			bgHovered: resolveLeaf(def.background.hovered, palette)
		};
		const contentProps: ContentContrastProps = {
			onBgDefault: resolveLeaf(def.text.default, palette)
		};

		/*
		 * The values `[data-vibrant-content="true"]` writes into the regular
		 * tokens. The generator does not emit them in high contrast, which
		 * always uses the max-contrast colors.
		 */
		const vibrantContent: MaterialConfig['vibrantContent'] = {
			container: {
				border: resolveLeaf(vibrant.border, palette),
				borderHovered: resolveLeaf(vibrant.borderHovered, palette)
			},
			content: {
				onBgDefault: resolveLeaf(vibrant.text, palette),
				textVibrantHovered: resolveLeaf(vibrant.textHovered, palette),
				visualVibrantDefault: resolveLeaf(vibrant.visual, palette),
				visualVibrantHovered: resolveLeaf(
					vibrant.visualHovered,
					palette
				)
			}
		};

		const highContrast: MaterialConfig['highContrast'] = {
			container: Object.fromEntries(
				Object.entries(highContrastOverrides[name]).map(
					([prop, index]) => [prop, resolveHcIndex(index, palette)]
				)
			) as Partial<ContainerContrastProps>,
			content: {}
		};

		resolved[name] = {
			container,
			content: contentProps,
			vibrantContent,
			emphasisLow: resolveLeaf(def.emphasisLow, palette),
			highContrast
		};
	}

	return resolved as Record<MaterialName, MaterialConfig>;
};

/*
 * ---------------------------------------------------------------------------
 * The built-in vibrant-content mapping.
 * ---------------------------------------------------------------------------
 */

/** One scheme of the vibrant-content mapping, in authoring order. */
const vibrantSteps = (
	text: ColorIndex,
	visual: ColorIndex,
	textHovered: ColorIndex,
	visualHovered: ColorIndex
): VibrantContentInput['light'] => ({
	text,
	visual,
	'text-hovered': textHovered,
	'visual-hovered': visualHovered
});

/** The filled surfaces (`basic-level-1..3`) share one mapping. */
const basicLevel: VibrantContentInput = {
	light: vibrantSteps(6, 7, 4, 5),
	dark: vibrantSteps(8, 7, 10, 9)
};

/**
 * @public The vibrant-content steps a color uses when its theme entry does not
 * author its own (the Figma mapping of the tinted colors, e.g. `red`). A
 * neutral color (`grey`) never uses it: its vibrant-content colors are its
 * regular colors.
 */
export const defaultVibrantContent: Record<
	VibrantContentGroup,
	VibrantContentInput
> = {
	basic: {
		light: vibrantSteps(6, 7, 3, 4),
		dark: vibrantSteps(9, 8, 12, 10)
	},
	'basic-level-1': basicLevel,
	'basic-level-2': basicLevel,
	'basic-level-3': basicLevel,
	inverted: {
		light: vibrantSteps(8, 7, 10, 8),
		dark: vibrantSteps(6, 7, 4, 6)
	},
	vibrant: {
		light: vibrantSteps(3, 5, 5, 6),
		dark: vibrantSteps(3, 5, 5, 6)
	}
};

/*
 * ---------------------------------------------------------------------------
 * The built-in theme settings (`defaultThemeSettings`).
 * ---------------------------------------------------------------------------
 */

/*
 * The focus / backdrop / indicator / tap-highlight anchors.
 *
 * Backdrop (dialog/drawer overlay) is a dimmed grey (grey/1) with weak/strong
 * alphas applied via color-mix. Indicator (active tab/navigation marker) is
 * primary/7 (the theme's brand color). Focus outline is cyan/7. Tap-highlight
 * is a subtle translucent cyan.
 */
const roles: ThemeRoleAnchors = {
	focusOutline: { color: 'cyan', index: 7 },
	backdrop: {
		color: 'grey',
		index: 1,
		weakAlpha: 0.32,
		strongAlpha: 0.68
	},
	indicator: { color: 'primary', index: 7 },
	tapHighlight: { color: 'cyan', index: 6, alpha: 0.08 }
};

/**
 * @public The built-in NON-color theme settings: the material definitions, the
 * focus/backdrop/indicator/tap-highlight anchors, the default color, and the
 * base opacity values. These are the DB defaults a consumer does NOT author in
 * the theme JSON and cannot override; `expandTheme` applies them to the
 * consumer's colors.
 */
export const defaultThemeSettings: ThemeSettings = {
	materials,
	defaultColor: 'grey',
	roles,
	/*
	 * The base opacity VALUES, surfaced so a validated theme is complete. The
	 * resolver bakes these alphas into the resolved `rgba(...)` values directly,
	 * so the generator does not read this map; it is supplied so an expanded
	 * `Theme` carries every named opacity.
	 */
	opacities: OPACITY_VALUES_BY_NAME
};
