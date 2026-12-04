---
"@db-ux/core-foundations": minor
---

feat(foundations): add adaptive-coloring styles and tokens

- new `bundle.adaptive.scss` / `bundle.adaptive.css` and `default-root.adaptive.scss` for the adaptive color system
- new `_variables.adaptive.scss` exposing the adaptive `--db-*` tokens as Sass variables (`$db-bg-default|hovered`, `$db-text-default|hovered`, `$db-visual-default|hovered`, `$db-border-default|hovered|decorative`, the `$db-alt-state-*` variants, etc.)
- the disabled tokens as Sass variables: `$db-text-disabled`, `$db-visual-disabled`, `$db-bg-disabled`, `$db-border-disabled` and the `$db-alt-state-*-disabled` variants
- `default-required` split into `default-required.base.scss` plus `default-required.scss`
- new adaptive theme token source `theme/theme.tokens.json`, consumed by `@db-ux/core-theme-tools` to generate `build/styles/theme/whitelabel.adaptive.css`; it maps the semantic colors (`neutral`, `primary`, `informational`, `successful`, `warning`, `critical`) onto its colors, `primary` -> `red`
