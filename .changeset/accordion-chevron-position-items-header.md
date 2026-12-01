---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(DBAccordion): add `chevronPosition` and `header` in `items`

`chevronPosition="start"` on `DBAccordion` moves the chevron of all items in front of the header, keeping its open/close rotation (default: `end`). Objects in `items` accept a `header` with the properties of `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `showIconLeading`, `showIconTrailing`) as replacement for the deprecated `headlinePlain`.
