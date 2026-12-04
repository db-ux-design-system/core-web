/*
 * The adaptive-material CSS generator, lifted from
 * `generate-css/materials/index.ts` + `generate-css/materials/material.ts`.
 *
 * The refactor is purely about WHERE the values come from: the former module
 * constants (`colors`, `materials`, `DEFAULT_COLOR`, `FOCUS_OUTLINE_COLOR`,
 * `BACKDROP_COLOR`, `INDICATOR_COLOR`) are now read from a passed-in `Theme`,
 * so the color/material VALUES are an INPUT rather than hard-coded. The emit
 * logic, selectors, ordering, and whitespace are unchanged, so feeding
 * `defaultTheme` reproduces today's `generated-colors.css` byte-for-byte
 * (Requirement 1.5).
 *
 * The CSS-property-name maps (`containerPropToCss` / `contentPropToCss`) stay
 * here: they map a material-role key to its generated custom-property name and
 * carry no color VALUES, so they are generator logic, not theme input.
 */

import type { HighContrastMode } from '../types/generate.js';
import type {
	ColorName,
	ColorPalette,
	ContainerContrastProps,
	ContentContrastProps,
	LightDark,
	MaterialConfig,
	MaterialDefinitions,
	MaterialName,
	Theme
} from '../types/theme.js';
import { DISABLED_OPACITY, resolveMaterials } from './materials-config.js';

/** Which side of a material a rule renders: the container or the content roles. */
type MaterialSide = 'container' | 'content';

/**
 * The resolved optimization filter the matrix generator honours. `colors` and
 * `materials` are the already-baseline-unioned keep-sets `generate` computes
 * (so this module does no baseline logic of its own); `highContrast` selects
 * which high-contrast branch(es) to emit. All fields are required here —
 * `generate` resolves the defaults (keep everything, high-contrast `"both"`)
 * before calling in, so the matrix generator stays a pure projection of an
 * explicit filter.
 */
export type MaterialsFilter = {
	colors: ReadonlySet<ColorName>;
	materials: ReadonlySet<MaterialName>;
	highContrast: HighContrastMode;
};

/**
 * Build the full, no-op filter (keep every color and material in the theme,
 * both high-contrast branches). Used so the standalone
 * `generateMaterialsCss(theme)` entry emits the complete matrix.
 */
const fullFilter = (theme: Theme): MaterialsFilter => ({
	colors: new Set(Object.keys(theme.colors) as ColorName[]),
	materials: new Set(Object.keys(theme.materials) as MaterialName[]),
	highContrast: 'both'
});

// --- CSS property-name maps ---

type ContainerProp = keyof ContainerContrastProps;
type ContentProp = keyof ContentContrastProps;

/*
 * `borderHovered` is not part of the matrix: it equals the border in every
 * material and color, so `--db-border-hovered` falls back to
 * `--db-border-default` (`generateFallbackCss`); only vibrant content sets a
 * hovered border (`vibrantPropToCss`).
 */
const containerPropToCss = (
	prefix = ''
): Partial<Record<ContainerProp, string>> => ({
	border: `--db-${prefix}border-default`,
	borderDecorative: `--db-${prefix}border-decorative`,
	bgDefault: `--db-${prefix}bg-default`,
	bgHovered: `--db-${prefix}bg-hovered`
});

const contentPropToCss = (prefix = ''): Record<ContentProp, string> => ({
	onBgDefault: `--db-${prefix}text-default`
});

/** The vibrant colors, only set by `[data-vibrant-content="true"]`. */
const vibrantPropToCss = (prefix = ''): Record<string, string> => ({
	textVibrantHovered: `--db-${prefix}text-vibrant-hovered`,
	visualVibrantDefault: `--db-${prefix}visual-vibrant-default`,
	visualVibrantHovered: `--db-${prefix}visual-vibrant-hovered`,
	// The tinted hovered border (the regular one equals the border).
	borderHovered: `--db-${prefix}border-vibrant-hovered`
});

/**
 * The attribute that switches a token set (`''` base, `'alt-state-'`) to the
 * vibrant (tinted) colors.
 */
const vibrantContentAttribute = (p: string): string =>
	`[data-${p}vibrant-content="true"]`;

/** The attribute that switches a token set to the low-emphasis colors. */
const emphasisLowAttribute = (p: string): string => `[data-${p}emphasis="low"]`;

