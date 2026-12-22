# @db-ux/core-postcss-plugin

PostCSS plugin that flattens DB UX Design System CSS custom properties by resolving `var()`, `@property`, `calc()`, `color-mix()`, and `light-dark()` at build time.

## Key Facts

- **ESM only** (`"type": "module"`)
- Plugins exported: `dbUxFlatten`, `dbUxNest`
- Built with `tsc` to `build/`
- Peer dependency: `postcss ^8.0.0`

## Scripts

```bash
pnpm run build        # Compile TypeScript
pnpm run test         # Run vitest
pnpm run test:update  # Update vitest snapshots
```

## Structure

```text
src/
├── index.ts                    # Barrel export
└── plugins/
    ├── nest/
    │   ├── index.ts            # dbUxNest plugin entry
    │   ├── data.ts             # Types
    │   └── helpers/
    │       ├── selector.ts     # Split selectors into compound selectors
    │       └── render.ts       # Build the nested CSS text
    └── flatten/
        ├── index.ts            # dbUxFlatten plugin entry
        ├── data.ts             # Types and constants
        └── helpers/
            ├── css-parser.ts   # Generic CSS string parsing
            ├── resolve.ts      # var(), calc(), color-mix() resolution
            ├── collect.ts      # PostCSS AST collection (layers, vars, imports)
            └── transform.ts    # transformRoot + collapseLightDark
```

## Key Concepts

- **Static variables**: Only declared in `:root`/`:host` and `@property` — safe to inline
- **Dynamic variables**: Re-declared in class selectors, `@media`, or matching `dynamicPrefixes` (default: `--db-adaptive-*`) — must stay as `var()` references
- **Layer priority**: Detected from `@layer` order declarations and `@import ... layer()` rules — theme values override base values
- **`light-dark()` collapsing**: When both arguments resolve to the same value, the function is collapsed to a single value

## dbUxNest

Rewrites comma separated selector lists as native CSS nesting (`helpers/selector.ts` splits selectors, `helpers/render.ts` builds the nested text). It runs in `OnceExit`, so it sees the comma lists cssnano merged in the same pipeline. Invariants: single selector as parent (specificity unchanged), rules only split in place (cascade unchanged), nested rules and `@keyframes` skipped. `test/nest.spec.ts` flattens the output again and compares it with the input; keep that check when changing the algorithm. Always applied to every CSS file in `packages/components/build/` (`packages/components/postcss.config.cjs`), so the root `build` script builds this package before `@db-ux/core-components`.

## Plugin Options (dbUxFlatten)

| Option             | Default              | Description                                        |
| ------------------ | -------------------- | -------------------------------------------------- |
| `removeAtProperty` | `true`               | Remove `@property` rules after resolving           |
| `removeResolved`   | `true`               | Remove declarations no longer referenced           |
| `dynamicPrefixes`  | `['--db-adaptive-']` | Prefixes always treated as dynamic, never resolved |

## Development Notes

- When adding new resolution logic, add corresponding vitest snapshot tests
- The plugin must handle Angular's file-by-file processing — it cannot assume all CSS is in one file
- Never resolve `--db-adaptive-*` variables — they are runtime-dynamic by design
