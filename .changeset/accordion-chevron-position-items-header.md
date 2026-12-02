---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(DBAccordion): add `chevronPosition` and `header` in `items`

`chevronPosition="start"` on `DBAccordion` moves the chevron of all items in front of the header, keeping its open/close rotation (default: `end`). Objects in `items` accept a `header` with the properties of `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `showIconLeading`, `showIconTrailing`) as replacement for the deprecated `headlinePlain`.

Items passed via `items` now always render a `DBAccordionItemHeader`, also with `headlinePlain`: the summary contains `span.db-accordion-item-header > span.db-accordion-item-header-content` instead of a plain text node. Check custom styles that target the summary text directly.