/**
 * The disabled tokens of a token set, precomputed per material and color
 * from the regular colors (see `DISABLED_OPACITY`). `[data-disabled="true"]`
 * points the regular tokens to them. The icons use the disabled text (both
 * come from the text color), the border the decorative border (both 16%), so
 * neither needs an own token.
 */
const disabledPropToCss = (prefix = '') => ({
	text: `--db-${prefix}text-disabled`,
	bg: `--db-${prefix}bg-disabled`
});

/** Switches an area to the disabled tokens; `"false"` opts a part out. */
const DISABLED_ATTRIBUTE = '[data-disabled="true"]';
const DISABLED_OPT_OUT = '[data-disabled="false"]';

/** Parse a resolved channel (`#rgb`, `#rrggbb`, `#rrggbbaa`, `rgba(...)`). */
const parseColor = (
	value: string
): [number, number, number, number] | undefined => {
	const hex = /^#([\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.exec(value.trim());
	if (hex) {
		const digits =
			hex[1].length === 3
				? [...hex[1]].map((digit) => digit + digit).join('')
				: hex[1];
		const channel = (index: number) =>
			Number.parseInt(digits.slice(index, index + 2), 16);
		return [
			channel(0),
			channel(2),
			channel(4),
			digits.length === 8 ? channel(6) / 255 : 1
		];
	}

	const rgb =
		/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i.exec(
			value.trim()
		);
	if (rgb) {
		const alpha = rgb[4]
			? rgb[4].endsWith('%')
				? Number.parseFloat(rgb[4]) / 100
				: Number.parseFloat(rgb[4])
			: 1;
		return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), alpha];
	}

	return undefined;
};

/** A resolved channel with its alpha multiplied by `factor`. */
const fadeColor = (value: string, factor: number): string => {
	const color = parseColor(value);
	if (!color) {
		// Unknown format: let the browser compute it.
		return `color-mix(in srgb, ${value} ${factor * 100}%, transparent)`;
	}

	const [r, g, b, a] = color;
	return `rgba(${r}, ${g}, ${b}, ${Number((a * factor).toFixed(4))})`;
};

/**
 * The disabled tokens for a set of resolved roles: the text and the
 * background at the disabled opacity. Only the roles present in `props` are
 * rendered (the high-contrast rules override a subset).
 */
const renderDisabled = (
	props: Partial<ContainerContrastProps & ContentContrastProps>,
	prefix: string,
	indent = ''
): string => {
	const css = disabledPropToCss(prefix);
	const entries: Array<[string, LightDark | undefined, number]> = [
		[css.text, props.onBgDefault, DISABLED_OPACITY.content],
		[css.bg, props.bgDefault, DISABLED_OPACITY.content]
	];
	return entries
		.filter((entry): entry is [string, LightDark, number] =>
			Boolean(entry[1])
		)
		.map(
			([cssProp, [light, dark], factor]) =>
				`${indent}\t${cssProp}: light-dark(${fadeColor(light, factor)}, ${fadeColor(dark, factor)});`
		)
		.join('\n');
};

/**
 * `--db-text-hovered` and `--db-visual-*` follow the text color unless vibrant
 * content sets a vibrant color. A `var()` resolves where it is declared, so the
 * rule matches every element that (re)defines the text color;
 * `data-[alt-state-]vibrant-content="false"` drops the vibrant colors it would
 * inherit. `data-[alt-state-]emphasis="high"` switches the font weight.
 */
const generateFallbackCss = (): string => {
	const props = PREFIXES.flatMap((p) => [
		`\t--db-${p}border-hovered: var(--db-${p}border-vibrant-hovered, var(--db-${p}border-default));`,
		`\t--db-${p}text-hovered: var(--db-${p}text-vibrant-hovered, var(--db-${p}text-default));`,
		`\t--db-${p}visual-default: var(--db-${p}visual-vibrant-default, var(--db-${p}text-default));`,
		`\t--db-${p}visual-hovered: var(--db-${p}visual-vibrant-hovered, var(--db-${p}text-hovered));`
	]).join('\n');
	const selector = `:where(:root, :host, ${PREFIXES.flatMap((p) =>
		['material', 'adaptive-color', 'vibrant-content', 'emphasis'].map(
			(attribute) => `[data-${p}${attribute}]`
		)
	).join(', ')})`;
	const perPrefix = PREFIXES.map((p) => {
		const reset = Object.values(vibrantPropToCss(p))
			.map((cssProp) => `\t${cssProp}: initial;`)
			.join('\n');
		/*
		 * The base emphasis applies right away (children inherit the weight);
		 * the alt-state one only while hovered / checked, which the component
		 * styles apply.
		 */
		const fontWeight = p ? '' : '\n\tfont-weight: var(--db-font-weight);';
		return `[data-${p}vibrant-content="false"] {\n${reset}\n}\n\n[data-${p}emphasis="high"] {\n\t--db-${p}font-weight: bold;${fontWeight}\n}\n\n`;
	}).join('');
	return `${selector} {\n${props}\n}\n\n${perPrefix}`;
};

