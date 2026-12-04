# @db-ux/core-theme-tools

Theme-driven adaptive-color CSS generator for the DB UX Design System – Generation 3. Ships one framework-agnostic core generator plus two thin delivery surfaces over it: a CLI (`db-ux-theme-tools`) and an unplugin bundler plugin (`/vite`, `/webpack`, `/esbuild`).

> Repo-wide rules (changesets, commit/PR workflow, code style, `pnpm exec` over `npx`/`dlx`, Node 26, `@db-ux/core-*` naming, `@public` tagging for Knip, generation-naming) live in the root [`AGENTS.md`](../../AGENTS.md). This file only covers what is specific to this package — it does not duplicate those rules.

## Key Facts

- **ESM only** (`"type": "module"`)
- Built with `tsc` to `build/`
- Published binary: **`db-ux-theme-tools`** (keep the `bin` key an explicit, plain command name — don't rely on scoped-key basename normalization)
- Subpath exports: `.` (core), `/cli`, `/vite`, `/webpack`, `/esbuild`

## Scripts

```bash
pnpm run build        # Compile TypeScript to build/
pnpm run test         # Run vitest
pnpm run test:update  # Update vitest snapshots
```

## Structure

```text
src/
├── index.ts        # Core entry barrel (package entry `.`)
├── generate/       # Core generator (expand-theme, materials-config, generate)
├── detector/       # Shared usage detector (entry `/detector`)
├── cli/            # CLI surface (entry `/cli`, bin db-ux-theme-tools)
└── plugin/         # unplugin per-bundler entries (/vite, /webpack, /esbuild, ...)
scripts/            # Non-shipped helpers (excluded from the build)
build/              # Compiled output — never commit
```

## Architecture

- **Core generator** reads a Style Dictionary (DTCG) `theme.tokens.json` (colors under the `colors` group, `$type`/`$value` leaves).
    - `load-theme.ts` converts it to the per-color `ColorInput` shape — mapping `neutral` → `grey`, skipping alias colors (reference `$value`s), ignoring non-color groups (`border`/`font`) and `origin.base`.
    - `expand-theme.ts` then expands that into a full `Theme`, and `materials-config.ts` (the in-repo material/role definitions) drives `generate` to emit the material CSS (`--db-bg-*`, `--db-text-*`, `--db-border-*`) as concrete `light-dark(hex, hex)` values (opacities baked in as `rgba()`), optionally narrowed by an optimization context. There is no runtime transparency (`--db-adaptive-transparency` is gone): the disabled state has its own precomputed tokens (see "Content modes").
    - Each material + color is one rule with both sides (container and content) and every selector that carries the same values (`materialTargets` in `materials.ts`): `[m][color]`, `[m] [color]:not([data-material])`, for `filled-1` also `[color]:not([data-material])`, and for the default color also `[m]:not([data-adaptive-color])` and `:is(:root,:host)`. The matrix, the content modes and the high-contrast rules use the same targets. Each selector keeps its own specificity in the list; the order is safe because elements with and without `data-material` and different colors never meet in one rule pair, and the descendant rules of one color keep their material order.
    - Note `ColorInput`/`expandTheme` still take the nested `palette`/`origin`/`on-origin` shape — that is the generator's internal input. Tests and fixtures all load a `theme.tokens.json` through `loadTheme` (the shared fixture is `test/fixtures/vite-app/theme.tokens.json`); there is no baked-in palette fixture.
- **CLI** and **bundler plugin** are thin wrappers over the core. Both share a usage **detector** (`src/detector/`, shared with — not merged into — the legacy `@db-ux/core-vite-plugin`).
- The legacy `@db-ux/core-vite-plugin` and `@db-ux/core-postcss-plugin` stay standalone; this package is additive and the two coloring models coexist.

## Component-aware detection

The detector (`src/detector/detect-usage.ts`) does more than scan literal `data-adaptive-color` / `data-material` values: it also detects **used DB UX components** (JSX tag, `<db-…>` tag, or named import) and unions in the colors/materials each component's template can emit, so a semantic-only usage (`<DBNotification semantic="critical">` → `critical`) is still kept. `exclude` (plugin option + CLI config) subtracts colors/materials last, after detection and `include`; the required baseline is always re-added by `generate`.

The CLI `generate` is component-aware too: when the config sets a `scan` but pins no explicit `colors`/`materials`, `runGenerate` runs the same detector over those globs. That is the **CLI-first flow** for builds that cannot host the bundler plugin (Angular): run `db-ux-theme-tools generate` before `ng build` (via an npm `prebuild` script) and import the emitted CSS from the global stylesheet.

- The components emit the semantic color names (`critical`, `successful`, …), never a base color, so the theme's mapping decides the palette; a kept name keeps its whole color group (all aliases share one rule). The component → `{colors, materials}` map lives in **`src/detector/component-requirements.ts`**. It is **extracted from the component `.lite.tsx` sources, not authored by hand** — run `node scripts/extract-component-requirements.ts` from the package root to re-derive it after a component changes which colors/materials its template hard-codes.
- `test/component-requirements.spec.ts` re-runs that extraction against the live sources and fails if the shipped manifest drifts, so a stale map is caught in CI. When it fails, regenerate and paste the result into the manifest.

## Theme source and per-color mappings

The DB theme (`packages/foundations/scss/theme/theme.tokens.json`) is provided by design; the app fixtures (`test/fixtures/*-app/theme.tokens.json`) are copies of it. The loader ignores everything it does not need (`border` / `font` groups, extra per-color groups such as `bg` / `on.bg`).

- Every color carries `vibrant` / `on.vibrant` anchors (the `vibrant` material surface). There is no `pressed` state anywhere; `:active` uses `-hovered`.
- **Semantic colors are required aliases.** `neutral`, `primary`, `informational`, `successful`, `warning` and `critical` (`requiredSemanticColors`) map onto a concrete color.
    - The mapping comes from the top-level `semanticColors` token group (`"primary": { "$type": "color", "$value": "{colors.red.origin.base}" }`, a regular DTCG alias exported by the Theme Builder). The loader only reads the referenced color name; the semantic copies and every other alias color under `colors` are then ignored. Without the group, the alias colors under `colors` (`"{colors.red.0}"`) are used.
    - An alias is listed in `theme.colors` with its target's palette and recorded in `theme.aliases`. The generator emits no rules of its own for it; the target's rules match both names (`:is([data-adaptive-color="red"], [data-adaptive-color="primary"])`, same specificity). Only `neutral` mapped onto a tinted color is generated separately, because it has no vibrant tint.
    - There is **no `brand` color**: `primary` is the theme's brand color (button/link `variant="brand"` emit `primary`, the indicator is `primary/7`).
- **The vibrant-content mapping lives in code** (`defaultVibrantContent` in `materials-config.ts`, per Figma group: `basic` = transparent, `basic-level-1..3` = filled, `inverted`, `vibrant`). A color may override it with an authored `vibrant-content` group. The neutral colors (`grey`, `neutral` and every alias onto them, `neutralColors`) have **no** vibrant tint: their vibrant-content colors are their regular colors.

## Content modes

The matrix only emits `--db-text-default`, `--db-bg-default|hovered`, `--db-border-default|decorative` and the disabled tokens. There are no `-pressed` and no `-vibrant` role tokens, and no `--db-emphasis-transparency`. The decorative border uses `OpacityRef.Decorative` (16%, the new design value).

- **`--db-text-hovered`, `--db-visual-default|hovered` and `--db-border-hovered` are not part of the matrix** (they equal the text / border in every material and color):
    - One zero-specificity rule on `:root`, `:host`, every material element, every `[data-vibrant-content]` and every `[data-emphasis]` declares `--db-text-hovered: var(--db-text-vibrant-hovered, var(--db-text-default))`, `--db-visual-*: var(--db-visual-vibrant-*, var(--db-text-*))` and `--db-border-hovered: var(--db-border-vibrant-hovered, var(--db-border-default))` (also `alt-state`). It has to sit on every element that redefines the text, because a `var()` resolves where it is declared.
    - `renderProps` skips roles without a CSS property, so the resolved `borderHovered` only reaches the CSS through vibrant content.
    - `--db-text-hovered` is the text on a hovered background; it only differs from the default with vibrant content. `[data-vibrant-content="false"]` resets the vibrant colors to `initial`.
- **`[data-vibrant-content="true"]` overwrites `--db-text-default` and `--db-border-default` directly** with the tinted colors and sets `--db-text-vibrant-hovered` / `--db-visual-vibrant-default|hovered` / `--db-border-vibrant-hovered`. For every material rule (`S`) of the matrix the `material` layer emits one rule with three selectors: `S[vibrant]` (the material element carries it), `[vibrant] S:not([data-vibrant-content="false"])` (a material element inside a vibrant area; its own literal values would win otherwise) and `S [vibrant]:not(<material element>)` (a plain element inside the material). In the components, the attribute comes from the `vibrantContent` prop.
- **`[data-emphasis="low"]` uses precomputed colors**: each material defines an `emphasisLow` leaf at 75% (`OpacityRef.EmphasisLow`; filled / transparent: palette 0 / 14, inverted: 14 / 0, vibrant / origin: their on-color), baked into `rgba()`. The same three-selector rules (opt-out: `data-emphasis="high"`) set `--db-text-default`; one shared rule (`[data-emphasis="low"]` and the material elements inside it) resets the vibrant colors to `initial`, so hovered text and visual follow. The reset is needed because the vibrant colors inherit from a vibrant ancestor. They sit in the last layer, `material-emphasis`, so low emphasis wins over vibrant content regardless of specificity.
- **`[data-emphasis="high"]`** sets `--db-font-weight: bold` and `font-weight` (children inherit).
- **The alt-state token set has the same modes** with its own attributes: `data-alt-state-vibrant-content="true"` and `data-alt-state-emphasis="low"` (opt-outs `"false"` / `"high"`). `data-alt-state-emphasis="high"` only sets `--db-alt-state-font-weight`; the components apply the bold weight to the checked / active state themselves (never on hover) (`alt-state-emphasis` mixin), because a variable on the root would reset their own font weight.
- **No alt-state material fallback**: the alt-state tokens are resolved only against `data-alt-state-material`, never against the own `data-material` (an alt-state color alone uses `filled-1`). A component that wants to keep its material on hover renders its own material as `data-alt-state-material`; hand-written markup sets both attributes. See `packages/components/docs/adaptive-coloring-alt-state.md`.
- **Vibrant content and low emphasis never apply in high contrast**: every selector carries `:where(:not([data-contrast="more"] *))` and the rules sit in `@media not (prefers-contrast: more)` — both only for the high-contrast branches that are emitted.
- **`[data-disabled="true"]` is the disabled mode** with the highest priority (last layer, `material-disabled`, also in high contrast):
    - Every matrix and high-contrast rule also declares the disabled tokens of both token sets, derived from its own resolved colors with `DISABLED_OPACITY` (`materials-config.ts`): `--db-[alt-state-]text-disabled` and `bg-disabled` at 32%, baked in as `rgba()` (`renderDisabled` in `materials.ts`, called by `renderSides`). There are no visual / border disabled tokens: the icons use the disabled text, the border the 16% decorative border. The vibrant and low-emphasis modes declare none.
    - One shared rule (`generateDisabledCss`) points `--db-[alt-state-]{text,visual}-{default,hovered}` to `text-disabled`, `bg-*` to `bg-disabled` and `border-*` to `border-decorative` on the disabled element and on every element inside it that redefines the text (material, color, vibrant-content and emphasis attributes of both sets), so slotted content follows without own selectors. `data-disabled="false"` opts a part out (the tooltip renders it). It is the same rule for every material and color, because the `var()` resolves on each element.
    - The components render `data-disabled="true"` on their root while `disabled` is set (only then: `"false"` is the opt-out) and keep the native `disabled` / `aria-disabled` for the behavior. Their `%disabled` placeholder applies the same remap for an element that is only disabled natively.

Behavior is covered by `test/content-modes.test.ts`.

## Cascade layer

`generate` wraps its whole output in one named CSS cascade layer via the `layer` option (`GenerateOptions.layer`, plugin option, and CLI config), defaulting to `DEFAULT_LAYER` = `"db-ux-adaptive"`; `false` emits the raw, un-layered matrix. The generator wraps only its own output — the cross-bundle order (`@layer db-ux, db-theme, db-ux-adaptive;`) is the consumer's to declare. The byte-identical snapshot gate (`generate-default.test.ts`) passes `layer: false` so it keeps comparing the raw matrix; layer behavior is covered by `generate-layer.test.ts`.

## Conventions

- Tag every published export `@public` for Knip (see root `AGENTS.md`).
- Never flatten the runtime-dynamic token prefixes (`--db-adaptive-`, `--db-pride-`) — they must stay `var()` references.
- The editor auto-formatter occasionally drops an `import` line between edits — re-read the import block after editing a `.ts` file and confirm every used symbol is imported.
- Do not commit `build/`.
