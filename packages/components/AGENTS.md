# @db-ux/core-components

Contains all component styles and the Mitosis source definitions that generate framework-specific outputs (Angular, React, Vue, Web Components).

## Key Facts

- **ESM only** (`"type": "module"`)
- Components are authored in Mitosis (`.lite.tsx`) and compiled to framework outputs
- Styles are authored in SCSS and compiled via Sass + PostCSS
- Framework outputs land in `output/react/`, `output/vue/`, `output/angular/`, `output/stencil/`

## Scripts

```bash
pnpm run build                  # Full build: Mitosis + assets + SCSS + PostCSS
pnpm run test                   # Run vitest
pnpm run generate:component     # Scaffold a new component (hygen)
pnpm run generate:docs          # Regenerate component docs
pnpm run generate:showcase      # Generate showcase files via Mitosis
pnpm run generate:stories       # Generate Storybook stories via Mitosis
pnpm run dev:react              # Watch + recompile React output
pnpm run dev:vue                # Watch + recompile Vue output
pnpm run dev:angular            # Watch + recompile Angular output
```

## Structure

```text
src/
└── components/
    └── [component-name]/
        ├── [component].lite.tsx    # Mitosis source (framework-agnostic)
        ├── [component].scss        # Component styles
        ├── model.ts                # Prop definitions (TypeScript interfaces)
        ├── docs/                   # Component documentation
        ├── examples/               # Example use cases (see below)
        └── figma/                  # Figma Code Connect definitions (see below)
configs/
├── mitosis.config.cjs              # Base Mitosis config
├── mitosis.showcase.config.cjs     # Config for showcase generation
├── mitosis.storybook.config.cjs    # Config for Storybook generation
├── mitosis.figma.config.cjs        # Config for Figma Code Connect generation
├── mitosis.agent.config.cjs        # Config for agent documentation generation
├── plugins/
│   ├── esm-extensions.cjs          # Appends explicit .js/index.js extensions to relative imports (ESM)
│   ├── react/                      # React-specific Mitosis plugins
│   ├── storybook/                  # Storybook generation plugin
│   ├── figma/                      # Figma Code Connect generation plugin
│   ├── angular/                    # Angular-specific Mitosis plugins
│   ├── vue/                        # Vue-specific Mitosis plugins
│   ├── stencil/                    # Stencil-specific Mitosis plugins
│   └── agent/                      # Agent documentation plugin
scripts/
├── exec/                           # Per-framework post-Mitosis exec scripts
├── css-properties.ts               # PostCSS plugin: documented CSS custom properties -> JSON
├── write-css-properties.ts         # Build step that runs it over build/components
└── post-build/                     # ⚠️ DEPRECATED — see note below
```

## CSS custom properties (styling API)

CSS custom properties that consumers may set are registered with `@property` and documented in a `/** */` comment right above it (description, optional `@default <value>`). Shared ones live in a `*.properties.scss` partial, e.g. `src/styles/internal/_form-components.properties.scss`. Each component that supports them loads it with `@forward "../../styles/internal/form-components.properties";` (`@forward` emits the CSS like `@use`, but creates no namespace that would clash with `form-components`).

- Use `syntax: "*"` and `inherits: true`, so registering changes nothing at runtime.
- **Never set `initial-value`.** The flatten plugin of `@db-ux/core-postcss-plugin` (used by consumers and the showcases) resolves every `var()` of a registered property to its initial value and removes the `@property` rule. Values set later, from JavaScript (`--db-loading-indicator-percentage`) or a `style` attribute, then no longer apply. Without an initial value the property stays unset, the `var(--property, fallback)` fallbacks keep working, and registering changes nothing at runtime.
- Document the default with `@default` (also fixed ones like `auto`).
- Start every properties file with `/* @css-properties <name> */` (the file name without `_` and `.properties.scss`) and keep only `@property` rules in it. A component documents only the properties files its own `<name>.scss` loads with `@forward`, because its CSS also contains the styles of nested components (DBShell includes DBDrawer). Component-specific properties go into `src/components/<name>/_<name>.properties.scss`, e.g. `--db-form-component-min-block-size` in `_textarea.properties.scss`.
- `scripts/css-properties.ts` is a PostCSS plugin; the build step `build-style:03_css-properties` (`scripts/write-css-properties.ts`) runs it over the compiled CSS of every component and writes `build/components/<name>/<name>.css-properties.json` for every component with documented properties. Not in `postcss.config.cjs`: `build-style:02_postcss` only reaches `build/styles/`, because the shell expands `build/**/*.css` like `build/*/*.css`. The Storybook overview pages show the JSON as "CSS custom properties".

## Heading component family

`src/components/heading/` contains six native Mitosis components,
`heading-h1.lite.tsx` through `heading-h6.lite.tsx`, plus
`custom-heading.lite.tsx`. They form one documented component family with
shared models, styles, examples, tests, and showcase. The six native components
have fixed matching heading roots. All Heading components must remain free of
runtime tag switching and named heading slots.

### One folder, seven registry entries

Every other component owns its folder, which is why `scripts/post-build/` can
resolve them as `components/${name}/${name}.ext`. The Heading family shares a
single folder, so that lookup misses it. An optional field on the registry
entry bridges the gap and is set for all seven Heading components in
`scripts/post-build/components.ts`:

- **`folder`** — the shared `heading` directory.

With that, Heading uses the same pipeline as every other component: the React
`forwardRef` and root props, and the Angular and Stencil barrel rewrite. Do not
reintroduce Heading-specific plugins for any of that. Interaction behavior for
the family is covered by a single `showcases/e2e/heading/heading-interaction.spec.ts`
plus `examples/interaction.example.lite.tsx`, wired into `heading.showcase.lite.tsx`
like any other example — there is no per-target spec-copy step anymore.

The one genuine difference is the Vue class alias, declared as an overwrite on
each entry:

```ts
overwrites: {
	vue: [{ from: "props.class", to: "props.className ?? props.class" }];
}
```

It runs after the built-in `className` to `props.class` rewrite and is required
because the shared spec runs against both the React and the Vue output and
asserts the React `className` API. Removing it fails six
`forwards native attributes` tests plus `composes class` on Vue.

### Component names with a digit

`DBHeadingH1` is the first component whose name ends in a digit, which two
generators had to learn:

- `configs/plugins/attribute-passing/index.cjs` derives the custom-element tag
  from the component name. Without the digit boundary in its `dashCase` it
  produces `db-heading-h1` while the element is `db-heading-h-1`, so the
  MutationObserver never finds the host and attribute passing silently stops
  working for the six native Heading components.
- `configs/plugins/figma/index.cjs` injects the generated prop fragments after the
  opening tag. Without digits in its tag regexes it matches `<DBHeadingH` and
  inserts them in the wrong place, which breaks all three Code Connect snapshots.

### `DBCustomHeading` is a styling wrapper, not a heading

`DBCustomHeading` follows the same contract as every other `DBCustom*` component
in this package: it mirrors the styling API of its regular counterpart and lets
the consumer bring the semantics. Compare `DBCustomButton`, which mirrors
`DBButton`'s styling props (`variant`, `size`, `icon*`, `width`, `noText`, `wrap`)
and drops only the ones belonging to the native `<button>` (`type`, `disabled`,
`form`, `name`, `value`, `command*`, click events, `text`).

Applied to Heading: `visualSize` and `fontWeight` are styling and therefore live
on the wrapper; `id` and everything else native lives on the heading the consumer
writes. There is no `alignment` or `paragraphSpacing` property: block spacing is
controlled by the foundations' `data-text-spacing` opt-in, and alignment is set
with `text-align` on the heading itself.

```html
<div class="db-custom-heading" data-visual-size="h3">
	<h2>Installation</h2>
	<button type="button">More options</button>
</div>
```

It must **not** set `role="heading"` or `aria-level`. An earlier iteration did,
which forced interactive sibling content into the heading's accessible name
(`"Installation More options"`) and required per-target generator transforms
to keep the derived semantics from being overridden. Keeping the heading native
removes both problems.

#### The default content is the heading, the slots are its siblings

`startSlot` and `endSlot` (the shared `StartSlotProps` and `EndSlotProps`, as used
by `DBDrawerHeader` and `DBTabItem`) render before and after the default content.
That split is what keeps the accessible name clean: the same content nested
_inside_ the heading would be part of its name and would hide an interactive
control behind it.

The slots are deliberately **not** wrapped in an element. The wrapper is already a
flex row with `gap`, so projected content becomes a flex item directly and an
unused slot contributes no box and therefore no gap. A wrapper element would also
behave inconsistently against the `display: contents` custom-element hosts in the
Angular and Stencil output.

The CSS-only variant has no slot concept — there, plain DOM order is the
equivalent, which is why `heading.scss` needs nothing for the slots.

`custom-heading-single-heading` in `@db-ux/core-eslint-plugin` counts the slot
content too, because it renders inside the wrapper. In React that content is a
JSX attribute rather than a child, so the rule inspects the `startSlot` and
`endSlot` attribute values in addition to the child walk; Vue and Angular project
slot content as a real child and are covered by the walk alone.

The styling API is `visualSize` (`data-visual-size`, values `h1`-`h6` or
`p-small`/`p-medium`/`p-large`) and `fontWeight` (`data-font-weight`, `black` or
`light`). There is no `alignment` or `paragraphSpacing` property: block spacing
is controlled by the foundations' `data-text-spacing` opt-in, and alignment is
set with `text-align` on the heading itself.

Two implementation details in `heading.scss` that should not be traded away:

- **The nested-heading selectors exclude `.db-heading`.** A nested Heading
  component keeps its own typography instead of fighting the wrapper's attributes,
  so the two models never produce an ambiguous result. They are descendant (not
  child) selectors so they still reach a heading behind a `display: contents`
  custom-element host.
- **The typography always lands on the heading element, never on the
  `.db-custom-heading` wrapper.** The `styled-heading()` selector helper targets
  `.db-heading[data-visual-size="…"]` directly and, for the custom variant, the
  nested heading inside the wrapper (`.db-custom-heading[data-visual-size="…"]
:where(h1, h2, h3, h4, h5, h6):not(.db-heading)`) — the wrapper itself gets no
  `%db-overwrite-*` placeholder. That is deliberate: `%db-overwrite-headline-size-*`
  / `%db-overwrite-font-size-*` also set icon custom properties, so applying them to
  the wrapper would leak those properties into sibling slot components. Keeping them
  on the nested heading also satisfies the user-agent styles for `h1`-`h6`, which
  block font inheritance from the wrapper. Without an explicit `data-visual-size`,
  the level default is picked via `.db-custom-heading:not([data-visual-size])
:has(:where(h1))` etc. — again landing the placeholder on the nested heading, not
  the wrapper.

The `.db-custom-heading, .db-heading` rule sets an explicit `text-align: start` on
both the wrapper and `.db-heading`, so a consumer aligns a heading with
`text-align` on the element itself rather than from an ancestor.

