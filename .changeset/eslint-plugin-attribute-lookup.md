---
"@db-ux/core-eslint-plugin": patch
---

fix(eslint-plugin): find camelCase attributes in Vue templates and click handlers in Angular and Vue

- static camelCase attributes such as `closeButtonText="Close"` or `referrerPolicy="no-referrer"` are no longer reported as missing in Vue templates, and rules that depend on one (e.g. `noText`) now run for it
- the autofix of `button-type-required` adds `type="button"` instead of `type="submit"` to buttons with `(click)` (Angular) or `@click` / `v-on:click` / `:onClick` (Vue)
