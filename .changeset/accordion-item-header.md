---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(DBAccordionItemHeader): add accordion item header sub-component

`DBAccordionItemHeader` renders the content of an accordion item's `<summary>` with `iconLeading` / `iconTrailing`, an optional `startSlot` (e.g. icon) and `endSlot` (e.g. badge). `chevronPosition="start"` moves the chevron in front of the header, keeping its open/close rotation. It renders a `<span>`, so only phrasing content is allowed: no headings and no interactive elements.
