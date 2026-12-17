---
"@db-ux/core-components": major
"@db-ux/ngx-core-components": major
"@db-ux/react-core-components": major
"@db-ux/wc-core-components": major
"@db-ux/v-core-components": major
---

refactor: remove deprecated `absolute`, `relative`, `rollup` and `webpack` style entry points

`@db-ux/core-components/build/styles/{absolute,relative,rollup,webpack}` (`.css` and SCSS) are no longer published. Import `@db-ux/core-components/build/styles/bundle` instead, which these files only forwarded to.
