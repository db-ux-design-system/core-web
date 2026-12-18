---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBDrawer): keep keyboard and screen reader focus out of the content covered by a non-modal drawer

A drawer with `variant="inside"` or `position="absolute"` opens via `show()` (not in the top layer), so the content it covers stayed reachable via the Tab key. While such a drawer is open, the covered content is now made `inert`: the rest of the page for `variant="inside"`, the other content of the parent element for `position="absolute"`. Focus returns to the opener on close. `backdrop="none"` is unchanged and stays a plain non-modal drawer.
