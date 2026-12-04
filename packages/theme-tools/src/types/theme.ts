/*
 * Core data-model types for the theme input (Data Model 1 + Model 2 of the
 * core-theme-tools design).
 *
 * `theme.json` carries color VALUES only — the fifteen palette steps, the
 * origin / on-origin colors, the focus/backdrop/indicator role anchors, and the
 * base opacity values.
 *
 * The palette, color-index, light/dark, material-name and material-config
 * shapes are the ones the refactored `generate-css/materials/*` sources use, so
 * they are modelled identically here — a refactor can later import these types
 * in place of the module-local ones without any shape drift.
 */

/*
 * These two generic helpers are intentionally inlined here (identical to the
 * copies in `@db-ux/core-foundations`) instead of imported from
 * `@db-ux/core-foundations`. theme-tools is built BEFORE foundations in the
 * monorepo (foundations' theme-CSS generation depends on theme-tools' build
 * output), so a build-time type import from foundations would create a circular
 * build order. They are tiny, stable type aliases, so duplicating them is
 * cheaper than coupling the two package builds.
 */

/**
 * Provide default values for a string literal type but allow any other string
 * as well.
 * @example type Keys = "DEFAULT" | LooseAutocomplete
 */
type LooseAutocomplete = string & Record<never, never>;

/**
 * Assign property types from right to left. Think `Object.assign` for types.
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign
 */
type Assign<Target, Source> = Omit<Target, keyof Source> & Source;

/**
 * @public A `[light, dark]` value pair. Reused from
 * `generate-css/materials/color.ts`.
 */
export type LightDark = [string, string];

/** @public Palette index `0..14` (fifteen adaptive steps). */
export type ColorIndex =
	0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;

/**
 * @public A palette step per scheme. Used by the vibrant-content mapping that
 * selects a step of the color's OWN palette.
 */
export type SchemeSteps = {
	light: ColorIndex;
	dark: ColorIndex;
};

/**
 * @public The Figma material groups a color's vibrant-content mapping is
 * authored for. `basic` is the transparent surface, `basic-level-1..3` are the
 * filled surfaces.
 */
export type VibrantContentGroup =
	| 'basic'
	| 'basic-level-1'
	| 'basic-level-2'
	| 'basic-level-3'
	| 'inverted'
	| 'vibrant';

/**
 * @public The vibrant-content steps of one material group: the text and
 * visual colors (default + hovered) that `[data-vibrant-content="true"]`
 * switches to.
 */
export type VibrantContentSteps = {
	text: SchemeSteps;
	textHovered: SchemeSteps;
	visual: SchemeSteps;
	visualHovered: SchemeSteps;
};

/**
 * @public The per-color step mappings that are not part of the shared
 * material definitions because they differ between colors.
 *
 * - `vibrantContent`: absent for colors without a vibrant tint (the default
 *   `grey` color). Then `[data-vibrant-content="true"]` keeps the regular
 *   (max-contrast) colors of the material.
 */
export type ColorMappings = {
	vibrantContent?: Record<VibrantContentGroup, VibrantContentSteps>;
};

/**
 * @public A full adaptive palette of VALUES for one color: the fifteen steps
 * `0..14` as `[light, dark]` pairs, the named roles the `origin` / `vibrant`
 * references resolve against, and the per-color step {@link ColorMappings}.
 */
export type ColorPalette = Record<ColorIndex, LightDark> & {
	'origin-default': LightDark;
	'origin-hovered': LightDark;
	'on-origin-default': LightDark;
	'vibrant-default': LightDark;
	'vibrant-hovered': LightDark;
	'on-vibrant-default': LightDark;
	mappings: ColorMappings;
};

/**
 * @public The interaction states an `origin` / `vibrant` layer carries. There
 * is no `pressed` state: `:active` uses the `hovered` color.
 */
export type OriginStates = {
	default: string;
	hovered: string;
};

/**
 * @public The authored vibrant-content steps of one material group, per scheme.
 */
export type VibrantContentInput = Record<
	'light' | 'dark',
	{
		text: ColorIndex;
		'text-hovered': ColorIndex;
		visual: ColorIndex;
		'visual-hovered': ColorIndex;
	}
>;

/**
 * @public The single `default` state the `on-origin` layer carries per scheme.
 */