The level-to-size mapping comes from `fonts.$headlines` in
`@db-ux/core-foundations`, shared with the foundations'
`defaults/default-required.scss` so the two cannot drift apart. The bare-`h1`-`h6`
headline typography loop lives in `default-required.scss` (the **required**
defaults), not in the optional `default-fonts.scss`: the DB headline typography is
mandatory, so native headings get it from the required stylesheet regardless of
whether `default-fonts` is imported. `heading.scss` additionally runs that same
loop for `.db-heading:not([data-visual-size])` (and the `:has()` custom-heading
variant), so a default-size component heading keeps its level size and stays
`data-density`-responsive even when only the component styles are loaded (test
harness, or consumers importing just `@db-ux/core-components`).

### `useMetadata({ figma })` props must not be a chained identifier alias

The `useMetadata` hook is parsed with JSON5, and the resolver does not follow a
chained identifier reference. `const customHeadingProps = headingProps;` makes
the whole `figma` metadata unresolvable, which **silently** skips the prop
injection and leaves literal `props.visualSize` in the generated Code Connect
snippet instead of the selected Figma value. Use a spread (`{ ...headingProps }`)
to reuse a map, and member access (`headingProps.visualSize`) fails outright with
`JSON5: invalid character`. After changing a `*.figma.ts` map, always check the
regenerated snapshot for `props.` occurrences.

### Props types must intersect the shared base directly

Per-component props must be declared as
`DBHeadingBaseDefaultProps & GlobalProps & TextProps`, not via a bare alias
hop such as `DBHeadingH1DefaultProps = DBHeadingBaseDefaultProps`. The
custom-elements analyzer stops resolving at the second alias hop, which publishes
every inherited prop as `DBHeadingH1Props["visualSize"]` with no description
instead of the real union and JSDoc.

## Examples (`src/components/**/examples/`)

Examples are the **single source of truth** for component usage. They are used to generate:

- **Showcase content** (via `mitosis.showcase.config.cjs`)
- **Storybook stories** (via `mitosis.storybook.config.cjs` + `configs/plugins/storybook/`)
- **Agent documentation** (via `mitosis.agent.config.cjs`)

When adding or modifying examples:

