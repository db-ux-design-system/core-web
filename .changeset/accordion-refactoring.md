---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(DBAccordion): refactor the accordion header with `DBAccordionItemHeader`, `chevronPosition` and deprecations

- New sub-component `DBAccordionItemHeader` for the content of an item's `<summary>` with `text`, `iconLeading` / `iconTrailing` (+ `showIconLeading` / `showIconTrailing`), an optional `startSlot` (e.g. icon) and `endSlot` (e.g. badge); it renders a `<span>`, so only phrasing content is allowed: no headings and no interactive elements
- `DBAccordionItem`: new `header` slot for `DBAccordionItemHeader`; `headline` and `headlinePlain` still work, but are deprecated and will be removed in the next major version
- `DBAccordion`: new `chevronPosition` (`start` / `end`, default `end`) for all items, the chevron keeps its open/close rotation
- `DBAccordion`: objects in `items` accept a `header` with `text`, `iconLeading`, `iconTrailing`, `showIconLeading` and `showIconTrailing` as replacement for the deprecated `headlinePlain`
- `DBAccordionItem`: `disabled` is deprecated and will be removed in the next major version, because `<summary>` has no native disabled state (keyboard, find in page and `behavior="single"` still toggle the item); don't render content that is not available, or explain inside the item why it isn't
- `DBAccordionItem`: the content padding is `md` on all sides (previously `lg` at the bottom), aligned with Figma
- `DBAccordionItemHeader`: the header text is bold, aligned with Figma (a `DBAccordionItem` using the deprecated `headline` / `headlinePlain` keeps the regular weight; `items` of `DBAccordion` always render the bold header)
- `DBAccordion` with `variant="card"`: an open item shows a border between header and content, aligned with Figma