export type OnOriginState = {
	default: string;
};

/**
 * @public The per-color input a consumer authors in the theme JSON, matching
 * the Deutsche Bahn Figma three-layer Palette -> Scheme -> Material model.
 *
 * - `palette`: the fifteen adaptive steps `"0".."14"`, a SINGLE value per step.
 *   The same `palette[N]` value is used in BOTH schemes; the light/dark
 *   difference comes entirely from the Scheme layer selecting different step
 *   numbers per scheme (there is no mirroring in the input).
 * - `origin`: the brand origin anchors, per scheme (`light` / `dark`), each with
 *   `default` / `hovered` states.
 * - `on-origin`: the on-origin color, per scheme, `default` only.
 * - `vibrant` / `on-vibrant`: the background and content color of the
 *   `vibrant` material, identical in both schemes.
 * - `vibrant-content` (optional): the palette steps
 *   `[data-vibrant-content="true"]` switches the text/visual/border roles to,
 *   per material group and scheme. Omitted: the built-in DB mapping
 *   (`defaultVibrantContent`).
 * - `neutral` (optional): a color without a vibrant tint (`grey` and the
 *   semantic colors mapped onto it). Its vibrant-content colors are its
 *   regular colors; an authored `vibrant-content` is ignored.
 * - `origin-base` (optional): provenance only — accepted and IGNORED (it emits
 *   nothing).
 */
export type ColorInput = {
	palette: Record<`${ColorIndex}`, string>;
	origin: {
		light: OriginStates;
		dark: OriginStates;
	};
	'on-origin': {
		light: OnOriginState;
		dark: OnOriginState;
	};
	vibrant: OriginStates;
	'on-vibrant': OnOriginState;
	'vibrant-content'?: Record<VibrantContentGroup, VibrantContentInput>;
	neutral?: boolean;
	'origin-base'?: unknown;
};

/**
 * @public Built-in material names. Reused from
 * `generate-css/materials/material.ts`.
 */
export type MaterialName =
	| 'filled-1'
	| 'filled-2'
	| 'filled-3'
	| 'vibrant'
	| 'origin'
	| 'inverted'
	| 'outlined'
	| 'semi-transparent'
	| 'transparent';

/**
 * The built-in adaptive color names, mirroring `ColorList` (`BaseColorList` +
 * `SemanticColorList`) in `packages/components/src/shared/model.ts`.
 */
const BuiltInColorList = [
	'grey',
	'red',
	'green',
	'yellow',
	'orange',
	'burgundy',
	'pink',
	'violet',
	'blue',
	'cyan',
	'turquoise',
	'neutral',
	'primary',
	'informational',
	'successful',
	'warning',
	'critical'
] as const;

/** @public The built-in adaptive color names. */
export type BaseColorName = (typeof BuiltInColorList)[number];

/**
 * @public The semantic colors every theme has to define. Each one maps onto
 * another color of the theme (a Style Dictionary alias, e.g. `primary` ->
 * `red`); `primary` is the theme's brand color. They are generated like any
 * other color, so `[data-adaptive-color="primary"]` follows the theme mapping.
 */
export const requiredSemanticColors = [
	'neutral',
	'primary',
	'informational',
	'successful',
	'warning',
	'critical'
] as const;

/**
 * @public The colors without a vibrant tint: `[data-vibrant-content="true"]`
 * keeps their regular (max-contrast) colors. Also applies to every semantic
 * color mapped onto one of them (by default `neutral` -> `grey`).
 */
export const neutralColors: readonly string[] = ['grey'];

/**
 * @public Empty by design: a theme or consuming app augments this interface
 * with its own custom color names so they autocomplete as a `ColorName`.
 * Mirrors `OverwriteColors` in `packages/components/src/shared/model.ts`.
 */
export interface OverwriteColors {}

type InternalColors = Assign<
	{
		types: BaseColorName | LooseAutocomplete;
	},
	OverwriteColors
>;

/**
 * @public A color key of the theme's open `colors` map. The built-in
 * `BaseColorName` names autocomplete, while any custom color string (from a
 * consumer's theme) is still accepted via `LooseAutocomplete` — reusing the
 * pattern already implemented in `packages/components/src/shared/model.ts`
 * (Data Model 2), so a custom color behaves exactly like a built-in one.
 */
