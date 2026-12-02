# DB UX Design System – Generation 3 Core Web

DB UX Design System – Generation 3 Core Web is a monorepo containing CSS/SCSS styles, components, and framework-specific implementations (Angular, React, Vue, Web Components) for the Deutsche Bahn design system.

**Always reference these instructions first and fallback to search or bash commands only when you encounter unexpected information that does not match the info here.**

> **Naming convention:** In human-readable prose and naming, spell out the design-system generation as **"DB UX Design System – Generation 3"** (the current generation) and **"DB UX Design System – Generation 2"** (the previous one, formerly "DB UI"). Do not use the shorthand "v2" / "v3" / "version 2" / "version 3" in prose. On the **first** mention of Generation 2 in a document, add the clarifier **"(aka DB UI)"** once so readers who know the product as "DB UI" recognize the rename; keep later mentions short.
>
> The `v2` / `v3` tokens must be kept unchanged only where they are **not ours to rename**: external URLs, slugs, badge link URLs, semver migration-guide filenames (e.g. `v2.x.x-to-v3.0.0.md`), and third-party Action version references (the tag in `uses: actions/checkout@v3.2.0`, or a `# v3.2.0` comment on a legacy SHA pin). Rewriting those breaks links and tooling.

## Working Effectively

### Required Prerequisites

- **Node.js 26**: Check `.nvmrc` file. Use `node --version` to verify current version.
- **pnpm**: Package manager for dependency management and build scripts.
- **GitHub CLI with the `gh actions-lock` extension** (only needed when changing files in `.github/workflows/` or `.github/actions/`): regenerates the Actions lockfile in the pre-commit hook. Install it with `gh extension install github/gh-actions-lock --pin v0.2.0`. Without it, the hook skips with a warning and CI fixes a stale lockfile.

### Bootstrap and Setup

1. **CRITICAL**: Copy `.env.template` to `.env` and add your email:

    ```bash
    cp .env.template .env
    # Edit .env file: Set COMMIT_MAIL=your.email@example.com
    ```

2. **Install dependencies**:

    ```bash
    pnpm install
    ```

### Build and Test

- **Build core packages**:

    ```bash
    pnpm run build
    ```

    **TIMING**: Takes ~30 seconds. NEVER CANCEL. Set timeout to 120+ seconds.

- **Build all framework outputs**:

    ```bash
    pnpm run build-outputs
    ```

    **TIMING**: Takes ~2 minutes. NEVER CANCEL. Set timeout to 300+ seconds.

- **Run tests**:
    ```bash
    pnpm run test
    ```
    **TIMING**: Takes ~10 seconds. NEVER CANCEL. Set timeout to 60+ seconds.

### Development

- **Start interactive development server**:

    ```bash
    pnpm run dev
    ```

    **Interactive**: Will prompt to select frameworks (angular, react, vue, stencil, etc.). Default selection is react.
    **TIMING**: Takes ~30 seconds to start. Runs on <http://localhost:5173/>

- **Quick start (React showcase)**:

    ```bash
    pnpm run start
    ```

    Same as `pnpm run dev` with React selected, without the prompt.
    **TIMING**: Takes ~30 seconds to start. Runs on <http://localhost:5173/>

- **Start the composition Storybook (documentation of all frameworks)**:
    ```bash
    pnpm --filter composition-storybook run storybook
    ```
    **TIMING**: Takes ~2 minutes to start. NEVER CANCEL. Set timeout to 300+ seconds.
    **ACCESS**: Runs on <http://localhost:6001>. The framework Storybooks are refs; start them with `pnpm --filter <name>-storybook run storybook` to see their pages.

## Validation

### Always Run These Commands Before Committing

```bash
pnpm run build         # Verify core packages build
pnpm run test          # Verify all tests pass, NOTE: May fail for some tests because of a Timeout
pnpm run lint          # NOTE: May fail if Nuxt showcase hasn't been run yet - this is known
pnpm run build-outputs # Verify framework outputs build
```

### Manual Validation Scenarios

**ALWAYS test actual functionality after making changes:**

**Framework-Specific Validation**: Run `pnpm run dev` and select target framework (react, vue, angular), test component integration in selected framework, verify framework-specific showcase builds: `pnpm run build-showcases`

### E2E Testing

Most showcases have a `test:ui` script that opens Playwright in UI mode for local visual testing:

```bash
# Run from the specific showcase directory, e.g.:
cd showcases/react-showcase && pnpm run test:ui
cd showcases/vue-showcase && pnpm run test:ui
cd showcases/angular-showcase && pnpm run test:ui
```

**Do NOT run `pnpm run regenerate:screenshots` locally.** Snapshots are generated automatically in CI/CD.

### Screen Reader Testing

Screen reader tests (NVDA, VoiceOver) live in `showcases/screen-reader/`. See [the screen reader README](showcases/screen-reader/README.md) for the command mapping per screen reader and the pitfalls: a landmark is only named when the cursor enters it from outside, `nextLandmark()` / `previousLandmark()` drive VoiceOver's auto web spots so the destination has to be verified per reader before a hop is shared between both branches, and plain role assertions belong in the aria snapshot tests.

