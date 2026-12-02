---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBAccordion): parse `initOpenIndex` passed as JSON string

`initOpenIndex` set as an HTML attribute (e.g. `init-open-index="[0, 2]"` on Web Components) was compared character by character and opened wrong items. It now accepts an array or a JSON string, like `items`, so its type is `number[] | string`.
