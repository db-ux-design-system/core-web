---
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(DBSwitch): associate the switch with its message on first render

- The switch input now receives aria-describedby as soon as the generated message id is available, across the React, Angular, Vue and Web Components outputs.