- Place example files inside `src/components/[name]/examples/`
- Use `data-sb-*` attributes to control Storybook story generation (e.g. controls, args, decorators)
- **For one-off, showcase-only layout, use an inline `style` object instead of a bespoke CSS class.** The example's markup is emitted verbatim into Storybook's "Show code" view, so a layout class defined only in the showcase stylesheet (e.g. `badge-inline-container`) leaves consumers copying a class they cannot resolve ([#7023](https://github.com/db-ux-design-system/core-web/issues/7023)). An inline `style` is self-explanatory in the snippet and renders identically in the showcase. Prefer design-token custom properties in the value (e.g. `gap: 'var(--db-spacing-fixed-sm)'`) so the demo stays on-brand:

    ```tsx
    <div
    	style={{
    		display: "flex",
    		alignItems: "center",
    		gap: "var(--db-spacing-fixed-sm)"
    	}}
    >
    	{/* ... */}
    </div>
    ```

    This applies to **bespoke, single-use** showcase layout only. Three things are **not** covered by this rule and stay as classes:

    - **Real design-system classes** that are public API — e.g. `db-stack` (the CSS-only form of `DBStack`, with `data-gap`/`data-direction`). These are exactly what a consumer _should_ copy, so keep them.
    - **Elements already hidden from the snippet** via `data-sb-ignore` (e.g. `<i class="line-break" data-sb-ignore="true" />`) — they never reach the code view, so their class is harmless.
    - **Shared showcase helpers reused across many examples** (e.g. `fit-content-container`). Converting these to repeated inline styles in every example only trades one problem for dozens of copies that drift; leave them in the shared stylesheet.

    Write the object literal directly on the element, not as an imported variable (`style={myStyle}`): the web-component story serializer only converts object literals and would emit `style="myStyle"`. A custom property (`'--db-table-grid-template-columns': '…'`) needs a trailing `as any`, because React's `CSSProperties` rejects unknown keys; the serializer strips the cast.

    Inline `style` also only reaches the element it sits on — it cannot express descendant or pseudo-element rules. When a one-off demo needs those, prefer dropping the fine-tuning over reintroducing a mystery class; keep it in the shared stylesheet only if the layout genuinely depends on it.

- Examples must be valid Mitosis components — they go through the same compilation pipeline
- **Whenever you add a `<LinkWrapperShowcase>` block (or any example component) to a `*.showcase.lite.tsx`, add the matching `import` at the top of that file in the same edit.** Do the import first, then the JSX, and re-read the file's import block before finishing. A JSX usage without its import (or an import without usage) breaks the Mitosis compile.
- **Every new example file MUST be wired into `showcase/<name>.showcase.lite.tsx` by hand**, in the same commit that adds the example: import the example's default export at the top (keep the existing alphabetical-by-import-path ordering), then add a `<LinkWrapperShowcase exampleName="...">` block for it **below all existing blocks**, right before the closing `</ContainerWrapperShowcase>`. Skipping this makes the example dead code that never renders in Patternhub, Storybook, or the e2e suite, and — if the import is skipped but the JSX usage is still added (or vice versa) — breaks the Mitosis compile entirely.

## Component tests (`showcases/e2e/**/*-interaction.spec.ts`)

Component behavior is tested cross-framework, against the running showcase apps, not by mounting an isolated component instance. See the root [`AGENTS.md`](../../AGENTS.md) for the full picture of the showcase e2e suite (aria-snapshot, visual-snapshot, axe-core, a11y-checker); this section covers the interaction layer only, which is authored inside this package.

**Two files, one per component with interactive behavior:**

- `src/components/<name>/examples/interaction.example.lite.tsx` — the fixture. Reflects the behavior under test into observable DOM (state + conditional render, or a readout element with a `data-testid`) — the e2e test only sees rendered DOM, never a JS callback variable. Wire it into `<name>.showcase.lite.tsx` like any other example, via `LinkWrapperShowcase exampleName="Interaction"`.
- `showcases/e2e/<name>/<name>-interaction.spec.ts` — the spec, using `runInteractionTest` from `showcases/e2e/default.ts`. It drives the real showcase page (React by default in CI; Vue/Angular/Stencil run the same spec against their own showcase) and asserts on the DOM the fixture exposes.

Not every component needs one: a sub-component with no interaction of its own (e.g. `accordion-item`) can rely on its parent's interaction spec, and a purely presentational component with no gestures needs no interaction spec at all — its accessibility and visual coverage already comes from the per-showcase aria-snapshot/visual-snapshot/axe-core suites once the showcase example exists.

**When fixing a bug:** check whether an existing interaction spec already exercises the broken path before adding a new one. If it does, extend that spec's assertions (and the fixture, if it does not yet expose what the fix needs to verify). Only add a new `interaction.example.lite.tsx` / spec pair when no existing coverage touches the behavior.

**When creating a new component:** add a minimal interaction spec covering its basic interactive features (the primary gesture(s) a consumer would exercise — click, toggle, open/close, value change) even if the initial implementation is small. Purely structural/presentational new components (no interaction) do not need one, per the rule above.

**`selectOption` cannot test what happens between `input` and `change`.** It dispatches both events in the same task, and React flushes the re-render triggered by the first handler only after the task — so a controlled `select` looks fine even when the internal state change during `input` discards the selection. That is how [#7554](https://github.com/db-ux-design-system/core-web/issues/7554) survived the suite. Drive the sequence explicitly and let the pending render land, then read the DOM inside the same `evaluate` — the assertion must happen while the DOM state is still the interesting one:

```ts
const valueAfterInput = await select.evaluate(
	async (element: HTMLSelectElement) => {
		element.value = "test2";
		element.dispatchEvent(new Event("input", { bubbles: true }));
		await Promise.resolve();
		return element.value;
	}
);
```

Use a microtask, not `requestAnimationFrame` or a timer: one microtask is enough for the re-render to commit, while anything longer also lets deferred work (`delay(fn, 0)`) run and makes the test race with it.

The same caveat applies in reverse: a direct `element.value = …` assignment on a **text** input or textarea does not reach React, because React's change plugin consults its value tracker for those elements and sees no change. Use `fill()` or `pressSequentially()` there — they go through the native setter. Only `select` and `input[type=file]` route `onChange` to the native `change` event and therefore ignore the tracker.

**Always verify a regression test fails without the fix, repeatedly.** Regenerate the output with the fix reverted and run the test a few times (`--repeat-each=5`) on both states. A test that only sometimes fails without the fix is a flaky test, not a regression test.

## Figma Code Connect (`src/components/**/figma/`)

Each component can have a `figma/` folder with Figma Code Connect definitions. These are generated into `figma-code-connect/` via `mitosis.figma.config.cjs` and the `configs/plugins/figma/` plugin.

- Edit only the source files in `src/components/[name]/figma/`
- Never edit files in `figma-code-connect/` directly — they are generated
- **One code component per `*.figma.lite.tsx` file.** The plugin injects every prop fragment into the first opening tag, so a template that renders several components (e.g. via `Show`) would emit all branches verbatim and hand designers a snippet they have to edit by hand. When one Figma component set maps to a different code component per variant, add one file per variant group with its own `useMetadata({ figma: … })` and its own `FigmaCodeConnect` export — see `heading/figma/` (seven sets) and `tag/figma/` (three).
- Enum props may map to numbers (`{ '1': 1 }`). Numeric and boolean maps are emitted as bound values (`prop={1}` / `[prop]="1"` / `:prop="1"`), string maps as attributes.

## ESM Import Extensions (`configs/plugins/esm-extensions.cjs`)

The published outputs are ESM (`"type": "module"`), which requires relative imports to carry explicit file extensions. The `esm-extensions` Mitosis plugin runs in `build.post` for the React, Vue and Stencil targets and appends the correct extension to every relative import/export specifier in the generated source:

- File import → `./model` becomes `./model.js`
- Directory import (barrel) → `./components/accordion` becomes `./components/accordion/index.js`
- Specifiers that already carry an extension (`.js`, `.vue`, `.css`, …) are left untouched
- Showcase/example/`arg.types` files are skipped (they are consumed as raw TypeScript and never compiled to `.js`)

This replaced the earlier `tsc-esm-fix` / Vite / post-tsc workaround. The React output's `tsconfig.json` uses `module`/`moduleResolution: "node16"` so any missing extension fails at compile time rather than at runtime.

Consumers of the **raw** `output/react/src` (next-showcase via webpack) need `resolve.extensionAlias` mapping `.js → .ts/.tsx/.js`; Vite-based consumers (react-showcase) resolve this natively. Unit tests live in `configs/plugins/esm-extensions.spec.ts`.

## React Invoker Commands Types (`configs/plugins/react/invoker-commands.cjs`)

React's type definitions do not yet ship the [Invoker Commands API](https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API) `command` and `commandfor` HTML attributes, so consumers of `@db-ux/react-core-components` would get a type error when passing them to `DBButton`. The `react-invoker-commands` Mitosis plugin runs in `build.post` for the React target only and appends a type-only `declare module "react"` augmentation to the generated `index.ts` entrypoint:

- The augmentation is type-only, so it adds no runtime code to the published bundle
- The append is idempotent (guarded by a marker comment) so incremental builds do not duplicate it
- This is a temporary workaround — remove the plugin once React's type definitions support these attributes natively

Unit tests live in `configs/plugins/react/invoker-commands.spec.ts`.

## Angular/Stencil attribute removal (`configs/plugins/attribute-passing/index.cjs`)

`enableAttributePassing` moves `data-*`, `aria-*`, `role`, `title` and `style`
from the custom-element host onto the inner `_ref` element. Because the host no
longer has them, a later `removeAttribute` from a framework binding (Angular
`[attr.aria-label]="null"`, the Stencil virtual DOM) queues no MutationRecord. The
observer can't see that removal (#6999).

`patchHostAttributeRemoval` therefore overrides `removeAttribute` and
`toggleAttribute(name, false)` **on the host instance** and mirrors the removal
to the inner element:

- Plugin code that moves attributes off the host must call
  `HTMLElement.prototype.removeAttribute.call(parent, …)`, never
  `parent.removeAttribute(…)`. The patch would otherwise delete the value that
  was just forwarded.
- Use `HTMLElement`, not `Element`, in generated code. Stencil imports its
  `@Element` decorator as `Element` and shadows the global, which fails the
  Rollup build.
- Keep the allowlist in `isForwarded` in sync with the `code.post` replacements
  of `enableAttributePassing`.
- The patch is flagged (`dbAttributePassing`), applied once per instance and
  removed again in `restoreHostAttributeRemoval` on unmount.

Unit tests live in `configs/plugins/attribute-passing/index.spec.ts`, the runtime
behavior is covered in `showcases/e2e/button/button-interaction.spec.ts`.

## Consumer `id` is not forwarded: `propOverrides.id` ([#7729](https://github.com/db-ux-design-system/core-web/issues/7729))

`enableAttributePassing` never moves `id`. On Angular and Web Components a consumer
`id` set on the custom-element host therefore also renders on the inner element
(`<db-heading-h-2 id="x"><h2 id="x">`): a duplicate id, and `getElementById` and
fragment links resolve to the `display: contents` host, which has no box to scroll to.
React and Vue have no custom-element host and are unaffected: `id` is a component prop, rendered once on the element the component binds it to.

The supported workaround is `propOverrides.id` (`PropOverridesType` in
`src/shared/model.ts`, introduced in [#6122](https://github.com/db-ux-design-system/core-web/pull/6122)). It sets the id on the inner element only, so the host stays free of it.

- **Every `.lite.tsx` binds `id={props.id ?? props.propOverrides?.id}`** on the element carrying the id, and uses `props.id ?? props.propOverrides?.id ?? state._id` where a fallback id is generated. Binding `id={state._id}` is equally fine when `resetId` derives `state._id` from `props.id ?? props.propOverrides?.id ?? <fallback>` (checkbox, input, select, textarea, radio, switch, custom-select, tooltip, loading-indicator, control-panel-desktop), so do not rewrite it. A bare `id={props.id}` leaves that component without the workaround.
- **Everything that derives from the id should read both** (`aria-labelledby`, `aria-describedby`, `htmlFor`, `resetId`, and the `onUpdate` dependencies `[props.id, props.propOverrides?.id]`), not only `props.id`. Known gaps: `navigation-item` (deprecated) derives `sub-nav-${props.id ?? uuid()}` and ignores `propOverrides.id`, and `loading-indicator` re-runs `resetIds()` only on `[props.id]`, so a runtime change of `propOverrides.id` is not picked up.
- **Examples and docs for Angular and Web Components** that point at a component id (permalinks, skip links, `aria-labelledby`) must use `propOverrides={{ id }}` in the shared example. It is one `.lite.tsx` compiled to all outputs, so it cannot differ per framework. Otherwise the reference hits the host.
- `propOverrides` is a global prop, so it shows up in every properties table. Describe the duplicate-id reason where `id` is explained in docs.
- Do not "fix" this by moving the id in `enableAttributePassing` without a full `build-outputs` run and snapshot regeneration: ARIA snapshots contain ids, and the issue proposes it only as a future direction.

## Stencil `onInit` -> `componentWillLoad` (`configs/plugins/stencil/index.cjs`)

The Mitosis Stencil generator maps `onMount` to `componentDidLoad`, `onUnMount`
to `disconnectedCallback` and `onUpdate` to `@Watch`/`componentDidUpdate`, but it
never reads `json.hooks.onInit` — so any logic a component places in `onInit` is
parsed into the Mitosis JSON and then **silently dropped** from the Stencil
output (no warning, no build error). Every other target honors the hook (Angular
emits it into `ngOnInit`).

The Stencil plugin closes this gap in its `code.pre` phase: it reads
`json.hooks.onInit.code` and injects a `componentWillLoad()` method — Stencil's
run-once-before-first-render lifecycle, the semantic equivalent of `onInit` —
directly before the generated `componentDidLoad() {` block. `code.pre` runs
before the generator formats the class with prettier, so the injected method is
formatted with the rest of the output; anchoring before `componentDidLoad() {`
keeps the plugin's own `code.post` surgery (which also keys off that string)
matching unchanged.

Components relying on this: `DBPage`, `DBControlPanelDesktop`, `DBShell`,
`DBShellSubNavigation`. Unit tests live in `configs/plugins/stencil/index.spec.ts`.

## Stencil conditional slot assignment (`addDrawerHeaderSlot`)

When a component passes **conditional** content to another component's named
slot prop (e.g. `DBControlPanelMobile` passing the drawer header to `DBDrawer`'s
`header` prop via a paired `<Show when={props.drawerHeaderText}>` / `<Show
when={!props.drawerHeaderText}>`), Mitosis wraps the branches in a fragment. For
Vue and Angular that fragment becomes a slot-assigning container (`<template
v-slot:header>` / `<ng-container header>`), so every branch lands in the target
slot. Web components have no such wrapper: Stencil emits each branch with **no
`slot` attribute**, so both get projected into the host's default slot
(`.db-drawer-content`) instead of the header, silently breaking existing usage.

Two constraints shape the fix:

- **The consumer slot is named `header`, not `drawerHeader`.** The Stencil
  runtime cannot forward slotted content to a differently named slot
  (`<slot name="a" slot="b">`). The slot forwards into `DBDrawer`'s `header`
  slot, so the public slot (shared `DrawerHeaderSlotProps.header`) carries the
  same name and the generated forward is the supported `<slot name="header"
slot="header">`.
- **The transform is gated to `DBControlPanelMobile` by component name.** It must
  NOT run on `DBDrawer`, whose own `<slot name="header">` declaration would
  otherwise become an invalid self-forwarding `<slot name="header"
slot="header">`. `DBHeader` is intentionally skipped too: its entire
  `<db-drawer>` is stripped from the Stencil output (the mobile drawer is handled
  by `db-shell`), so its drawer header never ships as a web component.

The Stencil plugin's `code.post` phase re-adds `slot="header"` to the two
drawer-header branches (the internal `<db-drawer-header>` and the forwarding
`<slot name="header">`) via `addDrawerHeaderSlot(code, json)`. Both replacements
are guarded against an already-present `slot=`, so they are idempotent. Unit
tests live in `configs/plugins/stencil/index.spec.ts`.

**This kind of Stencil-only output surgery belongs in this plugin, not in the
deprecated `scripts/post-build/`.** `post-build` (and its `components.ts`
`overwrites`) is legacy; prefer a Mitosis plugin `code`/`json` phase for any new
per-target transform so it runs as part of generation and is unit-testable.

## Storybook Generation

Stories are generated from the `examples/` folder via the `configs/plugins/storybook/` plugin. The plugin reads `data-sb-*` attributes from example components to configure story metadata, controls, and args.

- `configs/plugins/storybook/get-meta-object.cjs` — builds the story `meta` export
- `configs/plugins/storybook/get-stories.cjs` — builds individual story exports
- `configs/plugins/storybook/storybook-plugin.cjs` — main Mitosis plugin entry

### Sidebar category vs. reference component

The sidebar category (`title: 'Components/<category>/<storybookTitle>'`) and the reference component are separate values — do not couple them.

- **Category** defaults to the component folder name (`heading` -> `DBHeading`) and is overridable per example via `storybookCategory`. The default keeps level, size or variant components of one family in a single category (`DBHeadingH1`–`DBHeadingH6` all appear under `Components/DBHeading`). Override it when a folder also ships a component that is not a variant of that family — `heading/examples/slots.example.lite.tsx` sets `storybookCategory: 'DBCustomHeading'`.
- **Reference component** is `storybookComponentName`, defaulting to the same folder-derived name. It drives `component:`, the `@components` import and the `Props` type, so it must be an actual export. `heading` has no `DBHeading` export, which is why every heading example names one explicitly.

`storybookComponentNames` picks the component per story inside one example file — see `docs/creating-examples.md`.

## Model Convention: Always keep `DefaultProps` and `DefaultState`

Every component's `model.ts` **must** export a `DB[ComponentName]DefaultProps` and `DB[ComponentName]DefaultState` type, even if they are empty (`{}`). This ensures consistency across all components and makes it straightforward to add default values later without restructuring the type hierarchy.

```ts
// Always present, even when empty:
export type DBDrawerFooterDefaultProps = {};
export type DBDrawerFooterProps = DBDrawerFooterDefaultProps & GlobalProps;

export type DBDrawerFooterDefaultState = {};
export type DBDrawerFooterState = DBDrawerFooterDefaultState & GlobalState;
```

During code review, **do not flag empty `DefaultProps`/`DefaultState` types as dead code** — they are intentional for alignment with the component architecture.

## Convention: Generate all element ids in one place

When a component renders multiple elements that need related ids (e.g. a root id, a label id, a progress/message id), **derive them all in a single `resetIds` state method** rather than building ids inline with template strings in the JSX. Store each id in its own `_*Id` state field and reference the state field in the template.

```ts
resetIds: () => {
	const mId = props.id || "loading-indicator-" + uuid();
	state._id = mId;
	state._labelId = mId + DEFAULT_LABEL_ID_SUFFIX;
	state._progressId = mId + DEFAULT_PROGRESS_ID_SUFFIX;
};
```

- Base every id on the same root id and append the shared suffix constants from `src/shared/constants.ts` (`DEFAULT_LABEL_ID_SUFFIX`, `DEFAULT_PROGRESS_ID_SUFFIX`, etc.).
- Call `resetIds()` from `onMount`, and again from an `onUpdate` keyed on `props.id` so consumer-provided ids stay in sync.
- Keep the consumer-provided `id` on the element carrying the `_ref` (the root), matching every other component.

This keeps id logic in one place, avoids drift between the `id` and its `htmlFor`/`aria-*` references, and sidesteps a Mitosis pitfall where inline template-string ids in JSX attributes can generate invalid output. See `input.lite.tsx` and `loading-indicator.lite.tsx` for the pattern.

## Adding or Modifying Components

1. Use `pnpm run generate:component` to scaffold — never create component folders manually
2. **Check `src/shared/model.ts` first** before adding any new prop — it may already exist as a shared type (see Shared Props section below)
3. **Check other `**/model.ts`files** — if a similar prop exists in another component, consider moving it to`src/shared/model.ts` before reusing it
4. Edit `model.ts` for prop changes (breaking change if props are removed/renamed/retyped → needs `major` changeset; if props are added → needs `minor` changeset)
5. Edit the `.lite.tsx` for template/logic changes
6. **Check `src/styles/internal/` first** before writing new SCSS — the style may already exist as a shared internal mixin/placeholder (see Shared Styles section below)
7. Edit the `.scss` for style changes
8. Add or update examples in `src/components/[name]/examples/`
9. **Alt state:** if the component (new or changed) renders `data-alt-state-*` or changes its alt-state trigger or defaults, add or update its entry in `storybooks/_shared/overview/alt-state-triggers.json` (the "Adaptive coloring" section of the Storybook overview page) and the component tables in `docs/adaptive-coloring-alt-state.md`; remove the entry when the alt state is removed (see "Alt state: hover and checked / active" below)
10. Run `pnpm run build` to verify
11. Add a changeset for `@db-ux/core-components` **and** all four framework output packages — always all five, whether SCSS, `model.ts` or the template changed (see Changeset Rules below)

> **⚠️ Always keep imports in sync with the symbols you use.** When you add a
> type to a Props/State intersection in `model.ts`, add a store method, or
> reference a type/value in a `.lite.tsx` (e.g. `MaterialProps`, `MaterialState`,
> `ColorState`, `MaterialType`, `ColorType`, `onMount`, `onUpdate`,
> `MutationObserver`), **add the matching `import` in the same edit** — and
> conversely remove imports that are no longer used. A type referenced but not
> imported compiles to a `Cannot find name` / `is not defined` error that only
> surfaces at build time. After editing any `.ts`/`.tsx` file, re-read its import
> block and confirm every newly used symbol is imported and every removed symbol
> is dropped. Shared types come from `../../shared/model`; Mitosis lifecycle/
> store helpers from `@builder.io/mitosis`.

**Do NOT manually edit showcase files** — they are generated from examples via Mitosis.

### Every component must expose `material`, `color`, `vibrantContent` and `emphasis`

Every component — not just the obviously "colored" ones — **must** accept a
`material`, a `color`, a `vibrantContent` and an `emphasis` prop so a consumer
can opt it into adaptive coloring. These come from the shared `MaterialProps`
type; do not redeclare them per component (text-only components pick
`Pick<MaterialProps, 'color' | 'vibrantContent' | 'emphasis'>`; `DBBadge`,
`DBTag`, `DBDivider` and `DBTooltip` use `Omit<MaterialProps, 'emphasis'>`
because they keep their own `emphasis` prop with `weak` / `strong`).

All of them accept `auto`: the component renders **no** attribute and takes
the value of the surrounding element. Never render `data-material="auto"` —
the generated theme selects on the presence of the attributes. Wrap every
binding in `getAutoValue(...)` (`getAutoBooleanAsString(...)` for the
booleans).

Wire them in every component:

1. **`model.ts`** — intersect the props with `MaterialProps`. A component on the
   adaptive `size` scale uses `AdaptiveDefaultProps` (which already bundles
   `MaterialProps`) instead of adding `MaterialProps` directly — do not add both.

    ```ts
    export type DBExampleProps = DBExampleDefaultProps &
    	GlobalProps &
    	MaterialProps;
    ```

2. **`.lite.tsx`** — bind the props on the element carrying the `_ref` (the root):

    ```tsx
    data-material={getAutoValue(props.material)}
    data-adaptive-color={getAutoValue(props.color)}
    data-vibrant-content={getAutoBooleanAsString(props.vibrantContent, 'vibrantContent')}
    data-emphasis={getAutoValue(props.emphasis)}
    ```

#### Alt state: hover and checked / active

The full rules (also for hand-written markup) are in
[`docs/adaptive-coloring-alt-state.md`](docs/adaptive-coloring-alt-state.md).
The trigger per component is listed in
[`storybooks/_shared/overview/alt-state-triggers.json`](../../storybooks/_shared/overview/alt-state-triggers.json),
which writes the "Adaptive coloring" section of the Storybook overview pages.
Update both when a component gets an alt state or changes its trigger or
defaults. In the `.lite.tsx`, keep the adaptive attributes together: the modes
first (`data-material`, `data-adaptive-color`, `data-vibrant-content`,
`data-emphasis`), then the alt state in the same order. Comments between JSX
attributes break the Mitosis output (`/* */` and `//` alike; `{/* */}` is no
valid JSX there).

The `--db-alt-state-*` tokens come from `data-alt-state-material`,
`data-alt-state-adaptive-color`, `data-alt-state-emphasis` and
`data-alt-state-vibrant-content` (`AltStateMaterialProps`). The theme resolves
them **only** against `data-alt-state-material` (no fallback to
`data-material`; an alt-state color alone uses `filled-1`).

- **Non-interactive** elements only use the 4 modes. They may use the alt state
  for a permanent second surface (current breadcrumb, table sub-headers).
- **Every interactive element has exactly one trigger:**
    - **`:hover`** (button, custom-button button/link, link, interactive card,
      accordion(-item), input, textarea): the hover switches to the alt-state
      material and color, but only when the element itself carries alt-state
      attributes (`$alt-state-attributes`, `interactive-hover-colors`, for the
      value fields `field-hover-colors`); otherwise it hovers with its own
      `-hovered` tokens. A read-only input / textarea uses no alt state: a
      transparent background, no hover and only the divider on the
      inline-start (`field-materials(..., $read-only: true)`). These components render no alt
      state by default; `getAltStateMaterial` (`src/utils`) defaults
      `altStateMaterial` to the own material as soon as `altStateColor` /
      `altStateVibrantContent` is set. `DBLink` always has an alt state
      (`informational`, `primary` for brand, `altStateVibrantContent`), its
      `altStateMaterial` defaults to the `material` prop.
    - **`:checked` / active** (tab item, navigation items, breadcrumb item,
      interactive table row, tag, custom-button toggle, custom-select option,
      checkbox, radio, switch): the hover always stays on the own tokens
      (`%adaptive-coloring-own-interactive-container`), the checked / active
      state uses `%adaptive-coloring-alt-state-(interactive-)container`. They
      always render an alt-state material (own material, `DBTabs`
      `transparent`, or a checked material).
- Only the checked / active state applies the alt-state emphasis (`high` =
  bold, `alt-state-emphasis` mixin); a bold hover would shift the text.
- The tab items inherit the alt state of `DBTabs` (they are `auto`),
  `DBTabItem` defaults to `altStateEmphasis="high"`.

#### Adaptive-only examples

Examples whose `exampleName` starts with "Adaptive" (`data-example="adaptive+…"`)
are hidden by `showcases/showcase-styles.css` unless the showcase runs in an
adaptive coloring mode. Standalone components (button, link, infotext, badge,
tag, form controls, heading, paragraph, ...) have an "Adaptive Emphasis"
example (`examples/adaptive-emphasis.example.lite.tsx`: auto / low / high);
layout and container components (card, drawer, dialog, shell, ...) have none,
the content emphasis is not meant for them. Components
with an "Adaptive Matrix" render it twice (`vibrantContent` auto and `true`, via
`AdaptiveMatrixProps` from `shared/examples`). No `false` matrix: none of the
matrix components is tinted by default, so it would equal the auto one.

#### Disabled: `data-disabled="true"`

The disabled look is a theme mode, separate from the behavior. Every component
with a `disabled` prop keeps the native `disabled` / `aria-disabled` for the
behavior and renders `data-disabled="true"` on its root while it is set (only
then: `data-disabled="false"` is the opt-out, which `DBTooltip` always
renders so it stays readable inside a disabled element). The generated theme
points the regular tokens of the disabled element and everything inside it to
the precomputed `--db-text-disabled` / `--db-bg-disabled` tokens (32%; icons
use the disabled text, the border the 16% decorative border), so slotted
content needs no own selectors. There is no `--db-adaptive-transparency`
anymore.

- `%disabled` (`styles/adaptive/_component.scss`) resets the legacy `opacity`
  and applies the same remap (`disabled-tokens` mixin) for an element that is
  only disabled natively (custom-button toggle, form-field wrappers via
  `:has(:disabled)`, the internal pagination buttons). Extend it in the
  adaptive SCSS wherever the base fades a disabled element with `opacity`,
  also on inner elements (e.g. the `<details>` of an accordion item).
- A new component with a `disabled` prop renders `data-disabled` on its root
  the same way: `data-disabled={getBoolean(props.disabled, 'disabled') ? 'true' : undefined}`.

#### Material inheritance when components are nested

The adaptive tokens are inherited: an element with `data-material` /
`data-adaptive-color` / `data-vibrant-content` / `data-emphasis` (or the
alt-state attributes) puts **everything inside it** into that scope, including
slotted content and nested components with `auto`. This has caused bugs every
time components are stacked (accordion content became `transparent`, the
labels of checkbox / radio / switch sat in the `inverted` / `vibrant` alt
state, dividers vanished on transparent surfaces). Check it for every new or
changed component:

- **Set a material only on the element that paints the surface**, never on a
  wrapper that also holds slotted content, unless that content is meant to sit
  on the surface (a card and its content). Put it on the part instead: the
  accordion `summary` (divider) or item (card), the `<input>` of a check
  element, the field of a form component.
- **Alt state on the control, not on the wrapper:** the alt-state tokens
  of a checked / active state belong on the element that shows it, so labels
  and slots keep the own tokens.
- **A nested surface sets its own material** when it must not take the
  surrounding one (e.g. the `custom-select` dropdown sets `filled-1`, a
  tooltip renders `data-disabled="false"` inside a disabled element).
- **No token that is 0% in some materials for content.** Decorative borders
  of the transparent materials are 0%; content such as dividers uses the text
  color mix instead (see below).
- Test the component inside other components (card, accordion, dialog, form
  fields with slots) and in the adaptive matrix, not only on its own.

#### Borders: decorative everywhere, regular only for validation

All components use the decorative border (`--db-border-decorative`, 16%;
the alt-state surfaces `--db-alt-state-border-decorative`): the container
placeholders in `styles/adaptive/_component.scss` (card, dialog, popover,
tooltip, notification, badge, tag, button, accordion item, navigation
items, ...) and the form controls (input, textarea, select, custom-select
field, checkbox, radio, switch, `styles/adaptive/_form-components.scss`),
also on hover and active: the hover changes the background, the decorative
border has no hovered variant. Exceptions:

- A valid / invalid form control uses `--db-border-default`: only that
  border is tinted (red / green) by vibrant content.
- A checked checkbox / switch / radio paints its border in the alt-state
  background (one filled control).

#### Dividers and the accordion material

- `helpers.divider()` (foundations) draws the divider in the text color at
  16% (`color-mix(in srgb, var(--db-text-default) 16%, transparent)`), in
  high contrast with `--db-border-decorative`. It must not use
  `--db-border-decorative` directly: the transparent materials have a 0%
  decorative border (their surface has no frame), but a divider on them must
  stay visible. Legacy falls back to `--db-divider-legacy-color`, because the
  `color-mix()` is invalid without `--db-text-default`.
- `DBAccordion` renders no default material on its root, so the item content
  stays on the surrounding material. `_syncItemMaterials` sets the variant
  material on the items instead: `filled-1` on the item (`li`) for `card`
  (the whole card), `transparent` on the `summary` for `divider`. An item
  with an own `material` keeps it. Hand-written markup sets the attributes
  itself.

#### `showIndicator`

`DBTabItem`, `DBNavigationItem`, `DBControlPanelNavigationItem` and
`DBControlPanelNavigationItemGroup` take `ShowIndicatorProps` (default `true`),
rendered as `data-show-indicator`. `%indicator` (and `%navigation-item` for
the `> a` / expand-button indicators) hide the `::after` for `"false"`.

#### `vibrantContent`: tinted text, icons and borders

`data-vibrant-content="true"` makes the generated theme overwrite
`--db-text-*`, `--db-visual-*` and `--db-border-default` (plus the tinted
`--db-border-hovered`) with the
tinted colors of the current material and color (neutral colors and high
contrast are not tinted). There are no `-vibrant` role tokens: **never style a
part with a tinted color in SCSS — set the attribute instead.**
`[data-emphasis="low"]` wins over it with precomputed low-emphasis colors.

`--db-text-hovered` is the text on a **hovered background**: wherever a
component switches its background to `$db-bg-hovered`, it also sets
`color: adaptive.$db-text-hovered` (`%adaptive-coloring-interactive-container`
does both, with the alt-state tokens). It only differs from `--db-text-default`
with vibrant content. The `-hovered` tokens are reserved for a hovered
background: a text-only element without one (`%adaptive-coloring-interactive-text`,
e.g. a link) switches to `--db-alt-state-text-default` on hover / active
(`interactive-text-hover-color` mixin). The adaptive link (all variants, also
inside a notification) hides the shared underline of `%db-default-link` with
`text-decoration-color: transparent` and fades it in on hover
(`%adaptive-coloring-link`); the inline variant also thickens it to 2px.
`text-decoration-line` is discrete, so toggling it cannot transition.

A component that should be tinted by default (or in some states) derives the
attribute in a `_getVibrantContent` store method (`VibrantContentState`); an
explicit `vibrantContent` prop always wins:

```tsx
_getVibrantContent: () => {
	if (props.vibrantContent !== undefined) {
		return getBooleanAsString(props.vibrantContent, "vibrantContent");
	}

	return props.variant === "brand" ? "true" : undefined;
};
```

Current defaults: `true` for `infotext` and `loading-indicator`; `link` with
`variant="brand"`; `divider` with `emphasis="strong"`; `table-row` with
`subHeaderEmphasis="weak"`; `custom-select-list-item` group titles; and the value
fields (`input`, `textarea`, `select`, `custom-select`) while they have a
validation state (the same condition that colors them green / red). The check
elements (`checkbox`, `radio`, `switch`) render the modes and the alt state on
the `<input>`, not the root, so the label and slotted content never sit in the
alt-state scope. The label gets `outlined` (`_getLabelMaterial`) plus the
color (`_getColor`) and `_getVibrantContent` of the input. A validation state
tints the label and the unchecked control (`_getVibrantContent`: the regular
border of a color is its max-contrast color, only the tinted border is
red / green) and shows the checked control in the vibrant alt state
(`_getAltStateMaterial` = `vibrant` instead of the default `inverted`, the
validation wins over `altStateMaterial`; `_getAltStateVibrantContent` =
`"false"`). This is the CSS equivalent of switching the input to
`material="vibrant"` + `vibrant-content="false"` on `:checked`, without
tracking the checked state in JavaScript. All form components fall back
to the `outlined` material on the field (`props.material ?? 'outlined'`; for
`custom-select` on the root, its dropdown sets `filled-1`), the floating label
of the value fields too. A value field (`input`, `textarea`, `select`,
`custom-select`) with a validation state switches to `filled-1`
(`_getMaterial`, the validation wins over `material`), like the check
elements switch their alt state to `vibrant`. The attribute tints the whole element,
so a component that only needs a tinted part (e.g. the `notification` icon)
does not set it by default.

**Only add a `_getMaterial` / `_getColor` store method (and the matching
`MaterialState` / `ColorState` on the state type) when the component actually
derives the value** — i.e. it needs a default or maps another prop onto it.
A pure passthrough does not need a getter; binding `props.material` /
`props.color` directly is clearer and avoids a no-op store method. Example where
a getter _is_ warranted — `card` maps `elevationLevel` onto the material:

```tsx
_getMaterial: (): MaterialType | undefined => {
	if (props.material) return props.material;
	if (props.elevationLevel === "2") return "filled-2";
	if (props.elevationLevel === "3") return "filled-3";
	return "filled-1";
};
```

```tsx
data-material={state._getMaterial()}
```

`card` still binds `data-adaptive-color={props.color}` directly, because it does
not derive the color — so it carries `MaterialState` but not `ColorState`.

The scaffold produced by `pnpm run generate:component` wires the direct
passthrough form (no getters). The adaptive SCSS (`<name>.adaptive.scss`, gated
by `[data-adaptive-coloring="true"]`) then reads the resulting `--db-*` tokens.

#### Prefer the adaptive SCSS variables over bare `var(--db-*)`

Adaptive `--db-*` tokens are also exposed as Sass variables in
[`packages/foundations/scss/_variables.adaptive.scss`](../foundations/scss/_variables.adaptive.scss)
(`$db-bg-default`, `$db-text-default`, `$db-border-default`, the `$db-alt-state-*`
variants, etc.). In adaptive SCSS, **reference the Sass variable, not a bare
`var(--db-*)` string**, whenever the value is used on its own:

```scss
@use "@db-ux/core-foundations/build/styles/variables.adaptive" as adaptive;

.db-example {
	// a value used on its own -> use the Sass variable
	color: adaptive.$db-text-default;
	background-color: adaptive.$db-bg-default;
}
```

The **only** time a raw `var(--db-*)` is correct is when the token is **not used
on its own** — i.e. it is wrapped inside another expression such as another
`var()` fallback, a `color-mix()`, or a `linear-gradient()`:

```scss
// wrapped inside another var() fallback -> keep the raw custom property
--db-icon-color: var(--db-pride-red, var(--db-visual-default));

// composed inside color-mix / gradients -> keep the raw custom property
background: color-mix(in srgb, var(--db-bg-default) 50%, transparent);
```

Rule of thumb: if you would write exactly `property: var(--db-x);`, write
`property: adaptive.$db-x;` instead. Only drop to the raw `var(--db-x)` when it
is nested in a larger value. Prefer the Sass variable for sharability and so a
token rename surfaces as a Sass compile error rather than a silent typo.

### Sub-Components

Sub-components (e.g. `accordion-item`, `navigation-item`, `tab-item`) are child components that
are always used inside a parent component. They do **not** have standalone:

- Interaction specs (`showcases/e2e/**/*-interaction.spec.ts`) — tested within the parent component's interaction spec
- Density example files — demonstrated within the parent's examples
- Showcase files — showcased within the parent's showcase page
- E2E test files — covered by the parent's e2e tests
- Router/navigation entries — no standalone showcase page exists

They **do** still get the component files (source, model, styles, exports) and the framework docs (`docs/<Framework>.md`).

When generating a sub-component with `pnpm run generate:component`, answer **Yes** to the
"Is this a sub-component?" prompt. The generator's `subComponent` flag skips all of the above
standalone files automatically while preserving the docs metadata entries.

**Examples of sub-components:** `accordion-item`, `navigation-item`, `tab-item`, `tab-panel`,
`drawer-handle`, `split-button-menu`

**Sub-component suffix convention:** The test-table generator
(`storybooks/_shared/foundations/generate-test-table.ts`) automatically excludes components ending
in `-list`, `-panel`, `-item`, `-handle`, `-menu`, `-footer`, `-header`, `-head`, `-content`, `-sub-navigation`, `-cell`, `-row`, `-caption` or `-body` from the validation table, components
starting with `control-panel-` (sub-components of `DBControlPanel`, which has no standalone
element of its own) except the standalone variants `control-panel-desktop`, `control-panel-mobile`
and `control-panel-flat-icon` (they have their own test suites), and any element without a `db-`
prefix (example/showcase elements).

## Angular form value flow: user input never writes back to the DOM

For CVA components (configured in `configs/plugins/angular/form-components.cjs`, generated by `configs/plugins/angular/control-value-accessor.cjs`) the generated class has two ways to apply a value, and they are not interchangeable:

| Method                  | Who calls it                                                                                                       | What it does                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| `_setModelValue(value)` | `handleFrameworkEventAngular` — user input coming from the element                                                 | model signal only                              |
| `writeValue(value)`     | Angular forms (reactive forms, `ngModel`), and `handleFrameworkEventAngular` on a native form reset (`reset` flag) | model signal **and** `renderer.setProperty(…)` |

Never route **user input** through `writeValue`. The value it would write is the one the element already holds, so the write is redundant — and for `input[type="date"]` it is destructive: while the browser cannot parse the current entry (`validity.badInput`, e.g. `29.02.0202` on the way to `29.02.2028`), it reports `value` as an empty string, and assigning an empty string clears the native editor with everything the user typed ([#7748](https://github.com/db-ux-design-system/core-web/issues/7748)).

A **native form reset** is the exception: it is a programmatic write, not user input, so `handleFrameworkEventAngular` receives a `reset` flag and routes it through `writeValue`. The model alone is not enough here — the reset value often equals the value the model already holds (e.g. `[value]` bound to the last typed value), so the bound expression would not change and nothing would reach the DOM, leaving the field empty after the native reset cleared it ([#6147](https://github.com/db-ux-design-system/core-web/issues/6147)). This is covered by the DOM-value assertion after reset in `showcases/e2e/home/showcase-home.spec.ts`.

The same reasoning applies to the display binding in `input.lite.tsx`. For Angular the element renders from `state._value`, not from `props.value`:

```tsx
value={useTarget({
	angular: state._value ?? props.value ?? '',
	react: props.value,
	default: props.value ?? state._value ?? ''
})}
```

`state._value` mirrors `props.value` except while `validity.badInput` is set and the model is empty. Without that gap Angular would compare the new bound expression against the last one, see `"0020-02-29"` turn into `""` and write it to the element — the same reset through the binding instead of through `writeValue`.

The other targets are unaffected either way: React binds `props.value` only, so the element stays a controlled component (falling back to `state._value` would pin it, because `state._value` is never updated from user input in React), and Vue and Stencil read `props.value` first while their renderers skip a write when the element already holds the value. This binding lives in each form component (`input`, `textarea`, `select`) as an explicit `useTarget`, not as a string replacement in `scripts/post-build/react.ts`.

The condition itself lives in `shouldKeepDisplayValue` (`src/utils/form-components.ts`) so it can be unit tested. Keep it as narrow as it is: it may only hold while the element reports `badInput` **and** the incoming value is empty. Widening it breaks the `undefined` reset that consumers use to clear a field ([#6147](https://github.com/db-ux-design-system/core-web/issues/6147)), which is covered by `showcases/e2e/input/input-undefined-value.spec.ts`.

The consequence to be aware of: while the entry is unparsable, `state._value` holds the last parsable value while the element holds none. A programmatic write through a direct `[value]` binding does not reach the element, because the Angular template renders from `state._value` and `shouldKeepDisplayValue` keeps it while `badInput` is set. Reactive forms and `ngModel` are unaffected — they write through `writeValue`, which also sets the property directly.

## Mitosis Limitations

Mitosis compiles `.lite.tsx` to multiple frameworks. Be aware of these constraints:

- **No `switch` statements with block-scoped variables**: Mitosis cannot parse `case` blocks that use `const`/`let` inside `{ }`. Use `if/else if` chains instead.
- **No _unpaired_ quoting characters in comments**: a lone `'` or `` ` `` breaks the **React** generation. Mitosis puts the surrounding callback body on a single line, prettier then reads the unpaired character as an unterminated string or template literal, and the run aborts with `Format error for file: …` instead of writing the file. Both cases we hit were a possessive apostrophe (`control-panel-mobile's`) and a half-open backtick — rephrase the first, close the second. A **matched pair is safe**: `` `status` `` and `'status'` generate cleanly for all four targets. Angular, Vue and Stencil never fail here, so an unpaired character can slip through a partial local build.
- **Never name a local after a state method**: for React, Mitosis turns every state method into a plain function in the component scope, so `const isDataDriven = state.isDataDriven()` becomes `const isDataDriven = isDataDriven()` — the local shadows the function and throws a `ReferenceError` from its own initializer. The other targets keep a `this.` prefix and stay correct, so this only breaks React at runtime and no build catches it. Name the local something else.
- **No multi-line `//` comments between statements inside a state method**: the same single-line inlining collapses a multi-line `//` block onto one line, and every statement that followed the comment ends up commented out with it — which silently drops closing braces and breaks generation with a misleading `'}' expected` at the end of the file. A `//` comment is safe on its own line before a method or before a `return`, but between two statements in a store method use a `/* */` block, which survives the collapse intact. This bit the `DBPagination` DOM-sync methods.
- **Keep lifecycle callback logic simple**: Complex closures inside `onUpdate` (e.g. deeply nested arrow functions with state mutations) may generate invalid output. Extract logic into state methods and call them from the callback.
- **Never generate a fallback `id` (or any `uuid()`) at render time**: initializing state with a random value in the `useStore({...})` literal (e.g. `_id: 'db-dialog-' + uuid()`) runs once on the server and again during hydration, producing different ids each time. React then warns about the mismatch and may keep stale server markup, and any `aria-labelledby`/`commandfor` pointing at that id breaks. Initialize the id state to `undefined` in the store and assign the fallback in `onMount` (client-only) via a small state method, mirroring `input`/`select`/`tooltip` and `DBDialogHeader`:

    ```tsx
    const state = useStore({
    	_id: undefined,
    	resetId: () => {
    		state._id = props.id ?? props.propOverrides?.id ?? "db-x-" + uuid();
    	}
    });
    onMount(() => state.resetId());
    // Re-run on every id-dependency change, UNGUARDED: resetId() falls back to
    // the generated id when the consumer clears an explicit one, so state._id is
    // never pinned to a stale consumer id (a guard like `if (props.id ?? ...)`
    // would skip the reset on clear and leave a duplicate id in the document).
    onUpdate(() => {
    	state.resetId();
    }, [props.id, props.propOverrides?.id]);
    ```

    The render uses `id={props.id ?? props.propOverrides?.id ?? state._id}`, so an id-less element renders no `id` on the server and gains the stable fallback after mount. Note: keep the id state member initialized in the store literal (`_id: undefined`) — a member only assigned later, never declared, is not emitted as state in the Vue output.

- **Narrowing an optional prop does not survive the Angular signal transform**: Angular rewrites every prop access into a signal call, so guarding `props.foo` and then using it are two separate `this.foo()` calls and TypeScript drops the narrowing. This fails the Angular build with `TS2532: Object is possibly 'undefined'` while React, Vue and Stencil compile — so it only shows up in `build-outputs`. Assign the prop to a local first.

    ```ts
    // ✅ Correct — the local keeps the narrowing
    const pattern = props.hrefPattern;
    if (!pattern) {
    	return undefined;
    }
    return pattern.replaceAll("{page}", String(page));

    // ❌ Wrong — becomes two this.hrefPattern() calls in Angular
    if (!props.hrefPattern) {
    	return undefined;
    }
    return props.hrefPattern.replaceAll("{page}", String(page));
    ```

    A `??` fallback (`props.pageLabel ?? "default"`) is unaffected, because it needs no narrowing.

- **Null-check refs inside async callbacks**: `delay()` timers, observer callbacks (`IntersectionObserver`, `ResizeObserver`), and listener callbacks (`DocumentClickListener`, `DocumentScrollListener`) can fire after a component unmounts, when refs are already null. Always re-check the ref inside the async callback body before accessing it. This is the only portable pattern — utility wrappers don't work reliably because Mitosis transforms ref names (e.g. `detailsRef` → `detailsRef.current` in React, `this.detailsRef()?.nativeElement` in Angular) and those transformations only apply to direct ref references in component code.

    ```tsx
    // ✅ Correct — guard inside the async callback
    void delay(() => {
    	if (detailsRef) {
    		detailsRef.open = false;
    	}
    }, 1);

    // ✅ Correct — guard inside observer callback
    new IntersectionObserverListener().observe(element, (entry) => {
    	if (!entry.isIntersecting && detailsRef?.open) {
    		detailsRef.open = false;
    	}
    });

    // ❌ Wrong — ref checked before delay, but could be null when timer fires
    if (detailsRef) {
    	void delay(() => {
    		detailsRef.open = false; // crash if unmounted during delay
    	}, 1);
    }
    ```

## Comments: put the "why" as TSDoc on the symbol, not as a block above the call site

Long multi-line comments anywhere in a `.lite.tsx` — above a `useStore` method,
a lifecycle hook (`onMount`, `onUpdate`), a ref or handler, or in the JSX/template
itself — inflate the component and make the actual logic hard to scan. When a
comment explains **what a symbol does or why it exists**, move it to a **TSDoc
block on that symbol** — the `useStore` method, or its declaration in `model.ts`
(including the shared `DialogDrawerDefaultState` in `src/shared/model.ts`) — so a
reader hovers the symbol or jumps to the model for the detail, and the component
body stays readable. Shared state methods (`handleDialogOpen`, `handleClick`, …)
are declared once in `src/shared/model.ts`, so one TSDoc there documents every
component that extends the type — do not repeat it inline in each `.lite.tsx`.

Attribute the comment to what it actually describes. A note about **why an
effect's dependency array is what it is** belongs at the `onUpdate` call site
(that decision is local to the effect), not on the method the effect calls — but
keep it to one line and point to the method's TSDoc for the reasoning. Example
(see `dialog.lite.tsx` / `drawer.lite.tsx`):

```tsx
// Observes `open` only: `backdrop` is deliberately excluded (see handleDialogOpen).
onUpdate(() => {
	state.handleDialogOpen();
}, [props.open]);
```

The full rationale (modality is fixed at open time, switching it would flicker
and refire events) lives in the `handleDialogOpen` TSDoc. This does not override
the "preserve comments during refactoring" rule in the root `AGENTS.md`: relocate
the intent to TSDoc, never silently drop it.

## Responsive layouts belong in the DOM, not in a resize handler

When a component has to render fewer items on narrow viewports, render **all**
layouts into the DOM at once, tag each item with the layout it belongs to, and
let CSS decide which ones are shown. Do not measure widths in `onUpdate` and do
not reach for `ResizeObserver` or `matchMedia` — see
[Shift-left: HTML → CSS → JS](../../docs/shift-left-web-development.md).

`DBPagination` is the reference. Its `<li>` elements carry
`data-pagination-item` (`page`, `sibling`) and `pagination.scss` toggles `display`
per layout inside `screen-sizes.screen("sm", "max")`. What made it work:

- **Give each layout its own list, and make one a subset of the other.**
  `getPages` produces the wide list and `getCollapsedPages` the narrow one. They
  are deliberately **not** the same function with a smaller `siblingCount`: the
  wide algorithm keeps the number of rendered items constant by shifting its
  window towards the opposite border, which puts three full-width pages next to
  each other as soon as the current page sits at one end (`1 ... 9998 9999
10000`). Width is the only reason the collapsed layout exists, so it renders one
  page at each end, the current page, and nothing else - it ignores `boundaryCount`
  above one for the same reason it ignores `siblingCount`. What both must share is
  the set of invariants — ascending unique pages, the current page always present,
  the pages a layout pins actually rendered, no ellipsis standing in for a single
  page — and the collapsed pages must stay a subset of the wide ones, because that
  is what lets one list of items carry both.
  Assert those invariants for both layouts in the spec instead of deriving one
  from the other.
- **A gap belongs to a layout, not to the list.** Removing items opens gaps that
  the other layout does not have, so a separator cannot be one shared element. Do
  not emit an element per gap either: draw the gap as a pseudo element on the item
  that borders it and prefix every marker with the layout it belongs to
  (`data-ellipsis="wide-before collapsed-before"`, matched with `~=`). A marker then
  inherits the visibility of its carrier, which is what makes it switch with the
  layout, and `content: "..." / ""` keeps it out of the accessibility tree without an
  `aria-hidden` element. One token per side rather than a value meaning both, so each
  side stays a single selector.
- **Hide with `display: none`.** Anything weaker keeps the hidden items in the
  tab order and in the accessibility tree. Note that a focused element that gets
  hidden loses focus to the document; that is the browser doing its job and
  restoring it would need JavaScript.
- **Let a step control activate the item it points at.** `DBPagination` gives its
  previous and next buttons no page logic of their own: they look up the `<li>` with
  the neighbouring `data-page` and click the control inside it, which bubbles back to
  the one delegated handler on the list. That is what reaches a child a consumer
  composed — reporting the page directly would leave a router link untouched and the
  router of the consumer out of the loop. Two conditions come with it: fall back to
  reporting the page when the neighbour is not rendered (`siblingCount: 0`, or a
  composed list that omits it), and only do this where the control is a button. An
  anchor with a real `href` has to stay one, or it loses `rel`, middle click and the
  ability to work without JavaScript.
- **Style a sub-component from the parent scope where the two are inseparable.** A
  `DBPaginationItem` never appears outside a `.db-pagination`, so its size is one
  `data-size` on the `<nav>` and the item is styled as a descendant of it - no
  per-item prop that would only forward the same value. Two things to check before
  doing this elsewhere: the parent has to be a documented requirement rather than a
  convention, and the extra ancestor raises the specificity of every rule it scopes,
  so any rule that used to win on source order alone has to be scoped along with it.
  In `pagination-item.scss` that applies to the `[data-icon]` padding reset for the
  arrows.
- **Keep the sub-component a wrapper and drive its state from the parent through the
  DOM.** `DBPaginationItem` renders only its `<li>` and, from `text`, the button
  inside it; everything a page needs - `data-page`, `data-pagination-item`,
  `data-ellipsis`, `data-variant`, `aria-current` - `DBPagination` writes onto the
  `<li>` and its control in a `syncItems` pass, the same way `DBTabs` drives its tab
  buttons. That is what lets a consumer compose a router link without setting any of
  it, and it keeps the item model at `text` plus `children`. Three things this needs:
  run the sync in `onMount` and in a dependency-less `onUpdate` (a dependency array
  keyed on the props did not re-fire reliably across the targets, and the sync is a
  cheap attribute walk); set up the `MutationObserver` **only** in composition, where
  the consumer owns the child list - in the data-driven API the `For` re-renders the
  items and an observer would only race the `onUpdate` sync; and split the
  per-element DOM writes into their own state method (`applyItem`), because Mitosis
  mistranslates a store method that nests loops around the DOM calls. The cost is a
  first-render frame before the sync runs, where `data-variant`/`aria-current` are not
  yet set - acceptable for this component, but weigh it before reaching for the
  pattern on something server-rendered and critical.

Two consequences for the specs: `DEFAULT_VIEWPORT` from `src/shared/constants.ts`
is 390px wide, so a spec that does not switch viewports tests the **narrow**
layout — use `DESKTOP_VIEWPORT` (or `TESTING_VIEWPORTS`) for the wide one. And
`getByRole` does not match elements hidden with `display: none`, because they are
gone from the accessibility tree; use a DOM locator when the assertion is about
the item still being in the markup.

## Shared Styles (`src/styles/internal/`)

Before writing new SCSS for a component, **always check `src/styles/internal/`** for existing shared styles:

| File                      | What it covers                                                                                                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `_button-components.scss` | Ghost button appearance, button-like interactive states                                                                                                                                                |
| `_dialog-components.scss` | Shared native-`<dialog>` reset + modal `::backdrop` tint (`base-reset` mixin, applied on `.db-dialog`/`.db-drawer`) and shared dialog/drawer layout (grid, header, footer, safe area, container sizes) |
| `_dialog-ponyfill.scss`   | Backdrop-click hit area fallback for browsers without `closedby`                                                                                                                                       |
| `_form-components.scss`   | Shared form element styles (inputs, selects, textareas)                                                                                                                                                |
| `_link-components.scss`   | Link-like appearance and states                                                                                                                                                                        |
| `_tag-components.scss`    | Tag/badge/chip shared styles                                                                                                                                                                           |
| `_select-components.scss` | Select/dropdown shared styles                                                                                                                                                                          |
| `_popover-component.scss` | Popover/tooltip positioning and appearance                                                                                                                                                             |
| `_icon-passing.scss`      | Icon passing via data attributes                                                                                                                                                                       |
| `_custom-elements.scss`   | Custom element host/shadow styles                                                                                                                                                                      |
| `_component.scss`         | Base component resets and defaults                                                                                                                                                                     |
| `_indicator.scss`         | Indicator animation                                                                                                                                                                                    |
| `_scrollbar.scss`         | Scrollbar styling + the shared **overflow-scroll-button** pattern (see below)                                                                                                                          |

If a new component visually resembles an existing one (e.g. looks like a ghost button, a form field, or a tag), **use the shared internal styles** rather than duplicating the CSS. If a pattern appears in multiple components but has no shared file yet, **create a new `_[pattern].scss`** in `src/styles/internal/` and refactor the existing components to use it.

### Overflow scroll buttons (always share the pattern)

Any horizontally scrolling list that shows "scroll left / right" buttons over its
edges (`DBTabs` arrow mode, `DBControlPanelNavigation`) **must** use the shared
pattern in [`_scrollbar.scss`](src/styles/internal/_scrollbar.scss) — do not
hand-roll per-component button backgrounds. The pattern keeps the buttons from
letting the scrolling content show through, and makes the backing follow
adaptive coloring automatically.

Each button is wrapped in a positioned **container** div that carries the opaque
background. The wrapper (rather than a backing on the button's own `::before`) is
required because an adaptive consumer may set the button material to
`transparent`, which would make `--db-bg-default` transparent on the button
element itself — the container has no material, so it keeps the ambient surface.

**Markup (`.lite.tsx`):** for each side render a wrapper div around a `DBButton`:

- wrapper `class="overflow-scroll-left-button-container"` /
  `"overflow-scroll-right-button-container"`,
- button `class="overflow-scroll-left-button"` / `"overflow-scroll-right-button"`,
  `noText`, chevron via `icon` (leading), e.g. `icon="chevron_left"`.

**Styling (`.scss`):** on the positioned, non-scrolling element that holds the
containers, `@include scrollbar.set-overflow-scroll-buttons;`. It positions both
containers and gives them an opaque `background-color: var(--db-bg-default,
<legacy level-1>)`. Tune placement with `--db-overflow-scroll-button-inset-block`
/ `--db-overflow-scroll-button-inset-inline-start`; layer component-specific
sizing on the `.overflow-scroll-*-button-container` (position/size) or
`.overflow-scroll-*-button` (button-internal) selectors after the include.

**Adaptive:** because the container background already uses
`var(--db-bg-default, …)`, the `*.adaptive.scss` needs **no** re-point for the
buttons — only for unrelated chrome (e.g. the tab track line).

The mixin also owns the RTL chevron flip (via `--db-icon`), so a consumer never
writes a per-side `:dir(rtl)` swap itself.

## Shared Utils (`src/utils/dialog/`)

When related utils grow beyond a single file, group them in a subfolder with an `index.ts` barrel. Name sibling files without the folder prefix to keep import paths clean (e.g. `utils/dialog/ponyfill` instead of `utils/dialog/dialog-ponyfill`). The `utils/dialog/` folder holds the dialog/drawer shared logic:

| File          | What it covers                                                                                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.ts`    | `syncDialogOpenState`, `resolveClosestDialog`, `setDialogAriaLabelledBy`, `removeDialogAriaLabelledBy`                                                                                  |
| `ponyfill.ts` | `supportsClosedBy`, `supportsCommandFor`, `markClosedByFallback`, `commandForCloseFallback`, `escapeCloseFallback` (deletable once Browserslist covers `closedby` and Invoker Commands) |

### `DBDialog` / `DBDrawer` modality is an open-time decision (do not make `backdrop` reactive)

The `onUpdate` effect in `dialog.lite.tsx` (and the drawer equivalent) intentionally observes **`open` only**, not `backdrop`. Native `<dialog>` fixes its modality when it opens (`showModal()` vs `show()`) and offers no way to switch it while open; simulating a switch would require `close()` + reopen, which flickers, resets focus and fires an extra `close`/`cancel`. So changing `backdrop` on an **open** dialog updates only its appearance, and the modality applied at open time stays until the consumer closes and reopens.

During code review, **do not flag the missing `backdrop` dependency as a bug** — a site owner who wants to change modality should close and reopen the dialog themselves.

### `closedby` ponyfill covers three dismiss paths (backdrop, request-close button, Escape)

A non-modal dialog/drawer (`backdrop="none"`, opened via `show()`) sets `closedby="closerequest"`, which a browser without `closedby` support silently ignores. Native modal dialogs (`showModal()`) still dismiss on Escape, but non-modal ones do **not** — so all three light-dismiss paths need a fallback in unsupported browsers:

- **Backdrop click** — CSS (`_dialog-ponyfill.scss`), gated by `data-closedby="not-supported"`. Intentionally excludes `backdrop="none"` (there is no backdrop to click).
- **Header request-close button** — `commandForCloseFallback` on the dialog `click` handler.
- **Escape key** — `escapeCloseFallback` on the dialog/drawer `keydown` handler. Guards on `!supportsClosedBy()` **and** `!dialog.matches(':modal')` so modal dialogs keep their native Escape behavior and supporting browsers stay untouched.

During code review, **do not flag the non-modal Escape path as missing** — `escapeCloseFallback` handles it.

#### `commandfor` targets the native `<dialog>`, not the custom-element host (Angular/Stencil)

In the Angular and Stencil outputs the component renders a `display: contents` custom-element host (`<db-dialog>`) around the native `<dialog>`. The consumer `id` prop stays on the **host**, so a consumer must point `commandfor` at the **inner** `<dialog>` id via `propOverrides.id` (`[propOverrides]="{ id: 'my-dialog' }"`), not the host `id` — otherwise `getElementById`/`commandfor` resolves to the host (which precedes the dialog and is not an `HTMLDialogElement`), and the native command is a no-op. The `id` prop is for referencing the component from outside (CSS, `querySelector`). React and Vue have no host, so `id` on the `<dialog>` works directly there. This is documented in `dialog/docs/Angular.md`.

Because a resolved `commandfor` target can therefore be a non-dialog host, `commandForCloseFallback` guards with a `typeof target.requestClose === 'function'` check before treating it as a dialog: it never calls `requestClose()` on the host (would throw) and instead closes the surrounding dialog. During code review, **keep that guard** — dropping it reintroduces the crash. The proper per-output id fix (keeping the consumer `id` off the inner `<dialog>`) is a breaking change deferred to an exclusive branch.

The dialog and drawer differ here, on purpose:

- `DBDialogHeader` / `DBDialogFooter` render their wrappers as neutral `<div>`, **not** `<header>` / `<footer>`. The dialog has no sectioning-content wrapper: its slots sit directly in the `<dialog>`, which is a sectioning _root_ (it scopes the heading outline) but is **not** sectioning content, so a `<header>`/`<footer>` there would still expose a stray page-level `banner` / `contentinfo` landmark. During code review, **do not suggest restoring `<header>`/`<footer>` for the dialog** — the nested `<h2>` carries the heading semantics.
- `DBDrawerHeader` / `DBDrawerFooter` **do** use `<header>` / `<footer>`. The drawer wraps its slots in an `<article>` (`.db-drawer-container`), which **is** sectioning content, so per the HTML spec the header/footer are scoped to the article and get no landmark role — the semantically correct choice. Keep them; do not change them to `<div>` unless the `<article>` wrapper is also removed.

### Want the look of a button but not its box? Extend the placeholders

`set-basic-button` bundles two things: the appearance (border, radius, focus
indicator, typography, variant colours) and the box (`padding`,
`inline-size: fit-content`, `min-block-size`). Take it whole and you get both — which
is right for `DBButton` and `DBCustomButton`, and wrong for a component whose box is
its own, like a square pagination control.

Do **not** nest `DBButton` to borrow the appearance, and do not include the mixin with
the control as a child selector either. Both leave the shared rules in charge of the
box, and they outrank you:

```text
.db-button[data-size="small"]:not([data-no-text="true"])            (0,3,0)
.db-pagination-item > :is(a, button)                                (0,1,1)   loses
```

That is a real bug, not a theoretical one: the small pagination controls rendered
33.8px wide instead of the 24px the concept specifies, because the 12px inline padding
of a small text button won. Beating it needs the competing `:not()` repeated, which
only holds until the shared file changes again.

Instead extend the placeholders you actually want and keep the box local:

```scss
@use "../../styles/internal/button-components";
@use "../../styles/internal/component";

> :is(a, button) {
	@extend %default-interactive-component; // border + radius + focus
	@extend %default-button; // inline-flex, centring, weight
	@extend %db-overwrite-font-size-md;

	block-size: variables.$db-sizing-md; // the box stays yours
	padding: variables.$db-spacing-fixed-2xs;
	text-decoration: none; // for anchor use
}
```

Variant colours come from `%button-outlined-ghost-colors` (ghost/outlined) and a
`background-color` for filled. Placeholders are not namespaced, so `@use`-ing the file
is enough to extend them.

Two things to keep in mind when you do this:

- **Put the state attributes on the wrapper**, not on the control. `data-variant` and
  `data-size` on the `<li>` (or whatever the shell is) means the control needs none,
  and a child a consumer composed is styled from there too — a consumer link used to
  come out with the box but none of the colours, because those hung on a class it did
  not have.
- **`--db-overwrite-cursor` is not optional.** The foundations carry a global
  `:is(a[href], button):not(...):hover` rule that resolves it at (0,3,1). A plain
  `cursor: default` on your control loses to it on hover, so set the custom property
  for the hover state and `cursor` itself for the resting state.

## Shared Props (`src/shared/model.ts`)

Before adding a new prop to a component's `model.ts`, **always check `src/shared/model.ts`** for existing shared types. Key shared types include:

- `GlobalProps` — `children`, `className`, `class`, `id`, `autofocus`, `propOverrides`
- `SemanticProps` — `semantic` (neutral, critical, informational, warning, successful, adaptive)
- `IconProps` / `IconLeadingProps` / `IconTrailingProps` — icon identifiers
- `ShowIconProps` / `ShowIconLeadingProps` / `ShowIconTrailingProps` — icon visibility toggles
- `SpacingProps` / `MarginProps` / `GapSpacingProps` — spacing and gap
- `SizeProps` — `size` (small, medium)
- `MaterialProps` — `material`, `color`, `vibrantContent` and `emphasis`; **required on every component** (see "Every component must expose `material`, `color`, `vibrantContent` and `emphasis`" above).
- `AltStateMaterialProps` — `altStateMaterial`, `altStateColor`, `altStateVibrantContent` (hover and checked / active state) and `altStateEmphasis` (checked / active state only)
- `ShowIndicatorProps` — `showIndicator` (active-item indicator) `AdaptiveDefaultProps` bundles these with the adaptive `size` scale.
- `EmphasisProps` — `emphasis` (weak, strong)
- `OrientationProps` — `orientation` (horizontal, vertical)
- `WidthProps` / `ContainerWidthProps` — width variants
- `FormProps` / `BaseFormProps` / `FormMessageProps` / `FormTextProps` — all form-related props
- `LinkProps` — href, target, rel, referrerPolicy
- `PlacementProps` — popover/tooltip placement
- `PopoverProps` — delay, animation, width
- `TextProps` — `text` as alternative to slot
- `NoTextProps` — `noText` for icon-only variants
- `ActiveProps` — `active` state
- `AlignmentProps` — `alignment` (start, center)
- `OverflowProps` / `WrapProps` — text overflow and wrapping
- Event props: `ClickEventProps`, `InputEventProps`, `ChangeEventProps`, `FocusEventProps`, `ToggleEventProps`, `CloseEventProps`

If a prop is needed by multiple components and does not yet exist in `src/shared/model.ts`, **add it there** and import it in each component's `model.ts`. If an existing component already has a similar prop that should be shared, **move it to `src/shared/model.ts`** and update all affected `model.ts` files (this is a `major` changeset if the prop type changes).

## Build Pipeline: Mitosis Output is Always Regenerated Fresh

The Mitosis CLI **cleans and regenerates** all output files on every build (see [`packages/cli/src/build/build.ts`](https://github.com/BuilderIO/mitosis/blob/main/packages/cli/src/build/build.ts)). The build flow per target is:

1. `clean()` — removes stale output files that no longer have a corresponding source
2. `buildAndOutputComponentFiles()` / `buildAndOutputNonComponentFiles()` — writes fresh files via `outputFile()`, overwriting any existing content

**This means post-build scripts always operate on freshly generated files.** They do NOT need idempotency guards (e.g. "check if content was already appended before appending"). The output directory is never carried over between builds — Mitosis always produces a clean baseline before post-build runs.

When reviewing code that appends or modifies files in `output/*/src/`, do **not** flag missing idempotency checks as a concern. It is a false positive.

## ⚠️ Deprecated: `scripts/post-build/`

The `scripts/post-build/` folder contains post-Mitosis transformations that run after code generation. **This folder is deprecated.**

- Do **not** add new code here
- New transformations must be implemented as Mitosis plugins in `configs/plugins/`
- Existing post-build logic will be migrated to plugins over time (e.g. ESM import extensions were moved to `configs/plugins/esm-extensions.cjs`, Signal Forms transforms to `configs/plugins/angular/signal-forms.cjs`, and the Angular `ControlValueAccessor` to `configs/plugins/angular/control-value-accessor.cjs`)

> Exception: registering a component in `components.ts` is not new logic, it is
> configuration for transformations that already exist. When a component would
> otherwise need a private copy of those transformations as a plugin, prefer the
> registry entry — the Heading family reduced roughly 450 lines of duplicated
> plugin code to about 30 lines of configuration that way. Migrate the
> transformations themselves out of this folder, not individual components into
> parallel implementations.
>
> Note: `scripts/post-build/react.ts` injects a `../../utils/react.js` import with a hardcoded `.js` extension. This runs **after** the `esm-extensions` plugin, so the extension is added manually on purpose. When this injection is migrated to a plugin, the manual `.js` should be removed.
>
> Note: React forwarded refs. `scripts/post-build/react.ts` wraps every component in `forwardRef` and receives the forwarded ref as the second argument `component`. The root ref is generated as
>
> ```tsx
> const _internalRef = useRef<HTMLDivElement | any>(null);
> const _ref = component || _internalRef;
> ```
>
> `useRef` has to run on every render (rules of hooks). Do not shorten this back to `component || useRef(...)`: the `||` skips the hook whenever a ref is forwarded, so a parent switching `ref` between `null` and a ref object changes the hook order and React throws ([#7849](https://github.com/db-ux-design-system/core-web/issues/7849)). Passing `component` as the initial value of `useRef` does not help, the hook call itself is what is skipped. The replacement is `forwardedRefReplacement` and covered by `scripts/post-build/react.spec.ts`.

### Angular form components

Which components take part in Angular forms is configured once, in `configs/plugins/angular/form-components.cjs`. Two plugins read it: `control-value-accessor.cjs` generates the legacy CVA members, `signal-forms.cjs` adds the Signal Forms layer on top. Register a new form component there, not in `scripts/post-build/components.ts`.

The plugin order in `configs/angular/index.cjs` matters — the CVA plugin runs before Signal Forms. Both patch the same `} from "@angular/core";` anchor, so an insertion has to end with a comma to survive the next plugin.

The generated member names are a contract: `select.lite.tsx` calls `this.writeValue?.(…)` and `src/utils/form-components.ts` calls `propagateChange` and `_setModelValue`. Renaming them breaks the component sources, not just the output.

### React `propsPassingFilter` and `default*` props

The `filterPassingProps` utility in `src/utils/react.ts` forwards any prop starting with `default` to the inner DOM element (alongside `data-*`, `aria-*`, `on*`, etc.). This works for standard HTML attributes like `defaultValue`, `defaultChecked`, and `defaultSelected`, but **custom** `default*` props (e.g. `defaultOpen`) must NOT reach the DOM — React will warn about unrecognized attributes.

**When introducing a new prop that starts with `default`:**

1. If it maps to a standard HTML attribute on the target element (e.g. `defaultValue` on `<input>`), no action needed — it passes through correctly.
2. If it is a custom prop (e.g. `defaultOpen` on `<details>`, which only has `open`), add it to the component's `propsPassingFilter` in `scripts/post-build/components.ts` so it gets excluded from the DOM spread.

Alternatively, consider naming the prop without the `default` prefix (e.g. `initialOpen`) to avoid the forwarding issue entirely.

## Changeset Rules

Consumer-facing changes in `packages/components/src` require a changeset. Which packages to list, which bump type to pick, and all exceptions (code-style-only changes, test/showcase-only changes, internal `_`-prefixed state properties) are defined once in the [repo-root `AGENTS.md`](../../AGENTS.md#changesets). That file always applies — do not duplicate its rules here.

Only these package-specific details are added on top:

- **Shared build code** — files that feed several targets (`scripts/post-build/index.ts`, `components.ts`, `configs/mitosis.config.cjs`). The affected targets are readable from the diff itself, no build needed:
    - `components.ts` keys every entry by target: a changed `overwrites.angular` / `config.react` block hits that target only, an `overwrites.global` entry hits all four.
    - `index.ts` and `mitosis.config.cjs` orchestrate all four targets — a change there is all four.
    - For a changed shared helper, grep its callers: whichever of `angular.ts`, `react.ts`, `vue.ts`, `stencil.ts` reaches it defines the list.
    - Files under `showcases/e2e/**` and `examples/interaction.example.lite.tsx` fixtures are test-only and never ship in a published package — no changeset needed for changes confined to those, per the repo-root exceptions.

    Only if that stays inconclusive, verify empirically: regenerate with `pnpm run build` (not `build-outputs`, which does not re-run Mitosis) and diff `output/*/src` against a copy taken before your change — `output/**/src` is git-ignored, so `git diff output/` shows nothing.

- **Examples do not determine bump type** — changes in `src/components/*/examples/` do not inherently require a `minor` bump. The bump type is determined by the underlying change the example demonstrates (e.g. a bug fix with a new regression example is still `patch`; an example for a newly added prop is `minor` because the prop itself is the feature).
