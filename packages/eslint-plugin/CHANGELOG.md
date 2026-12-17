# @db-ux/core-eslint-plugin

## 6.8.0

No changes in this release.

## 6.7.0

No changes in this release.

## 6.6.0

No changes in this release.

## 6.5.0

No changes in this release.

## 6.4.1

No changes in this release.

## 6.4.0

No changes in this release.

## 6.3.2

No changes in this release.

## 6.3.1

No changes in this release.

## 6.3.0

No changes in this release.

## 6.2.1

### Patch Changes

- fix(sub-component-required-parent): accept `DBDrawerHeader` in the `header` slot of `DBHeader` and `DBControlPanelMobile` - [see commit 63833c5](https://github.com/db-ux-design-system/core-web/commit/63833c58f5ffad89590bf59761e8b79e09555952)

## 6.2.0

No changes in this release.

## 6.1.1

### Patch Changes

- fix(eslint-plugin): correct slot and header detection across React, Vue, and Angular - [see commit cca98ef](https://github.com/db-ux-design-system/core-web/commit/cca98efbb7a3e40ad10841d62392da6151382e5c):

    - React: reject `header={undefined}` and boolean-literal attribute values as empty content, and peel optional chains (`ChainExpression`) and spreads (`SpreadElement`) so the inner expression is evaluated
    - Vue: only accept a slot template whose directly enclosing element is the expected parent, so a sub-component in the slot of an intervening element (e.g. another component, `<transition>` or `<div>`) is still reported
    - Angular: treat `undefined` bindings as statically empty, and traverse `@switch` content via both `groups` (`@angular/compiler` 21.1+) and the legacy `cases` (up to 21.0)

## 6.1.0

### Patch Changes

- fix(select-requires-options): recognize options rendered through control flow, loops and `<optgroup>` - [see commit 28ab4d5](https://github.com/db-ux-design-system/core-web/commit/28ab4d555d2dec0f49f985d566cf141dc9326cd8):

    - `DBSelect` was reported as missing options when its `<option>` elements were not direct children. The rule now also finds options inside Angular `@for`/`@if`/`@switch`, `*ngFor`/`*ngIf` and `ng-container`, Vue `<template v-for>`, React fragments, `&&`/ternary expressions and `.map()`, and inside `<optgroup>` in all frameworks (#7117).

## 6.0.1

No changes in this release.

## 6.0.0

No changes in this release.

## 5.7.1

No changes in this release.

## 5.7.0

No changes in this release.

## 5.6.2

No changes in this release.

## 5.6.1

### Patch Changes

- fix(text-or-children-required): stop requiring content on `DBIcon` - [see commit 6d48a36](https://github.com/db-ux-design-system/core-web/commit/6d48a366bf7078e52e029e73103d686a36198bb8):
    - `DBIcon` renders with `aria-hidden="true"` and `font-size: 0`, so a `text` property or children reach neither screen readers nor sighted users. The rule nevertheless demanded one of them, which forced consumers to write markup that is guaranteed to be inert -- while `aria-label`, the only attribute that could name an icon, did not satisfy it. The rule already treated `DBIcon` as an always-hidden child when computing the accessible name of `DBDialogHeader` / `DBDrawerHeader`; it now applies the same reasoning to the icon itself and no longer reports it.

## 5.6.0

### Minor Changes

- feat: dialog/drawer accessibility rules - [see commit 477e716](https://github.com/db-ux-design-system/core-web/commit/477e71630bee91ab280462857a5921777a02e8fd):
    - New `dialog-header-required` rule (recommended): reports a `DBDialog` whose `header` slot has no `DBDialogHeader`, across React, Angular and Vue. `drawer-header-required` shares the same implementation.
    - `sub-component-required-parent` now covers `DBDialogHeader`/`DBDialogFooter`; `close-button-text-required` and `text-or-children-required` now cover `DBDialogHeader`/`DBDrawerHeader` (a header without an accessible name or close-button label is reported).

### Patch Changes

- fix: reduce false positives in the dialog/drawer accessibility rules - [see commit 477e716](https://github.com/db-ux-design-system/core-web/commit/477e71630bee91ab280462857a5921777a02e8fd):
    - The header/content/close-button rules treat statically unverifiable values (identifiers, calls, JSX spreads, Vue object `v-bind`, dynamic `<template #[slot]>` names, fragments, arrays) as unresolved instead of false-positives, while still reporting statically empty content (`text=""`, `{null}`, `{{ '' }}`, empty fragments/arrays, ...).
    - Handles Angular structural directives / control flow and the Vue parser's `Element`/`Element$1` fallback nodes so valid conditional or fallback-exposed markup is not reported.
    - Rules reference the shared `COMPONENTS` constants instead of hard-coded component names.

## 5.5.0

No changes in this release.

## 5.4.0

No changes in this release.

## 5.3.0

### Minor Changes

- feat: add `control-panel-mobile-burger-menu-label-required` rule to recommended preset, replacing `header-burger-menu-label-required` for the new control-panel architecture - [see commit eafd85b](https://github.com/db-ux-design-system/core-web/commit/eafd85bc0d1692e9124a7599fe1397f9ff68a759):
    - The legacy `header-burger-menu-label-required` rule remains available for consumers still using `DBHeader`.

## 5.2.1

_version bump_

## 5.2.0

### Minor Changes

- feat: add `custom-heading-single-heading` rule for `DBCustomHeading` - [see commit dfa8e2c](https://github.com/db-ux-design-system/core-web/commit/dfa8e2cf7c05d7bc42782a38b1eb3d65d971e156)

## 5.1.6

_version bump_

## 5.1.5

_version bump_

## 5.1.4

_version bump_

## 5.1.3

_version bump_

## 5.1.2

_version bump_

## 5.1.1

_version bump_

## 5.1.0

_version bump_

## 5.0.4

_version bump_

## 5.0.3

### Patch Changes

- fix: autofix for missing "type" prop breaks self-closing elements - [see commit 55fa552](https://github.com/db-ux-design-system/core-web/commit/55fa5522c13accd2bd6d740e7983b88274dfcac7)

## 5.0.2

_version bump_

## 5.0.1

_version bump_

## 5.0.0

### Minor Changes

- feat: add `drawer-header-required` and `sub-component-required-parent` rules to recommended config - [see commit 9189f6c](https://github.com/db-ux-design-system/core-web/commit/9189f6c24cd3a64f072c2f60f8c8127d1ed68c55)

### Patch Changes

- fix: infer rule configs as 'error'/'warn' constants instead of string to prevent type error - [see commit 204c578](https://github.com/db-ux-design-system/core-web/commit/204c578d02efd5e6ec796cffbf08dc3d23ba3580)

## 4.14.0

_version bump_

## 4.13.0

### Minor Changes

- feat: enable Invoker Commands (`command`- and `commandfor`-HTML-attributes) for DBButton - [see commit 00f50c3](https://github.com/db-ux-design-system/core-web/commit/00f50c3fc4508e62f2e30589c00148c54e2fc852)

### Patch Changes

- fix: return `undefined` instead of `null` from `getAttributeValue` when attribute is missing - [see commit 5dca414](https://github.com/db-ux-design-system/core-web/commit/5dca414656a7f1a9f33b0ddd2ce4f82ec93e1028)

## 4.12.1

_version bump_

## 4.12.0

_version bump_

## 4.11.1

_version bump_

## 4.11.0

_version bump_

## 4.10.2

_version bump_

## 4.10.1

_version bump_

## 4.10.0

_version bump_

## 4.9.1

_version bump_

## 4.9.0

_version bump_

## 4.8.0

_version bump_

## 4.7.3

_version bump_

## 4.7.2

_version bump_

## 4.7.1

_version bump_

## 4.7.0

### Patch Changes

- fix(`DBNotification`): `close-button-text-required` rule now only requires `closeButtonText` when `closeable` attribute is set. - [see commit 9ae9216](https://github.com/db-ux-design-system/core-web/commit/9ae92161a6d07c7a7ab80a4af31777a4d35d09be):
    - refactor(`ESLint`): optimize parsing of multiple Angular components.

## 4.6.1

_version bump_

## 4.6.0

_version bump_

## 4.5.4

_version bump_

## 4.5.3

_version bump_

## 4.5.2

_version bump_

## 4.5.1

_version bump_

## 4.5.0

### Patch Changes

- feat: add eslint-plugin `@db-ux/core-eslint-plugin` - [see commit 68b97f1](https://github.com/db-ux-design-system/core-web/commit/68b97f1c349397b5b695cde9504f0d851403a6f5)