/** The prefixes of the two generated token sets (base + alternative state). */
const PREFIXES = ['', 'alt-state-'] as const;

/** The document (or shadow) root: the default material and color. */
const ROOT_SELECTOR = ':is(:root,:host)';

/**
 * `[data-disabled="true"]` points the regular tokens of both token sets to
 * the precomputed disabled tokens (incl. the hovered ones, so nothing inside
 * a disabled area changes on hover). A `var()` resolves where it is declared,
 * so the rule matches the disabled element and every element inside it that
 * (re)defines the text color: material / color elements bring their own
 * disabled tokens, the vibrant-content and emphasis elements would overwrite
 * the inherited text. `data-disabled="false"` opts a part out (e.g. a
 * tooltip of a disabled button). It sits in the last layer: disabled wins
 * over low emphasis and vibrant content. It also applies in high contrast,
 * whose rules carry their own disabled tokens.
 */
const generateDisabledCss = (): string => {
	const redefiningElements = PREFIXES.flatMap((p) =>
		['material', 'adaptive-color', 'vibrant-content', 'emphasis'].map(
			(attribute) => `[data-${p}${attribute}]`
		)
	).join(', ');
	const selectors = [
		DISABLED_ATTRIBUTE,
		`${DISABLED_ATTRIBUTE} :is(${redefiningElements}):not(${DISABLED_OPT_OUT}, ${DISABLED_OPT_OUT} *)`
	];
	const declarations = PREFIXES.flatMap((p) => {
		const disabled = disabledPropToCss(p);
		const decorative = `--db-${p}border-decorative`;
		return [
			[`--db-${p}text-default`, disabled.text],
			[`--db-${p}text-hovered`, disabled.text],
			[`--db-${p}visual-default`, disabled.text],
			[`--db-${p}visual-hovered`, disabled.text],
			[`--db-${p}bg-default`, disabled.bg],
			[`--db-${p}bg-hovered`, disabled.bg],
			[`--db-${p}border-default`, decorative],
			[`--db-${p}border-hovered`, decorative]
		].map(([token, value]) => `\t${token}: var(${value});`);
	}).join('\n');
	return `${selectors.join(',\n')} {\n${declarations}\n}\n\n`;
};

// --- Types ---

/*
 * The values of a material are resolved per palette at render time (via
 * `resolveMaterials`); every rule renders all sides (container and content)
 * of one material + color for all selectors that share these values (see
 * `materialTargets`).
 */
type HighContrastRule = {
	material: MaterialName;
	/** The sides that carry high-contrast overrides. */
	sides: MaterialSide[];
};

// --- Helpers ---

/**
 * The value of a generated color token. The disabled state uses its own
 * precomputed tokens (`renderDisabled`, `[data-disabled="true"]`) and low
 * emphasis precomputed colors too, so no token needs a runtime transparency.
 */
const colorValue = (light: string, dark: string): string =>
	`light-dark(${light}, ${dark})`;

/*
 * Render a set of RESOLVED role values. After the Scheme/Material resolver runs
 * each prop already holds its `[light, dark]` value pair, so this emits the
 * value directly — the opacity (when any) is already baked into the value
 * string as `rgba(...)`. Roles without a CSS property in `cssMap` are not
 * emitted (e.g. the hovered border, which falls back to the border).
 */
const renderProps = (
	props:
		| ContainerContrastProps
		| ContentContrastProps
		| Partial<ContainerContrastProps>
		| Partial<ContentContrastProps>,
	cssMap: Record<string, string | undefined>,
	indent = ''
): string =>
	Object.entries(props)
		.filter(([prop]) => cssMap[prop] !== undefined)
		.map(([prop, [light, dark]]) => {
			const cssProp = cssMap[prop];
			return `${indent}\t${cssProp}: ${colorValue(light, dark)};`;
		})
		.join('\n');

