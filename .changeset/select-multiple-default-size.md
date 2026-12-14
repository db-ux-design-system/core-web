---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(DBSelect): set `size="1"` by default when `multiple` is used

- the native `select` now renders `size="1"` for `multiple` selects so it keeps the dropdown display, a custom `size` still overrides it
- browsers that don't support the drop-down display for `multiple` selects yet (currently Firefox, Safari support is in development) render a single-row list box instead
- to keep the previous multi-row list box, set `size` explicitly, e.g. `size={4}` (or `size="4"` for HTML)
