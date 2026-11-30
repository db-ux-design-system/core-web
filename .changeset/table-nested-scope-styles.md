---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBTable): styles of an outer table no longer leak into a nested table

- the variant, divider, sticky header, grid, caption and cell styles are scoped with `@scope (.db-table) to (.db-table)`, so a table inside a cell (e.g. in a drawer opened from a cell) is styled by its own attributes only
- in the list layout of `mobileVariant="list"`, the gap between items in a cell only applies when the cell holds more than one element