export type ColorName = InternalColors['types'];

/**
 * @public The container-side roles a material fills (background, border). After
 * the Scheme/Material resolver runs, each role holds the concrete `[light,
 * dark]` value pair the generator emits as `light-dark(l, d)`.
 */
export type ContainerContrastProps = {
	border: LightDark;
	borderHovered: LightDark;
	borderDecorative: LightDark;
	bgDefault: LightDark;
	bgHovered: LightDark;
};

/**
 * @public The content-side roles a material fills (text, visual). After the
 * Scheme/Material resolver runs, each role holds the concrete `[light, dark]`
 * value pair the generator emits as `light-dark(l, d)`.
 */
export type ContentContrastProps = {
	onBgDefault: LightDark;
};

/**
 * @public The values `[data-vibrant-content="true"]` sets for one material and
 * color: the text and border tokens with their tinted colors, plus the vibrant
 * hovered text and visual colors (`--db-text-hovered` / `--db-visual-*` fall
 * back to the text color without them).
 */
export type VibrantContentProps = {
	container: Pick<ContainerContrastProps, 'border' | 'borderHovered'>;
	content: ContentContrastProps & {
		textVibrantHovered: LightDark;
		visualVibrantDefault: LightDark;
		visualVibrantHovered: LightDark;
	};
};

/**
 * @public One material's RESOLVED role values plus its optional high-contrast
 * (WCAG Max) overrides. Produced by `resolveMaterials` from the nested
 * Scheme/Material model against one color's `ColorPalette`; the matrix
 * generator consumes it directly.
 */
export type MaterialConfig = {
	container: ContainerContrastProps;
	content: ContentContrastProps;
	/** The values `[data-vibrant-content="true"]` sets (not in high contrast). */
	vibrantContent: VibrantContentProps;
	/** The precomputed text color of `[data-emphasis="low"]` (not in high contrast). */
	emphasisLow: LightDark;
	highContrast?: Partial<{
		container: Partial<ContainerContrastProps>;
		content: Partial<ContentContrastProps>;
	}>;
};

/**
 * @public A single Material role's UNRESOLVED value: a leaf of light/dark color
 * references plus an optional opacity. `light` / `dark` are a palette step
 * number (`0..14`) or an origin-reference string; `opacity` is an
 * opacity-reference string. The precise enum-typed authoring shape lives in
 * `generate/materials-config.ts` (`SchemeLeaf`), which structurally satisfies
 * this type.
 */
export type MaterialRoleRef = {
	light: number | string;
	dark: number | string;
	opacity?: string;
};

/**
 * @public One material's UNRESOLVED definition: the roles, each a
 * {@link MaterialRoleRef}. `resolveMaterials` joins this with a color's
 * `ColorPalette` to produce a resolved {@link MaterialConfig}.
 *
 * `vibrantContent` names the Figma group whose vibrant-content steps apply
 * (none: the material keeps its regular colors, e.g. `origin`).
 */
export type MaterialDefinition = {
	background: {
		default: MaterialRoleRef;
		hovered: MaterialRoleRef;
	};
	text: {
		default: MaterialRoleRef;
		hovered: MaterialRoleRef;
	};
	visual: {
		default: MaterialRoleRef;
		hovered: MaterialRoleRef;
	};
	border: {
		default: MaterialRoleRef;
		hovered: MaterialRoleRef;
		decorative: MaterialRoleRef;
	};
	/** The text color of `[data-emphasis="low"]`, incl. its opacity. */
	emphasisLow: MaterialRoleRef;
	vibrantContent?: VibrantContentGroup;
};

/**
 * @public The Material layer: one {@link MaterialDefinition} per built-in
 * material name. This is the nested, reference-based model a `Theme` carries
 * (the resolved values are produced per-color at generation time).
 */
export type MaterialDefinitions = Record<MaterialName, MaterialDefinition>;

/**
 * @public A color/index anchor for a single-purpose role (focus, indicator),
 * resolved against the matching `ColorPalette` step. Mirrors today's
 * `FOCUS_OUTLINE_COLOR` / `INDICATOR_COLOR` in
 * `generate-css/materials/color.ts`.
 */
export type ThemeRoleAnchor = {
	color: ColorName;
	index: ColorIndex;
};

