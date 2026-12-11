---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBTable): expandable rows keep the table frame and center the summary in the list layout

- the default, `flat` and `zebra` variants draw the inline frame border on rows whose first or last cell holds a `<details>` (that cell is `display: contents` and showed no border)
- with `mobileVariant="list"`, the summary of a collapsed row is centered like the one of an expanded row
