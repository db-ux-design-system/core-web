---
"@db-ux/core-eslint-plugin": patch
---

fix(eslint-plugin): keep autofixes from writing broken markup

- `prefer-icon-attribute` and `badge-corner-placement-rules` no longer replace a bound value (`icon={icon}`, `text={count}`) with the text `__DYNAMIC__`
- `link-external-security`, `badge-corner-placement-rules`, `badge-no-inline-in-interactive` and `prefer-icon-attribute` no longer add an attribute that the element already has
- autofixes in Angular templates insert the attribute at the end of the start tag when an attribute value contains `>`, e.g. `[disabled]="count > 3"`
- `badge-corner-placement-rules` no longer reports a bound `text` as too long, because its length is unknown
