---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBDialogHeader, DBDrawerHeader, DBBreadcrumb, DBCustomSelect, DBControlPanelNavigationItemGroup): use repeated icon-button tooltip text as its accessible label (`aria-labelledby`) instead of repeating the same text as an accessible description (`aria-describedby`)