// --- Generate CSS for a given prefix ---

const generateForPrefix = (
	theme: Theme,
	prefix: string,
	filter: MaterialsFilter
): {
	materialCss: string;
	vibrantContentCss: (contrastGuard: string) => string;
	emphasisLowCss: (contrastGuard: string) => string;
	generateAllHcCss: (hcSelectorPrefix: string, indent?: string) => string;
} => {
	const { defaultColor } = theme;
	/*
	 * Project the theme's colors/materials down to the kept sets, preserving the
	 * theme's own insertion order (so a filtered run is a subset of the full
	 * run's rule order). `generate` has already unioned the Required_Baseline
	 * into the filter, so no baseline logic is needed here.
	 */
	const colors = Object.fromEntries(
		Object.entries(theme.colors).filter(([name]) =>
			filter.colors.has(name as ColorName)
		)
	) as Record<ColorName, ColorPalette>;
	const materials = Object.fromEntries(
		Object.entries(theme.materials).filter(([name]) =>
			filter.materials.has(name as MaterialName)
		)
	) as MaterialDefinitions;

	/*
	 * Resolve the kept material DEFINITIONS against a palette into concrete role
	 * VALUES, memoized per palette so each color resolves once even though it is
	 * rendered across several selector groups.
	 */
	const resolvedCache = new Map<
		ColorPalette,
		Record<MaterialName, MaterialConfig>
	>();
	const resolveFor = (
		palette: ColorPalette
	): Record<MaterialName, MaterialConfig> => {
		let resolved = resolvedCache.get(palette);
		if (!resolved) {
			resolved = resolveMaterials(materials, palette);
			resolvedCache.set(palette, resolved);
		}
		return resolved;
	};

	const p = prefix ? `${prefix}-` : '';
	const containerCss = containerPropToCss(prefix ? `${prefix}-` : '');
	const contentCss = contentPropToCss(prefix ? `${prefix}-` : '');
	const dataColor = `data-${p}adaptive-color`;
	const dataMaterial = `data-${p}material`;

	/*
	 * The colors grouped by the color they render: an alias (a semantic color
	 * such as `primary` -> `red`) shares the rules of its target, so one rule
	 * matches both names. A group is emitted when any of its names is kept,
	 * always with all of its names: the extra names cost only selector text,
	 * and e.g. the `grey` baseline then also serves `neutral`. Each entry is
	 * the color selector (`[data-adaptive-color="red"]` or
	 * `:is([data-adaptive-color="red"], [data-adaptive-color="primary"])`,
	 * same specificity) and the palette.
	 */
	const colorGroups: Array<[string, ColorPalette]> = (() => {
		const byTarget = new Map<
			ColorName,
			{ names: ColorName[]; palette: ColorPalette; kept: boolean }
		>();
		for (const [name, palette] of Object.entries(theme.colors) as Array<
			[ColorName, ColorPalette]
		>) {
			const target = theme.aliases?.[name] ?? name;
			const kept = filter.colors.has(name);
			const group = byTarget.get(target);
			if (group) {
				group.names.push(name);
				group.kept ||= kept;
			} else {
				byTarget.set(target, { names: [name], palette, kept });
			}
		}
		return [...byTarget.values()]
			.filter(({ kept }) => kept)
			.map(({ names, palette }) => {
				const parts = names.map((name) => `[${dataColor}="${name}"]`);
				return [
					parts.length === 1 ? parts[0] : `:is(${parts.join(', ')})`,
					palette
				];
			});
	})();

	const sides = {
		container: containerCss,
		content: contentCss
	} as const;

	const sideNames = Object.keys(sides) as MaterialSide[];

	/**
	 * The declarations of the given sides, one block per side, plus the
	 * disabled tokens derived from the same (resolved) roles.
	 */
	const renderSides = (
		sidesToRender: MaterialSide[],
		propsOf: (side: MaterialSide) => Parameters<typeof renderProps>[0],
		indent = ''
	): string => {
		const blocks = sidesToRender.map((side) =>
			renderProps(propsOf(side), sides[side], indent)
		);
		const roles = Object.assign(
			{},
			...sidesToRender.map((side) => propsOf(side))
		) as Partial<ContainerContrastProps & ContentContrastProps>;
		blocks.push(renderDisabled(roles, p, indent));
		return blocks.filter(Boolean).join('\n');
	};

	/*
	 * Collect the high-contrast override rules. The override SET (which roles a
	 * material overrides) is color-agnostic, so a single resolve against the
	 * default palette tells us which (material, side) pairs carry overrides; the
	 * concrete values are resolved per-palette at render time.
	 */
	const defaultResolved = resolveFor(colors[defaultColor]);
	const highContrastDiffRules: HighContrastRule[] = [];
	for (const matName of Object.keys(materials) as MaterialName[]) {
		const hc = defaultResolved[matName].highContrast;
		if (!hc) {
			continue;
		}
		const overriddenSides = sideNames.filter((side) => {
			const overrides = hc[side];
			return overrides && Object.keys(overrides).length > 0;
		});
		if (overriddenSides.length > 0) {
			highContrastDiffRules.push({
				material: matName,
				sides: overriddenSides
			});
		}
	}

	// --- Defaults ---
	const defaultPalette = colors[defaultColor];
	const materialNames = Object.keys(materials) as MaterialName[];

	/*
	 * Every selector that renders one material in one color, so each set of
	 * values is written once (the selectors keep their own specificity in the
	 * list):
	 *   - the material element with the color: `[m][color]`,
	 *   - a plain element with the color inside the material element:
	 *     `[m] [color]:not([data-material])`,
	 *   - `filled-1` only: an element with the color and no material
	 *     (`[color]:not([data-material])`),
	 *   - the default color only: the material element without a color
	 *     (`[m]:not([data-adaptive-color])`) and, for `filled-1`, the root.
	 * The order keeps the relevant cascade of the former separate rules:
	 * elements with and without `data-material` and different colors never
	 * match the same rule pair, and the descendant rules of one color keep
	 * their material order.
	 */
	const defaultGroupIndex = colorGroups.findIndex(([colorSel]) =>
		colorSel.includes(`[${dataColor}="${defaultColor}"]`)
	);
	const materialTargets = (
		names: readonly MaterialName[]
	): Array<{
		material: MaterialName;
		palette: ColorPalette;
		selectors: string[];
	}> => {
		const groups = [
			{
				colorSel: colorGroups[defaultGroupIndex]?.[0],
				palette: defaultPalette,
				isDefault: true
			},
			...colorGroups
				.filter((_, index) => index !== defaultGroupIndex)
				.map(([colorSel, palette]) => ({
					colorSel,
					palette,
					isDefault: false
				}))
		];
		return groups.flatMap(({ colorSel, palette, isDefault }) =>
			names.map((material) => {
				const materialSel = `[${dataMaterial}="${material}"]`;
				const selectors: string[] = [];
				if (isDefault) {
					if (material === 'filled-1') {
						selectors.push(ROOT_SELECTOR);
					}
					selectors.push(`${materialSel}:not([${dataColor}])`);
				}
				if (colorSel) {
					if (material === 'filled-1') {
						selectors.push(`${colorSel}:not([${dataMaterial}])`);
					}
					selectors.push(
						`${materialSel}${colorSel}`,
						`${materialSel} ${colorSel}:not([${dataMaterial}])`
					);
				}
				return { material, palette, selectors };
			})
		);
	};

	let css = '';
	for (const { material, palette, selectors } of materialTargets(
		materialNames
	)) {
		const config = resolveFor(palette)[material];
		css += `${selectors.join(',\n')} {\n${renderSides(sideNames, (side) => config[side])}\n}\n\n`;
	}

	// --- Vibrant content ---
	/*
	 * `[data-vibrant-content="true"]` overwrites the regular text, visual and
	 * border tokens with the tinted colors of the current material and color.
	 * For every material rule above, three selectors apply it:
	 *   - the material element itself carries the attribute,
	 *   - the material element sits inside a vibrant-content area (its own
	 *     literal values would win otherwise), unless it opts out with
	 *     `data-vibrant-content="false"`,
	 *   - a plain element with the attribute sits inside the material element.
	 * `contrastGuard` (appended to every selector) and the media query wrapper
	 * added by the caller switch it off in high contrast.
	 */
	const ownMaterialElements = `:is([${dataMaterial}], [${dataColor}])`;

	/*
	 * A content mode (vibrant content, low emphasis): `attribute` switches it
	 * on, `optOut` excludes a material element inside the area, `declarations`
	 * renders the values for one resolved material + color.
	 */
	type ContentMode = {
		attribute: string;
		optOut: string;
		declarations: (config: MaterialConfig) => string;
	};

	const vibrantMap = {
		...containerCss,
		...contentCss,
		...vibrantPropToCss(p)
	};
	// The alt-state token set has its own attributes (`data-alt-state-*`).
	const vibrantContentMode: ContentMode = {
		attribute: vibrantContentAttribute(p),
		optOut: `:not([data-${p}vibrant-content="false"])`,
		declarations: (config) =>
			renderProps(
				{
					...config.vibrantContent.container,
					...config.vibrantContent.content
				},
				vibrantMap
			)
	};

	/*
	 * Low emphasis writes the precomputed low-emphasis color into the text
	 * (per material + color) and drops the vibrant colors (it wins over vibrant
	 * content), so hovered text and the visual colors fall back to it.
	 */
	const emphasisLowMode: ContentMode = {
		attribute: emphasisLowAttribute(p),
		optOut: `:not([data-${p}emphasis="high"])`,
		declarations: (config) =>
			renderProps({ onBgDefault: config.emphasisLow }, contentCss)
	};

	/*
	 * Dropping the vibrant colors does not depend on the material or color, so
	 * it is one rule for every element the low-emphasis rules match: the
	 * element itself (also covers a plain element inside a material) and the
	 * material elements inside it.
	 */
	const emphasisLowResetCss = (contrastGuard: string): string => {
		const selectors = [
			emphasisLowMode.attribute,
			`${emphasisLowMode.attribute} ${ownMaterialElements}${emphasisLowMode.optOut}`
		].map((part) => `${part}${contrastGuard}`);
		const reset = Object.values(vibrantPropToCss(p))
			.map((cssProp) => `\t${cssProp}: initial;`)
			.join('\n');
		return `${selectors.join(',\n')} {\n${reset}\n}\n\n`;
	};

	const contentModeCss = (
		mode: ContentMode,
		contrastGuard: string
	): string => {
		/*
		 * The three selectors of the mode for every base selector of a
		 * material + color (the root has no ancestor, so it skips the one for
		 * an element inside the mode area).
		 */
		const rule = (bases: string[], config: MaterialConfig): string => {
			const selectors = [
				...bases.map((base) => `${base}${mode.attribute}`),
				...bases
					.filter((base) => base !== ROOT_SELECTOR)
					.map((base) => `${mode.attribute} ${base}${mode.optOut}`),
				...bases.map(
					(base) =>
						`${base} ${mode.attribute}:not(${ownMaterialElements})`
				)
			].map((part) => `${part}${contrastGuard}`);
			return `${selectors.join(',\n')} {\n${mode.declarations(config)}\n}\n\n`;
		};

		let out = '';
		for (const { material, palette, selectors } of materialTargets(
			materialNames
		)) {
			out += rule(selectors, resolveFor(palette)[material]);
		}
		return out;
	};
	const vibrantContentCss = (contrastGuard: string): string =>
		contentModeCss(vibrantContentMode, contrastGuard);
	const emphasisLowCss = (contrastGuard: string): string =>
		emphasisLowResetCss(contrastGuard) +
		contentModeCss(emphasisLowMode, contrastGuard);

	// --- High contrast generator ---
	const generateAllHcCss = (
		hcSelectorPrefix: string,
		indent = ''
	): string => {
		let out = '';

		/*
		 * The resolved high-contrast overrides for a (material, side), for the
		 * given palette. `highContrast` is always present on a resolved config
		 * (the resolver fills it for every material), so the side lookup is
		 * safe for every rule collected above.
		 */
		const hcProps = (
			material: MaterialName,
			side: MaterialSide,
			palette: ColorPalette
		): Partial<ContainerContrastProps> | Partial<ContentContrastProps> =>
			resolveFor(palette)[material].highContrast![side] ?? {};

		// The root of the high-contrast branch (the prefix without its space).
		const rootSel = hcSelectorPrefix.trimEnd() || ROOT_SELECTOR;
		const hcRules = new Map(
			highContrastDiffRules.map((rule) => [rule.material, rule])
		);

		for (const { material, palette, selectors } of materialTargets([
			...hcRules.keys()
		])) {
			const rule = hcRules.get(material)!;
			const selectorList = selectors
				.map(
					(selector) =>
						`${indent}${selector === ROOT_SELECTOR ? rootSel : `${hcSelectorPrefix}${selector}`}`
				)
				.join(',\n');
			const declarations = renderSides(
				rule.sides,
				(side) => hcProps(material, side, palette),
				indent
			);
			out += `${selectorList} {\n${declarations}\n${indent}}\n\n`;
		}

		return out;
	};

	return {
		materialCss: css,
		vibrantContentCss,
		emphasisLowCss,
		generateAllHcCss
	};
};

