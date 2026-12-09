---
"@db-ux/core-components": minor
---

refactor(DBAccordion): markup changes of the accordion refactoring

- `DBAccordion`: the `ul.db-accordion` gets the new attribute `data-chevron-position` (`start` / `end`), `start` moves the chevron of all its items in front of the header
- `DBAccordionItem`: new header markup inside `summary`: `span.db-accordion-item-header` with an optional start slot, `span.db-accordion-item-header-content` (icons via `data-icon` / `data-icon-trailing`) and an optional end slot
- `DBAccordionItem` with `disabled`: `aria-disabled="true"` and `tabindex="-1"` are also set on the `summary` (`aria-disabled` stays on `details`), and the content `div` gets `inert`
- `DBAccordion` with `items`: the `summary` of each item now always contains `span.db-accordion-item-header > span.db-accordion-item-header-content` instead of a plain text node, also when `headlinePlain` is used; check custom styles that target the summary text directly
