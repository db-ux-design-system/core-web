---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBTable): styles of an outer table no longer leak into a nested table

- the variant, divider, sticky header, grid, caption and cell styles are scoped with `@scope (.db-table) to (.db-table)`, so a table inside a cell (e.g. in a drawer opened from a cell) is styled by its own attributes only
- the column count is detected from the rows of the table itself, the rows of a nested table no longer change the columns of the outer table
- a nested table no longer inherits `--db-table-columns`, `--db-table-columns-size`, `--db-table-grid-template-columns` and the `--db-table-column-size-*` properties of its outer table, set them on the nested table itself
- `@scope` needs Firefox 146 or newer, older browsers don't apply the table styles
- scoped rules win over unscoped rules of the same specificity, so custom styles for table elements (e.g. `.db-table td`) need a higher specificity than before
- in the list layout of `mobileVariant="list"`, the gap between items in a cell only applies when the cell holds more than one element
