# Component overview pages

`generate-overviews.ts` writes the overview page of a component for every Storybook (React, Angular, Vue, Web Components, HTML) and the "Getting Started" page of every framework Storybook – a short entry page that links the setup articles on the Design System Platform.

The `build` and `storybook` scripts of every framework Storybook run the generator for their own Storybook first (`--storybook <name>`), so the pages are always in sync with their sources. The output is git-ignored. It needs the generated example stories:

```shell
pnpm --filter @db-ux/core-components run generate:stories
pnpm --filter react-storybook run build
```

To generate by hand, e.g. a component that is not rolled out yet:

```shell
node storybooks/_shared/overview/generate-overviews.ts [--storybook react-storybook] [component ...]
```

Without components, the generator writes every main component (`getStructure()` in `meta.ts`, minus `EXCLUDE`); components without examples are skipped with a warning.

What belongs in Storybook and what on the Design System Platform is described in "Where documentation lives" in the root [`AGENTS.md`](../../../AGENTS.md#where-documentation-lives). Each kind of content has one source:

| Content                                                 | Source                                                                                                                                               |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title                                                   | `export default function DB…` in `<component>.lite.tsx`                                                                                              |
| Accessibility review                                    | `storybooks/_shared/overview/accessibility-review.json`                                                                                              |
| Summary, status, link to the guidelines                 | `/api/components.json` of the Design System Platform (see below)                                                                                     |
| Accessibility, migration                                | `packages/components/src/components/<component>/docs/*.md`                                                                                           |
| Adaptive coloring (trigger of the alt state)            | `storybooks/_shared/overview/alt-state-triggers.json`, rules in `packages/components/docs/adaptive-coloring-alt-state.md`                            |
| Usage (the examples; "Show code" includes the imports)  | the generated example stories, `../storybook-config/source-imports.ts`                                                                               |
| Usage notes (e.g. Angular forms, DBDialog return value) | `<component>/docs/<Framework>.md` (`React`, `Angular`, `Vue`, `HTML`, `WebComponents`) without the basic snippets                                    |
| Properties (React, Angular, Vue)                        | Storybook docgen                                                                                                                                     |
| Attributes (HTML, Web Components)                       | `<component>.lite.tsx` and `output/stencil/dist/web-types.json`                                                                                      |
| CSS custom properties                                   | `packages/components/build/components/<component>/<component>.css-properties.json`, from the `@property` rules (see `packages/components/AGENTS.md`) |
| Design guidelines                                       | the Design System Platform, linked                                                                                                                   |

`meta.ts` reads the metadata of a component from these sources. `overrides.json` holds only what has no source in this repository: the main component of a part when the name does not tell it (`partOf`), platform paths that differ from the convention (`platformPath`, `false` for components without a platform page, `platformUrl` for a full URL) and extra packages a component needs (`requires`).

Parts (e.g. `tab-item`, `table-row`) get no page of their own; they are documented on the page of their main component: their examples in "Usage" (`DBTabItem: Behavior`), their properties or attributes as `### DBTabItem` below the table of the main component (anchor `#dbtabitem`, linked from the platform), their migration below `### DBTabItem` in "Migration", and their names in the "Parts" line below the title, so the Storybook search finds the page. A component is a part of another when its name starts with the other name plus `-`, or when it has `partOf`. `node storybooks/_shared/overview/generate-overviews.ts --structure` prints the result.

Summary and status are maintained on the Design System Platform (`description` and `status` in the frontmatter of each component page). The platform publishes them with the URL of each page as `/api/components.json`. The build does not fetch it: it reads the copy `platform-components.json` in this folder (`platform.ts`), so every build of a version gives the same pages, also offline. The build fails when the copy is missing or invalid. A component without an entry gets no summary and no status, and its guidelines link falls back to the URL convention in `meta.ts` and the exceptions in `overrides.json`.

Refresh the copy when summaries, statuses or URLs change on the platform, and commit it:

```shell
node storybooks/_shared/overview/update-platform-components.ts
# from a local platform build
DB_UX_PLATFORM_URL=http://localhost:4329 node storybooks/_shared/overview/update-platform-components.ts
# only compare, fails when the copy is out of date
node storybooks/_shared/overview/update-platform-components.ts --check
```

This runs in the self-healing lint: `pnpm run lint:platform-components` (part of `pnpm run lint`) runs `--check` on every pull request, and the fix refreshes the copy and commits it, like the other self-healing fixes. When the platform is not reachable, the check only warns.

The shared Storybook configuration (theme, light/dark mode, docs page of the example stories, "Show code" imports, head files) lives in `../storybook-config/`. `copy-config.ts` copies it into `.storybook/` of every Storybook on every build and start (git-ignored copies); `.storybook/main.ts` builds the head files from it with `head.ts`.

## Tests

`../tests/` tests the built Storybooks. The pages are discovered from each build's `index.json`, so new components and Foundations pages are tested without changes.

- `docs.spec.ts`: Getting Started, every component overview and every Foundations page (incl. the test table). Checks for uncaught errors, heading levels, internal links and axe (WCAG AA). Overview pages are also checked for their sections, non-empty previews, the guidelines link to the platform (when the component has a platform page), a section with anchor and table for every part, and axe in dark mode.
- `snippets.spec.ts`: expands every "Show code" of the overview pages and compiles the React (tsc), Angular (ngc with `strictTemplates`) and Vue (vue-tsc) snippets. Web Components and HTML snippets are checked for registration and stylesheet.

```shell
pnpm run build-outputs
pnpm run build-storybooks
pnpm run test:storybooks
```

In CI the tests run in `.github/workflows/02-e2e-storybooks.yml`.

## Composition Storybook: Foundations

`../foundations/` generates the Markdown pages of the composition Storybook:

- `generate-foundations.ts` writes the Foundations pages (`packages/foundations/docs/*.md`). Colors, Densities, Font Sizes and Variables end with interactive "Examples" (formerly the Patternhub example pages) from `_storybook/src/foundations-examples/*.stories.tsx`, one canvas per story with its JSDoc comment as description. The guides of the Patternhub ("Misc": router usage, custom components, testing, validation, backdrop) are Learn articles on the Design System Platform. The list is `pages.ts`. Run it when a page is added or renamed; content changes show up without it.
- `generate-test-table.ts` writes `Foundations/Test Table` from the test files in `showcases/` and the accessibility reviews. It runs on every build and start of the composition Storybook, the output is git-ignored.