// --- Public API ---

/**
 * Generate the adaptive-material CSS from a theme's color/material VALUES.
 * Equivalent to the former `generateMaterialsCss()`, but reading every value
 * from `theme` instead of module constants.
 */
export const generateMaterialsCss = (
	theme: Theme,
	filter: MaterialsFilter = fullFilter(theme)
): string => {
	const { colors, roles } = theme;
	const defaultSet = generateForPrefix(theme, '', filter);
	const activeSet = generateForPrefix(theme, 'alt-state', filter);

	let css =
		'@layer material, material-high-contrast, material-emphasis, material-disabled, size;\n\n';

	const focusPalette = colors[roles.focusOutline.color];
	const [focusLight, focusDark] = focusPalette[roles.focusOutline.index];

	// Backdrop: a dimmed grey, alpha applied via color-mix on the light-dark value.
	const backdropPalette = colors[roles.backdrop.color];
	const [backdropLight, backdropDark] = backdropPalette[roles.backdrop.index];
	const backdrop = (alpha: number): string =>
		`color-mix(in srgb, light-dark(${backdropLight}, ${backdropDark}) ${alpha * 100}%, transparent)`;

	// Indicator (active tab/navigation marker), based on brand/7. Pride gradient:
	// each stop falls back to `--db-indicator-color` until the consumer sets the
	// `--db-pride-*` custom properties.
	const indicatorPalette = colors[roles.indicator.color];
	const [indicatorLight, indicatorDark] =
		indicatorPalette[roles.indicator.index];
	const indicatorColor = `light-dark(${indicatorLight}, ${indicatorDark})`;

	/*
	 * Indicator track (the inactive line behind the indicator, e.g. under the
	 * tabs): the decorative border of the neutral color on `filled-1`. Global,
	 * so it does not depend on the material of the element drawing it (a
	 * transparent tab-list has a fully transparent decorative border).
	 */
	const trackPalette = colors.neutral ?? colors[theme.defaultColor];
	const [trackLight, trackDark] = resolveMaterials(
		theme.materials,
		trackPalette
	)['filled-1'].container.borderDecorative;
	const indicatorTrackColor = `light-dark(${trackLight}, ${trackDark})`;

	const prideStops: Array<[string, string]> = [
		['--db-pride-red', '16.7%'],
		['--db-pride-orange', '0'],
		['--db-pride-orange', '33.4%'],
		['--db-pride-yellow', '0'],
		['--db-pride-yellow', '50.1%'],
		['--db-pride-green', '0'],
		['--db-pride-green', '66.8%'],
		['--db-pride-blue', '0'],
		['--db-pride-blue', '83.5%'],
		['--db-pride-violet', '0']
	];
	const indicatorBackground = `linear-gradient(135deg, ${prideStops
		.map(
			([prop, stop]) => `var(${prop}, var(--db-indicator-color)) ${stop}`
		)
		.join(', ')})`;

	css += `:is(:root,:host) {\n\t--db-focus-outline-color: light-dark(${focusLight}, ${focusDark});\n\t--db-divider-bg-color: var(--db-border-decorative);\n\t--db-backdrop-color-weak: ${backdrop(roles.backdrop.weakAlpha)};\n\t--db-backdrop-color-strong: ${backdrop(roles.backdrop.strongAlpha)};\n\t--db-indicator-color: ${indicatorColor};\n\t--db-indicator-background: ${indicatorBackground};\n\t--db-indicator-track-color: ${indicatorTrackColor};\n\t--db-font-weight: normal;\n\t--db-alt-state-font-weight: normal;\n\t--db-opacity-disabled: 0.4;\n}\n\n`;

	// Apply the base surface to the root/host itself so an unstyled document
	// (or a custom-element host) picks up the adaptive background and text color.
	css += `:root,\n:host {\n\tbackground-color: var(--db-bg-default);\n\tcolor: var(--db-text-default);\n}\n\n`;

	// `[data-pride="true"]` opt-in: set the `--db-pride-*` stops to the adaptive
	// origin colors so the indicator (and anything using them) renders the pride
	// gradient. Uses `green` for the green stop (the former `light-green` is not
	// part of the adaptive palette).
	const prideMap: Array<[string, ColorName]> = [
		['--db-pride-red', 'red'],
		['--db-pride-orange', 'orange'],
		['--db-pride-yellow', 'yellow'],
		['--db-pride-green', 'green'],
		['--db-pride-blue', 'blue'],
		['--db-pride-violet', 'violet']
	];
	const prideProps = prideMap
		.map(([prop, color]) => {
			const [light, dark] = colors[color]['origin-default'];
			return `\t${prop}: light-dark(${light}, ${dark});`;
		})
		.join('\n');
	css += `[data-pride="true"] {\n${prideProps}\n}\n\n`;

	// Document-level colors that `default-required.base` deliberately omits so
	// the adaptive bundle stays free of the legacy color layer: the list-marker
	// color reuses `--db-indicator-color` (brand/7, same source as the indicator)
	// and the tap-highlight is a subtle translucent cyan (the adaptive
	// equivalent of the former informational semi-transparent).
	css += `:where(ul) li::marker {\n\tcolor: var(--db-indicator-color);\n}\n\n`;

	const tapPalette = colors[roles.tapHighlight.color];
	const [tapLight, tapDark] = tapPalette[roles.tapHighlight.index];
	const tapHighlight = `color-mix(in srgb, light-dark(${tapLight}, ${tapDark}) ${roles.tapHighlight.alpha * 100}%, transparent)`;
	css += `html {\n\t-webkit-tap-highlight-color: ${tapHighlight};\n}\n\n`;

	/*
	 * High-contrast has two independent delivery branches: the opt-in
	 * `[data-contrast="more"]` attribute selector and the
	 * `@media (prefers-contrast: more)` query. The `highContrast` mode selects
	 * which to emit — `"both"`, `"data-attribute"`, `"media-query"`, or `"none"`
	 * (emit nothing). When at least one branch is emitted they share the single
	 * `@layer material-high-contrast` wrapper.
	 */
	const emitDataAttribute =
		filter.highContrast === 'both' ||
		filter.highContrast === 'data-attribute';
	const emitMediaQuery =
		filter.highContrast === 'both' || filter.highContrast === 'media-query';

	/*
	 * Vibrant content and low emphasis do not apply in high contrast (which
	 * always uses the max-contrast colors): their rules skip elements inside
	 * `[data-contrast="more"]` and the `prefers-contrast: more` query.
	 */
	const contrastGuard = emitDataAttribute
		? ':where(:not([data-contrast="more"] *))'
		: '';
	const withoutHighContrast = (rules: string): string =>
		emitMediaQuery
			? `@media not (prefers-contrast: more) {\n${rules}}\n\n`
			: rules;

	css += '@layer material {\n\n';
	css += generateFallbackCss();
	css += defaultSet.materialCss;
	css += activeSet.materialCss;
	css += withoutHighContrast(
		defaultSet.vibrantContentCss(contrastGuard) +
			activeSet.vibrantContentCss(contrastGuard)
	);
	css += '} /* @layer material */\n\n';

	if (emitDataAttribute || emitMediaQuery) {
		css += '@layer material-high-contrast {\n\n';
		if (emitDataAttribute) {
			css += defaultSet.generateAllHcCss(
				':is(:root,:host)[data-contrast="more"] '
			);
			css += activeSet.generateAllHcCss(
				':is(:root,:host)[data-contrast="more"] '
			);
		}
		if (emitMediaQuery) {
			css += `@media (prefers-contrast: more) {\n${defaultSet.generateAllHcCss('', '\t')}${activeSet.generateAllHcCss('', '\t')}}\n\n`;
		}
		css += '} /* @layer material-high-contrast */\n';
	}

	/*
	 * Low emphasis has the highest priority: its own, last layer wins over
	 * vibrant content regardless of selector specificity. Like vibrant content
	 * it does not apply in high contrast.
	 */
	css += '\n@layer material-emphasis {\n\n';
	css += withoutHighContrast(
		defaultSet.emphasisLowCss(contrastGuard) +
			activeSet.emphasisLowCss(contrastGuard)
	);
	css += '} /* @layer material-emphasis */\n';

	// Disabled has the highest priority (also in high contrast).
	css += '\n@layer material-disabled {\n\n';
	css += generateDisabledCss();
	css += '} /* @layer material-disabled */\n';

	return css;
};