## Changesets

This repository uses [Changesets](https://github.com/changesets/changesets) to manage versioning and changelogs.

### When to Add a Changeset

**Always add a new changeset when making consumer-facing changes inside the following folders:**

> **Only consumer-facing changes need a changeset.** Purely cosmetic changes (formatting, linting fixes, comment rewording, import reordering, renaming internal variables without API impact) and changes to files consumers never receive (`*.spec.tsx`, e2e tests, snapshots, showcases, stories, dependency updates) do not require one. Changesets are only necessary when the change affects logic, styling (SCSS/CSS), public APIs, behavior, or any other aspect that is visible to consumers of the packages.

| Folder                      | Packages to include                                                                                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/components/src`   | `@db-ux/core-components`, `@db-ux/ngx-core-components`, `@db-ux/react-core-components`, `@db-ux/wc-core-components`, `@db-ux/v-core-components`                            |
| `packages/foundations/scss` | `@db-ux/core-foundations`, `@db-ux/core-components`, `@db-ux/ngx-core-components`, `@db-ux/react-core-components`, `@db-ux/wc-core-components`, `@db-ux/v-core-components` |

**Never differentiate by kind of change.** Styling, template, logic or properties — shared component code is always listed for the whole row. Do not weigh up whether a change is "visible enough" for a framework consumer.

Two reasons: the framework packages ship the `@db-ux/core-components` and `@db-ux/core-foundations` styles as a dependency, so consumers who reference only a framework package never read the CSS packages' changelogs. And there is no reliable "internal only" markup change — someone styling `db-input` with `label + input` is broken the moment the `<input>` moves inside the `<label>`, so an Angular user needs that entry as much as a CSS user does. Informing everyone costs one extra changelog line; guessing wrong costs a consumer a silent breakage.

**A package's published artifacts are not the criterion.** `@db-ux/core-components` ships compiled CSS only, no templates — and is still listed for template changes, because its consumers write the component HTML themselves (copied from the "view code" output of our Storybook stories) and have nothing in their build that would flag drifted markup. Judge by "who needs to know", not by which files land in the tarball.

**Scope the packages to what is actually affected.** The table above lists the _maximum_ set per row, because the four JS frameworks are not interchangeable. If a change only touches code that a single target consumes (e.g. `src/utils/react.ts`, `configs/plugins/react/`, `scripts/post-build/react.ts`), include only that framework package. Shared build code counts for every target it feeds, even when the change inside it was written for one of them (`scripts/post-build/index.ts`, `components.ts`, `configs/mitosis.config.cjs`) — list all framework packages whose output changes. See `packages/components/AGENTS.md` for the file-by-file breakdown.

So the only thing that narrows the list is **which targets a file feeds**, never what kind of change it is.

Use the following bump types for changeset entries:

- **`patch`** — for bug fixes that leave the rendered HTML structure intact (see the markup-change rule below — a fix that restructures a component's HTML is `minor`, not `patch`)
- **`minor`** — for new features (e.g. a property in any `model.ts` has been added) or a change to a component's rendered HTML that consumers can observe
- **`major`** — for breaking changes (e.g. a property in any `model.ts` has been removed, renamed, or its type has changed)

**Internal state properties are not breaking changes.** Removing or renaming optional state properties prefixed with `_` (e.g. `_closeTimeoutId?`) from `*DefaultState` types is NOT major. These are internal implementation details — the `_` prefix signals private use, and optional properties cannot cause type errors when removed.

**Changing the inner HTML or JS of a `.lite.tsx` component is not a breaking change, but a visible markup change is at least `minor`.**
The contract we version is the public API of the generated framework and web-component packages — component props (`model.ts`), events, and the custom-element tags/attributes. The internal DOM structure and logic of a component are implementation details in the sense that they do **not** warrant a `major` bump on their own — restructuring the markup, moving elements around, or rewriting internal logic never breaks that versioned contract. But the rendered HTML _is_ observable by consumers: CSS-only consumers style it, and consumers who copied the markup from the Patternhub examples or a Storybook "view code" output depend on its structure. So bump as follows:

- **`major`** only when the public API itself changes — a prop/event removed, renamed, or retyped in `model.ts`, or a changed custom-element tag/attribute — regardless of how small the template change looks.
- **`minor`** when the change alters the rendered HTML a consumer can observe (elements, classes, attributes, or their nesting moved), **or** when a prop is added. A markup restructure is `minor` even when it is motivated by a bug fix, because a CSS-only consumer can still be broken by the moved structure.
- **`patch`** only for a fix that leaves the rendered HTML structure intact (logic-only change, or a style/value fix).

**When a change modifies the rendered HTML of a component, summarize the markup changes in a separated changeset for `@db-ux/core-components` node package** so CSS-only consumers and anyone who copied the markup from a Storybook "view code" output know what moved — even when the bump itself is only `patch` or `minor`. Keep the summary focused on the elements, classes, and attributes that actually changed.

**Write any further information after the initial one-liner summary as a flat bullet list, never a Markdown table or multi-paragraph prose.** The custom changelog formatter (`scripts/github/changesets/create-changelog.js`) turns the changeset body into list items: the first line becomes the top-level entry, and **every** subsequent non-empty line becomes its own sub-item at one level of nesting (rendered as four spaces by prettier). A table's rows and its `| --- |` separator each become a separate broken bullet, and a hard-wrapped paragraph is split into one sub-item per source line. So:

- Keep the first line as the conventional-commit summary (`type(scope): description`).
- Put each distinct point on a **single, non-wrapped line**. Both plain-prose lines and a Markdown bullet list (lines starting with `-` / `*` / `+`) are accepted and render identically as four-space list sub-items — the formatter strips any leading marker, so you never get the deeper eight-space code-style indentation. Prefer the bullet-list form; it is the most readable in the raw changeset. Phrase a "before -> after" change inline per bullet (e.g. "the clear button is now `<button class="db-custom-select-clear">` (previously positioned over the field)") instead of in table columns.
- **Never hard-wrap a single point across multiple lines.** The formatter cannot tell a wrapped sentence from two separate points, so each physical line becomes its own sub-item. Keep one point on one line, however long — let your editor soft-wrap it.
- Verify the rendered result with `pnpm run ci:version`, inspect the generated `CHANGELOG.md`, then revert the version bump (`git checkout -- .` / restore the consumed changeset) before committing.

### How to Add a Changeset

Run the following command and follow the interactive prompts:

```bash
pnpm exec changeset
```

- Select the affected packages (see table above).
- Choose `patch` (fix), `minor` (feature), or `major` (breaking change) as the bump type.
- Write a short description of the change.

Alternatively, you can manually create a changeset file in `.changeset/` with a unique name (e.g. `.changeset/my-change.md`) with the packages listed in the YAML frontmatter and the description afterwards.

### Changeset Description Format

The changeset description **must** follow the same conventional prefix style used for git commits (`<type>: <short description>`). Common prefixes (compare to our [conventions](docs/conventions.md)):

- `feat:` — new feature
- `fix:` — bug fix
- `refactor:` — code restructuring without behavior change
- `docs:` — documentation changes

Adding the component name (or an alternative phrase in the case of a differently scoped PR) as context in brackets after the prefix (syntax: `type(scope): description`) helps users to quickly skim through our information and its clusters.

**Examples:**

```markdown
---
"@db-ux/core-components": minor
---

feat(DBButton): add `size` property
```

```markdown
---
"@db-ux/core-components": patch
---

fix: resolve incorrect focus ring color in high-contrast mode
```

```markdown
---
"@db-ux/core-components": major
---

refactor: rename `colour` property to `color` across all components
```

### Migration Guides for Major Changes

Most `major` changeset entries indicate a breaking change that requires consumers to update their code. In these cases, **always create or update a migration guide** in `docs/migration/`.

- Use the naming convention `vX.x.x-to-vY.0.0.md` (e.g. `v4.x.x-to-v5.0.0.md`).
- If a migration guide for the upcoming major version (determined by the current `version` e.g. in `packages/foundations/package.json`) already exists, append your breaking change to it.
- If none exists yet, create one following the structure of existing guides (see `docs/migration/` for examples).
- Each breaking change entry should have a heading describing what changed and a brief explanation of how to migrate. A table of changed properties could help our users to understand the necessary changes easier than a thousand words.
- **When creating a new migration guide file**, also add it to the migration index list in `README.md` (under "In between DB UX Design System Core versions") so consumers can discover it. Insert it at the top of the list following the existing format.
- **PR labeling:** If the GitHub MCP is available, add the `Breaking Change` label to the pull request. If the MCP is not available, inform the developer to add the `Breaking Change` label manually.

## Common Tasks

### Working with Components

- **Generate new component**: `pnpm run generate:component`
- **Component build location**: `packages/components/build/`
- **Framework outputs**: `output/react/`, `output/vue/`, `output/angular/`, `output/stencil/`
- **Attribute pass-through**: All `data-*` and `aria-*` attributes are automatically forwarded to the element with the `_ref` on it (the component's root or primary element). **Do not create typed props for standard HTML attributes like `aria-label`, `aria-labelledby`, `aria-describedby`, etc.** — they work out of the box in the React, Angular and Web Components outputs.
    - **Exception – Vue:** the Vue output relies on Vue's default fallthrough attributes, which land on the component's root element. Where the root is not the `_ref` element (e.g. the wrapper `div` of `DBInput`, `DBSelect`, `DBCheckbox`), `aria-*`/`data-*` do not reach the native element.
    - React keeps foundation attributes (`data-density`, `data-color`, `data-icon-variant`, …) on the component root via `getRootProps` (see `rootProps` in `packages/components/scripts/post-build/react.ts`).
    - Angular/Stencil never forward `data-density`. The table sub-components forward only on mount and do not observe later host changes (see `configs/plugins/attribute-passing/index.cjs`).
- **`id` is not forwarded, use `propOverrides.id` on Angular and Web Components**: `enableAttributePassing` moves `data-*` (except `data-density`, see above), `aria-*`, `role`, `title`, `style` and `class` from the custom-element host to the inner element, but never `id`. A consumer-provided `id` on `<db-heading-h-2 id="section">` therefore exists twice in the DOM (host and inner `<h2>`), and `document.getElementById` and fragment navigation (`<a href="#section">`) resolve to the host. The hosts are `display: contents` (always in Angular, in Web Components once `wc-workarounds.css` is loaded), have no layout box, so the browser cannot scroll to them. This is long-standing behavior across all components that render `id`, tracked in [#7729](https://github.com/db-ux-design-system/core-web/issues/7729).
    - **React and Vue** have no custom-element host. `id` is a component prop and is rendered once, on the element the component binds it to. Use `id` there.
    - **Angular and Web Components**: pass the id via `propOverrides` (`PropOverridesType`, currently only `id`, see `packages/components/src/shared/model.ts`) instead of `id`, e.g. `<db-heading-h-2 [propOverrides]="{ id: 'section' }">` (Angular) or `propOverrides={{ id: 'section' }}` / `.propOverrides=${{ id: 'section' }}` (Web Components). The component renders it on the inner element only, so the host stays free of an `id`.
    - **In `.lite.tsx` templates always bind** `id={props.id ?? props.propOverrides?.id}`, or `id={state._id}` when `state._id` is derived from both (`props.id ?? props.propOverrides?.id ?? <fallback>`, as in `DBInput`), never `id={props.id}` alone. Otherwise the workaround does not work for that component.
    - **Examples, showcases and docs** that reference a component id (permalink or skip links, `aria-labelledby` / `aria-describedby`, `label for`) must use `propOverrides={{ id }}` in the shared example. An example is a single `.lite.tsx` compiled to all outputs, so it cannot differ per framework. Otherwise the link silently does nothing on Angular and Web Components.
    - The `propOverrides` property is documented in the generated properties tables like any other global prop, mention it when you describe an `id` in docs or migration notes (e.g. `docs/migration/db-ui/component-migration.md`).
    - Components that derive an internal `_id` without a consumer `id` keep working, only the consumer-provided value is affected.

### Working with Figma Code Connect

- **Full guide**: See ["How to Connect Figma Components" documentation](packages/components/docs/how-to-figma-connect.md) for setup, property types, and publishing.
- **Generate Figma files** (must run before updating snapshots): `pnpm --filter=@db-ux/core-components run generate:figma`
- **Update snapshots** after any change to `.figma.ts` or `.figma.lite.tsx` files, first regenerate the Figma outputs, then update the snapshots for all three frameworks:
    ```bash
    pnpm --filter=@db-ux/core-components run generate:figma
    pnpm --filter=react-figma run test:update
    pnpm --filter=angular-figma run test:update
    pnpm --filter=vue-figma run test:update
    ```
- **Run Figma tests**: `pnpm --filter=react-figma --filter=angular-figma --filter=vue-figma run test`

### Working with Styles

- **Foundation styles**: `packages/foundations/`
- **Component styles**: `packages/components/src/styles/`
- **Build artifacts**: `packages/foundations/build/` and `packages/components/build/`

### Where documentation lives

The documentation is split between two places. They replace the former Patternhub; its old URLs redirect to the Storybook or the platform (`storybooks/_shared/patternhub-redirects.ts`).

| Place                                                                              | Content                                                                                                                                                                                                                                                                                            | Language, versions                  |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| **Storybook** (generated from this repository)                                     | Everything technical: properties and attributes, examples with "Show code", a Getting Started entry page per framework, technical accessibility behaviour, migration, technical Foundations pages, the test table                                                                                  | English only, versioned per release |
| **[Design System Platform](https://design-system.deutschebahn.com/documentation)** | Everything about content and design: guidelines with Do and Don't examples, when to use a component, the playground, design topics, the Learn articles (setup incl. installation, styles and DB Theme, example projects and guides such as router links, form validation, testing, own components) | German and English, current version |

Rules:

- **Technical → Storybook, content → Platform.** If a text explains how to use a component in code, it belongs in Storybook. If it explains when or why to use it, it belongs on the platform.
- **One source per content.** Storybook pages are generated from files in this repository (`docs/*.md` of a component, `packages/foundations/docs/`, `packages/components/docs/`, the example stories). Edit the source, never the generated page. The generators and their sources are listed in `storybooks/_shared/overview/README.md`.
- **Link, don't copy.** Storybook links to the platform guidelines, the platform links to the Storybook overview of each framework. Do not repeat content of the other place.
- **Versions only in Storybook.** The platform describes the current release; older versions are reachable through the version dropdown of the composition Storybook.
- **Setup and guides across components → Learn on the platform.** How-tos that are not tied to one component are Learn articles on the platform, also when they are technical: the setup per framework (installation, styles, DB Theme) and guides such as router links, form validation, testing your application, own components and backdrops. Storybook only links them, its Getting Started pages contain no setup steps.
- **Foundations: reference in Storybook, implementation in Learn.** `packages/foundations/docs/*.md` is the reference (tokens, classes, variants of a version) and stays the source for the Foundations pages in Storybook and for the MCP server.
  How to implement a topic (colors and modes, density, font sizes, spacing, icons, browsers, editor and build) is a Learn article on the platform; each Foundations page links it (`learn` in `storybooks/_shared/foundations/pages.ts`). When a foundation feature changes, update both. The platform article is the source. `packages/components/docs/router-usage.md`, `creating-custom-components.md`, `Validation.md`, `Backdrop.md` and `docs/how-to-test-with-db-ux-components.md` only remain for the Patternhub until it is shut down – change the Learn article instead.

### Key Repository Locations

```text
├── packages/
│   ├── foundations/        # Base CSS/SCSS styles and design tokens
│   ├── components/         # Component CSS and build definitions
│   ├── migration/          # Migration utilities between versions
│   └── stylelint/          # DB UX Design System Stylelint plugin for QS
├── output/                 # Framework-specific generated code
│   ├── angular/            # Angular components (@db-ux/ngx-core-components)
│   ├── react/              # React components (@db-ux/react-core-components)
│   ├── vue/                # Vue 3 components (@db-ux/v-core-components)
│   └── stencil/            # Web Components (@db-ux/wc-core-components)
├── showcases/              # Example applications for each framework
└── docs/                   # Documentation files
```

### Package Scripts Reference

```bash
# Development
pnpm run dev                 # Interactive dev server (framework selection)
pnpm run start              # Quick start: React showcase (dev without the prompt)

# Building
pnpm run build              # Build core packages (~30 seconds)
pnpm run build-outputs      # Build all framework outputs (~2 minutes)
pnpm run build-showcases    # Build example applications

# Testing & Quality
pnpm run test               # Run test suite (~10 seconds)
pnpm run lint               # Run all linters (known issue: may fail if Nuxt showcase hasn't been run yet; see "Known Issues and Workarounds" below)
# Utilities
pnpm run clean              # Clean build artifacts
pnpm run generate:component # Generate new component scaffolding
```

### Knip: `@public` / `@internal` export tagging

Knip reports unused exports unless they carry a `@public` JSDoc tag. When adding new exports to published packages (`packages/components`, `packages/foundations`, `packages/vite-plugin`, etc.), tag them:

- **`@public`** — intentional public API for consumers. Knip ignores these.
- **`@internal`** or untagged — internal helpers. Knip reports these if unused.

```ts
/** @public */
export function myPublicUtility() {
	/* ... */
}
```

See `docs/conventions.md` for the full convention.

## Known Issues and Workarounds

### Installation Issues

- **chromedriver fails**: Use `pnpm install --ignore-scripts` - this is expected in restricted network environments
- **Font decoding fails**: Expected with placeholder credentials - does not affect basic development

### Build Issues

- **Nuxt-related linting failures**: May fail if Nuxt showcase hasn't been run yet (requires `showcases/nuxt-showcase/.nuxt/tsconfig.json` to be generated)
- **Stencil warnings**: Component prop name conflicts are expected and documented

### Type-incompatible duplicate dependencies

Some packages (notably PostCSS) ship breaking `.d.ts` changes in patch releases, causing TypeScript build failures when pnpm resolves two different patches. See `docs/dependency-update-strategy.md` § "Resolving type-incompatible duplicate dependencies" for the diagnosis and fix pattern (catalog + override).

### Git hook issues

**Husky blocking git commit**: To prevent Husky blocking commits due to missing `COMMIT_MAIL` within `.env` file, just add `--no-verify` to your `git commit` command:

```bash
git commit -m "Your commit message" --no-verify
```

### Network Restrictions

- **Asset downloads**: DB Theme assets require valid credentials from Deutsche Bahn Marketing Portal

## Development Workflows

If possible, start by writing a test that you could use to verify your solution, as well as we could use for ongoing regression testing throughout the product's development.

### Adding a New Component

1. `pnpm run generate:component` - Follow interactive prompts
2. Implement component in `packages/components/src/components/[name]/`
3. Build and test: `pnpm run build && pnpm run test`
4. Generate framework outputs: `pnpm run build-outputs`
5. Test in development server: `pnpm run dev`

### Modifying Existing Components

1. Make changes in `packages/components/src/components/[name]/`
2. Update examples in `packages/components/src/components/[name]/examples/`; showcase files are generated from these and must not be edited manually.
3. **Always run**: `pnpm run build && pnpm run dev`
4. **Manual validation**: Test component behavior in browser
5. **Before committing**: `pnpm run test && pnpm run build-outputs`

### Debugging Build Issues

1. **Check Node.js version**: Must be v26 (see `.nvmrc`)
2. **Clean rebuild**: `pnpm run clean && pnpm run build`
3. **Check dependencies**: `pnpm install --ignore-scripts`
4. **Isolate issue**: Build individual packages using workspace commands

Remember: This is a design system used by Deutsche Bahn applications. Always ensure changes maintain accessibility, consistency, and brand compliance.

## General code styles and approaches

### Preserve comments during refactoring

When refactoring or restructuring code, **always migrate existing comments** to their new location. Do not silently drop comments — they document intent, workarounds, and context that is hard to reconstruct. If a comment no longer applies after the refactoring, explicitly remove it with a note in the commit message explaining why.

### Multi-line comments use block syntax

In **SCSS and TS/TSX**, a comment that spans more than one line **must** use the block form `/* ... */`, not stacked single-line `//` comments. Single-line `//` is fine for a one-line comment. This keeps multi-line notes as one unit (and in `.lite.tsx` avoids the Mitosis pitfall where stacked `//` lines collapse onto one line — see the Mitosis Limitations section in `packages/components/AGENTS.md`).

```scss
// single line is fine

/*
 * More than one line -> block comment.
 */
```

### Fenced code blocks require a language

Every fenced code block (` ``` `) **must** specify a language identifier (MD040). Use `text` for plain output, error messages, or terminal logs that have no specific syntax.

### Shift-left: HTML → CSS → JS

Always prioritise native HTML/CSS over JavaScript. Use JavaScript only as a polyfill for features or parts of features that are not yet supported, or for bugs related to these features, based on the project's [Browserslist](.browserslistrc). Remove it once support lands. If a native HTML/CSS feature could replace existing JavaScript logic, but lacks full browser support, suggest this to the developer and ask whether they want to adopt it as a progressive enhancement (with no JavaScript fallback) or implement a temporary polyfill. See [Shift-left: HTML → CSS → JS documentation](docs/shift-left-web-development.md) for the full rationale and examples.

### HTML is for structure, not styling

Markup must describe the **structure and semantics** of the content, never its appearance. Do not add inline `style` attributes, presentational utility classes (values whose name describes a visual effect, e.g. `mt-4`, `text-red`, `flex-center`), or elements and wrappers whose only purpose is to achieve a visual effect; handle styling in CSS instead. Choose elements for their meaning (e.g. a heading because it _is_ a heading, not because it renders large and bold), and reach for CSS (layout, spacing, pseudo-elements, pseudo-classes, etc.) rather than extra `<div>`/`<span>` wrappers or presentational markup. This keeps the DOM semantic, accessible, maintainable and themeable.

A stable, semantic class used as a **stylesheet hook** is allowed and often required; e.g. `button.lite.tsx` carries `db-button` so `button.scss` can select it. The test is the name: a selector that targets what the element _is_ or its state (the `db-button` hook, `button[data-variant="brand"]`, `.db-input input:user-invalid`) is fine; a class that names how it should _look_ is not. Prefer such a hook over a brittle structural selector.

This rule carries extra weight for the Mitosis components in `packages/components`: a component's `.lite.tsx` template is compiled to the HTML every consumer copies, and a purely presentational wrapper also has to survive four framework outputs and the `display: contents` custom-element hosts, where an unnecessary wrapper misbehaves. Reach for the component's `.scss` (`:has()`, pseudo-elements, etc.) instead.

### No literal non-ASCII characters in SCSS

Sass emits `@charset "UTF-8"` whenever it encounters **any** non-ASCII byte in a `.scss` file — this includes comments, not just property values. Characters like `→`, `•`, ` `, or `–` anywhere in the file (even inside `//` or `/* */` comments) trigger the charset marker, which causes downstream BOM-conversion issues.

**Rules:**

- **Never use literal non-ASCII characters in `.scss` files** — not in values, not in comments, nowhere.
- In comments, use ASCII alternatives (e.g. `->` instead of `→`).
- In CSS values, use hex escape sequences (e.g. `"\2022"` for `•`, `"\a0"` for non-breaking space).
- If the value must remain unresolved by Sass (Sass resolves `"\2022"` back to a literal `•` during compilation), place it in a **plain `.css` file** that is `@import`-ed or `@use`-ed — Sass passes plain CSS through without interpreting escape sequences.

See [`packages/foundations/scss/defaults/non-ascii-tokens.css`](packages/foundations/scss/defaults/non-ascii-tokens.css) for the canonical example and [PR #7526](https://github.com/db-ux-design-system/core-web/pull/7526) for background.

### Dependency pinning and package execution

All npm dependencies are pinned to **exact versions** (no `^` or `~` ranges) for supply-chain security, reproducibility, and deterministic builds. See `docs/dependency-update-strategy.md` for the full rationale.

**Always use `pnpm exec` to run CLI tools** — never `npx` or `pnpm dlx`:

| Command           | Behavior                                                              | Allowed |
| ----------------- | --------------------------------------------------------------------- | ------- |
| `pnpm exec <bin>` | Runs only from locally installed, pinned packages                     | ✅ Yes  |
| `pnpm dlx <pkg>`  | Fetches latest from registry and executes (equivalent to `npx --yes`) | ❌ No   |
| `npx <bin>`       | May fetch latest from registry if not installed locally               | ❌ No   |

`pnpm dlx` and `npx` bypass the lockfile and execute unreviewed code from the registry, defeating the purpose of pinning.

**Dependabot grouping:** When adding related dependencies (same org, main package + plugins, or tightly coupled sets), add a `groups:` entry in `.github/dependabot.yml`. See `docs/dependency-update-strategy.md` § "Dependabot grouping" for details and examples.

### `bin` entries in package.json

The `bin` field keys should be explicit, plain command names — **prefer a short, unambiguous name over a scoped key like `@db-ux/...`**. While npm and pnpm will normalize a scoped key to its basename (e.g. `@db-ux/agent-cli` → `agent-cli`) when creating the symlink in `node_modules/.bin/`, relying on this implicit normalization makes the intended executable name less obvious and harder to discover. Use an explicit key so the command name is clear from reading `package.json` alone.

```jsonc
// ✅ Preferred — explicit, discoverable command name
"bin": { "db-ux-agent-cli": "build/index.js" }
"bin": { "db-ux-mcp-server": "./dist/index.js" }

// ⚠️ Avoid — relies on implicit basename normalization
"bin": { "@db-ux/agent-cli": "build/index.js" }
```

### TypeScript execution

Node.js 26 supports running TypeScript files directly. **Prefer `node <file>.ts` over `tsx <file>.ts`** for executing TypeScript scripts. This removes the need for `tsx` as a dev dependency and keeps the toolchain minimal.

```bash
# ✅ Preferred
node scripts/my-script.ts

# ❌ Avoid
pnpm exec tsx scripts/my-script.ts
```

### GitHub Actions / Pipelines

- Use `!cancelled()` instead of `always()` for controlling the step execution in GitHub Actions. This ensures that steps are skipped if the workflow run has been cancelled, preventing unnecessary execution and resource usage.
- **Pin third-party Actions via the lockfile, not inline SHAs.** Onboarded workflows reference Actions by **tag** (e.g. `actions/checkout@v7.0.1`); the commit each tag resolves to is recorded in [`.github/workflows/actions.lock`](.github/workflows/actions.lock) and enforced at job start, so a moved tag cannot change what runs.
    - After adding, changing, or removing an Action reference, regenerate the lockfile with `gh actions-lock` and commit it alongside the workflow change. The self-healing validation step verifies (and, if stale, regenerates) it in CI.
    - Do **not** rewrite existing tag references to inline SHAs — the lockfile already provides the immutability guarantee, so doing so only causes churn against it. Pre-existing inline SHA pins may stay as they are.
    - Dependabot keeps both the tags and their lockfile entries up to date. See `docs/dependency-update-strategy.md` for the full rationale.
- **Reference our own actions and reusable workflows with the self-repository `$/` syntax** (e.g. `uses: $/.github/actions/pnpm-cache`, `uses: $/.github/workflows/00-init.yml`), which is GitHubs new recommended way of how to reference same repository actions from workflows.

## Additional Resources

- `packages/agent-cli/AGENTS.md` — CLI tool for generating AI agent instructions
- `packages/components/AGENTS.md` — component authoring, Mitosis, package-specific changeset notes
- `packages/foundations/AGENTS.md` — design tokens, assets, SCSS structure
- `packages/postcss-plugin/AGENTS.md` — PostCSS flatten plugin
- `packages/stylelint/AGENTS.md` — Stylelint plugin rules
- `packages/vite-plugin/AGENTS.md` — Vite plugin for optimized CSS
- `packages/eslint-plugin/AGENTS.md` — ESLint plugin rule development
- `packages/mcp-server/AGENTS.md` — MCP server development

**Keep package-level `AGENTS.md` files up to date.** When making changes inside a `packages/*` folder that affect architecture, structure, workflows, or conventions (e.g. adding a new plugin system, deprecating a pattern, introducing a new shared abstraction), update the corresponding `AGENTS.md` in that package as part of the same commit.

**Do not duplicate this file in package-level `AGENTS.md`.** This root file is read for every task, so repo-wide rules (changesets, commit and PR workflow, code style) belong here only. A package `AGENTS.md` covers what is specific to that package and links back here for the shared rules — duplicated rules drift apart and then contradict each other.

## Kiro Steering Files

Manual-inclusion steering files for specialized workflows. Activate in Kiro chat with `#<name>`:

| Steering             | File                                  | Purpose                                                                                                    |
| -------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `#code-review`       | `.kiro/steering/code-review.md`       | Perform a PR code review using GitHub MCP tools (checkout branch, gather context, review, submit feedback) |
| `#pre-commit-review` | `.kiro/steering/pre-commit-review.md` | Self-review checklist before committing and pushing to a new branch                                        |
| `#issue-triage`      | `.kiro/steering/issue-triage.md`      | Triage issues: validate template, label, set priority/effort, post AI summary, batch-process new issues    |

### Kiro File Includes and Linting

Kiro steering files support including external files via `#[[file:<relative_path>]]`. Because this syntax starts with `#` followed by a non-space character, markdownlint flags it as **MD018** (no space after hash on atx-style heading) and Prettier may reformat it. Wrap every Kiro include with lint-suppression comments:

```markdown
<!-- markdownlint-disable MD018 --><!-- prettier-ignore -->

#[[file]]

<!-- markdownlint-enable MD018 -->
```

Always add these comments when creating or editing a `#[[file:...]]` include in any Markdown file.

---

## Pull Request Workflow

When an agent completes a task and commits + pushes to a branch, it **must** follow this workflow:

### 1. Scope Guard — keep the PR focused (run before every commit)

**Run this check automatically as the first step of every commit.** Its goal is to keep a PR strictly limited to its linked issue and to prevent feature creep. Do not skip it, even for small changes.

#### 1.1 Scope analysis

- Determine the linked issue: read it from the branch name, a `resolves #<n>` reference in the PR body/commit, or ask the developer if it cannot be inferred. If the work is genuinely issue-less (e.g. a small chore), treat the task description the developer gave as the scope.
- Compare the full working-tree diff — staged, unstaged, and relevant untracked files (`git status`, `git diff`, `git diff --staged`) — against that scope.
- Classify every change as **in-scope** (required to resolve the issue) or **out-of-scope** (unrelated refactors, drive-by fixes, reformatting of otherwise-untouched files, changes in unrelated packages/components, dependency bumps not needed by the fix, etc.).
- **Generated/expected artifacts count as in-scope** when they are the direct consequence of an in-scope source change: framework outputs (`output/*`), generated showcase files, Playwright snapshots, `pnpm-lock.yaml` updates caused by an in-scope manifest change, and a matching changeset. Do not flag these as feature creep.

#### 1.2 Isolation & proposal

- If everything is in scope, continue with the normal commit workflow below.
- If out-of-scope changes are found, **do not block or silently drop them.** Instead, list the affected files/code blocks and ask the developer, e.g.:
    > "These changes don't appear to belong to the core issue (`#<n>`): `<file/…>`. Should I move them to a separate branch and open a dedicated PR for them?"
- **Wait for an explicit decision. Never commit, push, or extract without the developer's go** (this also satisfies the repo's "commit only on request" rule).

#### 1.3 Automatic extraction (only after approval)

When the developer agrees, extract the out-of-scope changes into their own branch/PR:

1. **Preserve** the out-of-scope changes — `git stash push -- <files…>` (or record the diff / note the commit hashes) so they are not lost.
2. **Branch from the up-to-date target branch** (usually `main`), using `-` as separator (never `/`, it breaks preview URLs):

    ```bash
    git checkout main && git pull --ff-only
    git checkout -b chore-extract-<topic>
    ```

3. **Apply, commit & push** only the extracted changes:
    - restore the stash / re-apply the diff, then stage precisely those files (`git add <files…>`)
    - `git commit -m "<type>: <short description>" -m "<what changed and why>"` (add `--no-verify` if Husky blocks on a missing `.env`)
    - **add a changeset** if the extracted changes touch `packages/components/src` (SCSS/CSS) or `packages/foundations/scss` **and** affect logic, styling, or public APIs — not for code-style-only changes (see "Changesets")
    - `git push origin chore-extract-<topic>`
4. **Open a new PR** via `gh pr create` (or the GitHub MCP) using `.github/PULL_REQUEST_TEMPLATE.md` as the body; link the related issue if one exists.
5. **Clean up the original branch** so the current PR stays focused:
    - `git checkout <original-branch>`
    - revert the extracted changes there, e.g. `git restore --source=main --staged --worktree <files…>` (or `git checkout main -- <files…>`)
    - re-run the Scope Guard to confirm the diff is now scope-clean, then commit the cleanup and push

#### 1.4 Verify both branches

After an extraction, run the relevant checks (`pnpm run build`, `pnpm run test`, `pnpm run lint`) on **both** the original and the extracted branch so neither is left in a broken state.

### 2. Pre-commit Checklist

Before committing, go through every item in `.github/PULL_REQUEST_TEMPLATE.md` and verify it applies to your changes. Do not commit if any applicable item is unresolved.

### 3. Commit & Push

```bash
git add .
git commit -m "<type>: <short description>" -m "<summary of what changed and why>"
git push origin <branch-name>
```

> Branch names must use `-` as separator (e.g. `feat-my-feature`, `fix-button-style`). Never use `/` — it breaks preview URLs.
>
> The second `-m` is the commit body. Always include a concise summary of **what** was changed and **why**. This is used as the PR description.
>
> If Husky blocks the commit due to a missing `.env`, add `--no-verify` (see "Git hook issues" above).

### 4. PR Description

When opening a pull request, use `.github/PULL_REQUEST_TEMPLATE.md` as the PR body. Fill in the `Proposed changes` section with a concise summary of:

- **What** was changed and **why**
- The linked issue number (if applicable)
- Any notable decisions or trade-offs made

Check every checklist item that applies to the changes made.

**Example:**

```markdown
## Proposed changes

Adds `no-missing-label` ESLint rule for `DBInput` that reports when the `label` prop is missing.
Covers React, Angular, and Vue. Includes unit tests and README documentation.

resolves #123
```
