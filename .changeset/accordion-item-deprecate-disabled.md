---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

refactor(DBAccordionItem): deprecate `disabled`

`<summary>` has no native disabled state, so keyboard, find-in-page and `behavior="single"` still toggle a "disabled" item. Don't render content that is not available, or explain inside the item why it isn't. `disabled` still works, but will be removed in the next major version.
