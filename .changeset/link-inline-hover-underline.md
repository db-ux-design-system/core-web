---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(DBLink): hover feedback through the underline

- with adaptive coloring, a link has no underline at rest (all variants); it fades in on hover, and the `inline` variant grows it to twice its thickness (instant with `prefers-reduced-motion: reduce`)
- with adaptive coloring, a link switches to its alt-state text (`--db-alt-state-text-default`, not the `-hovered` text, which is reserved for a hovered background) on hover (default: tinted `informational`, a brand link keeps `primary`); set `altStateColor` to change it
- with adaptive coloring, components with a hovered background (buttons, interactive cards, accordion items, table rows, form fields) also switch their text to `--db-text-hovered`, which only differs from `--db-text-default` with vibrant content
