---
"@db-ux/core-theme-tools": minor
---

feat(theme-tools): add theme-driven adaptive-color CSS generator

- new `@db-ux/core-theme-tools` package: core generator, CLI (`db-ux-theme-tools`), and unplugin bundler plugin (vite/webpack/esbuild/rollup/rspack/farm)
- reads a Style Dictionary (DTCG) `theme.tokens.json` and emits the adaptive material CSS (`--db-bg-*`, `--db-text-*`, `--db-border-*`)
- component-aware usage detection with `include`/`exclude` escape hatches and configurable `highContrast` output
- configurable outer cascade `layer` (default `db-ux-adaptive`)
- every color carries `vibrant` / `on.vibrant` anchors for the `vibrant` material; the vibrant-content steps are built in and can be overridden per color with a `vibrant-content` group
- the semantic colors `neutral`, `primary`, `informational`, `successful`, `warning` and `critical` are required: each maps onto one of the theme colors, either via the top-level `semanticColors` token group (DTCG color aliases such as `"primary": { "$type": "color", "$value": "{colors.red.origin.base}" }`, as exported by the Theme Builder) or via Style Dictionary references under `colors`; there is no `brand` color, `primary` is the theme's brand color
- the optimized output keeps a whole color group when any of its names is used (e.g. `critical` keeps the `red` rules with all their names), and the `grey` baseline also serves `neutral`
- the alt-state tokens (`--db-alt-state-*`) are resolved against `data-alt-state-material` only; an alt-state color without an alt-state material uses `filled-1`, so set `data-alt-state-material` to the own material to keep it
- `--db-indicator-track-color` (the neutral decorative border) colors the inactive track behind the indicator, independent of the local material
- a semantic color shares the CSS rules of its color (`:is([data-adaptive-color="red"], [data-adaptive-color="primary"])`) instead of getting rules of its own, which makes the generated CSS about 29% smaller for the DB theme
- `--db-text-hovered` (the text on a hovered background) and `--db-visual-default|hovered` (icons) fall back to the text color (`var(--db-text-vibrant-hovered, var(--db-text-default))`, `var(--db-visual-vibrant-default, var(--db-text-default))`); only vibrant content sets `--db-text-vibrant-hovered` / `--db-visual-vibrant-*`
- `[data-vibrant-content="true"]` overwrites `--db-text-default` and `--db-border-default|hovered` with the tinted colors of the current material and color and sets the vibrant hovered and visual colors (on the element, on material elements inside it, and on plain elements inside a material); `data-vibrant-content="false"` opts out, the neutral colors keep their regular colors and high contrast always uses the max-contrast colors
- `[data-emphasis="low"]` sets precomputed low-emphasis text colors per material and color (e.g. palette 0 / 14 at 75% on the filled materials) in the last layer `material-emphasis`, so it wins over vibrant content; not in high contrast
- `[data-emphasis="high"]` sets `--db-font-weight: bold` and the font weight
- every material and color declares precomputed disabled tokens for both token sets: `--db-[alt-state-]text-disabled`, `visual-disabled` and `bg-disabled` (32% of the regular color) and `border-disabled` (16%)
- `[data-disabled="true"]` points the regular tokens (`-default` and `-hovered`) of the element and of every element inside it to the disabled tokens, in the last layer `material-disabled`, so it wins over low emphasis and vibrant content (also in high contrast); `data-disabled="false"` opts a part out
- the tokens are plain `light-dark()` values: there is no runtime `--db-adaptive-transparency` anymore
- the alt-state token set (`--db-alt-state-*`, used for hover and the checked / active state) has the same content modes: `data-alt-state-vibrant-content="true"` and `data-alt-state-emphasis="low"` (opt-outs `"false"` / `"high"`)
- there are no `-pressed` and no `-vibrant` tokens: `:active` uses the `-hovered` tokens and tinted content comes from `data-vibrant-content`