/**
 * @public The backdrop (dialog/drawer overlay) anchor: a base color/index plus
 * the weak and strong alpha values the overlay mixes toward transparent.
 * Mirrors today's `BACKDROP_COLOR` in `generate-css/materials/color.ts`.
 */
export type BackdropRoleAnchor = ThemeRoleAnchor & {
	weakAlpha: number;
	strongAlpha: number;
};

/**
 * @public The tap-highlight anchor: a base color/index plus the alpha the
 * `-webkit-tap-highlight-color` mixes toward transparent. Resolves against
 * `palette[index]` (so the dark channel is the mirror step).
 */
export type TapHighlightRoleAnchor = ThemeRoleAnchor & {
	alpha: number;
};

/**
 * @public The focus / backdrop / indicator anchors the generator reads for the
 * document-level role tokens (today's `FOCUS_OUTLINE_COLOR`, `BACKDROP_COLOR`,
 * `INDICATOR_COLOR`).
 */
export type ThemeRoleAnchors = {
	focusOutline: ThemeRoleAnchor;
	backdrop: BackdropRoleAnchor;
	indicator: ThemeRoleAnchor;
	tapHighlight: TapHighlightRoleAnchor;
};

/**
 * @public The fully-resolved theme the generator consumes, produced by
 * `expandTheme` from a `ThemeInput`. Every color is a complete `ColorPalette`
 * of `[light, dark]` pairs.
 */
export interface Theme {
	/**
	 * Open map: built-in color names + any custom color key, each supplying a
	 * full `ColorPalette`.
	 */
	colors: Record<ColorName, ColorPalette>;
	/**
	 * The nested Scheme/Material definitions (reference-based). The generator
	 * resolves them per-color against each `ColorPalette`.
	 */
	materials: MaterialDefinitions;
	/** Which color is the default (today: `"grey"`). */
	defaultColor: ColorName;
	/** Focus / backdrop / indicator anchors. */
	roles: ThemeRoleAnchors;
	/**
	 * Base opacity VALUES the composed (transparent-material) material roles
	 * reference by name, e.g. `"opacity/decorative"`,
	 * `"opacity/materials/enabled"`.
	 */
	opacities: Record<string, number>;
	/**
	 * Alias colors (usually the semantic colors) -> the color they map onto,
	 * e.g. `{ primary: 'red' }`. An alias is also listed in `colors` (with the
	 * palette of its target), but the generator emits no rules of its own for
	 * it: the target's rules match both names
	 * (`:is([data-adaptive-color="red"], [data-adaptive-color="primary"])`).
	 */
	aliases?: Partial<Record<ColorName, ColorName>>;
}

/**
 * The non-color theme settings: everything a `Theme` carries except the color
 * palettes (materials, focus/backdrop/indicator anchors, the default color, and
 * the base opacities). These are built-in DB values a consumer does NOT author
 * and cannot override — they are supplied internally by `defaultThemeSettings`.
 */
export type ThemeSettings = {
	materials: MaterialDefinitions;
	defaultColor: ColorName;
	roles: ThemeRoleAnchors;
	opacities: Record<string, number>;
};

/**
 * @public The theme input a consumer authors: an open `colors` map of
 * {@link ColorInput} palettes (the nested `palette` / `origin` / `on-origin`
 * form). A consumer can add any custom color key (e.g. `"ocean"`) alongside the
 * built-in ones. The non-color settings are NOT part of the input — they are
 * fixed built-ins. `expandTheme` turns this into the full {@link Theme} the
 * generator consumes.
 */
export type ThemeInput = {
	colors: Record<ColorName, ColorInput>;
	/**
	 * Alias colors -> a color of `colors` they map onto (e.g. the semantic
	 * colors, `{ primary: 'red', neutral: 'grey' }`). An alias gets the palette
	 * of its target and shares its CSS rules.
	 */
	aliases?: Partial<Record<ColorName, ColorName>>;
};

/**
 * @public The required baseline — the color and material optimization never
 * drops: the theme's `defaultColor` (today `"grey"`) plus the `filled-1`
 * material.
 */
export const requiredBaseline: {
	color: ColorName;
	material: MaterialName;
} = {
	color: 'grey',
	material: 'filled-1'
};
