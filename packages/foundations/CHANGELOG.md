# @db-ux/core-foundations

## 6.8.0

No changes in this release.

## 6.7.0

No changes in this release.

## 6.6.0

### Minor Changes

- feat: position floating elements with CSS Anchor Positioning and show them in the top layer (Popover API) - [see commit c4e536b](https://github.com/db-ux-design-system/core-web/commit/c4e536b41cc0afad25e64ae2682231534b030bdc):

    - Affects DBPopover, DBTooltip, DBCustomSelect (dropdown) and the first level of the DBControlPanelNavigationItemGroup popover menus
    - The JavaScript positioning is only used as a fallback if the browser does not support `position-anchor` (the last of the used anchor positioning features, which implies `position-area`, `anchor-name` and `anchor-scope`)
    - While a DBPopover, DBTooltip or DBCustomSelect dropdown is open, the floating element gets `popover="manual"` and is rendered in the top layer, so it is no longer clipped by `overflow` of ancestors
    - The floating elements are anchored via `anchor-name: --db-anchor` and `anchor-scope: --db-anchor` on the trigger (`.db-popover`, `[data-has-tooltip]`, the custom select `details`, the group expand button)
    - With anchor positioning, closed DBPopover and DBTooltip elements are `display: none` (previously `visibility: hidden` only) and use `position: fixed`. Custom rules which show them by only setting `visibility` no longer work, and code which measures a closed element gets a size of 0, so measurements have to wait until the element is open
    - `forceAbsolute` has no effect while the browser positions the element, because an absolutely positioned element would make its trigger the containing block and invalidate the anchor
    - The browser positions the element in the top layer only if it supports anchor positioning and the Popover API, otherwise the JavaScript fallback positions it in the regular layer
    - The `data-corrected-placement` attribute is still set to the side the browser flipped the element to
    - The `popover-animation` keyframes keep `pointer-events: none` until the end, so a floating element sliding in over its trigger can't catch the pointer and close/reopen endlessly
    - The anchored placement of a custom select dropdown is read from `data-placement` on the root `.db-custom-select`
    - A tooltip which is positioned by the browser gets the inline custom properties `--db-tooltip-arrow-inline-start` and `--db-tooltip-arrow-block-start`, and a floating element taller than the viewport gets the inline styles `overflow` and `max-block-size`
    - Without JavaScript the hover bridge (`::before`) of a floating element spans the gap on both sides of its axis, so the pointer can still reach a tooltip which the browser flipped. The arrow of a CSS-only tooltip still follows the requested `data-placement`

## 6.5.0

No changes in this release.

## 6.4.1

No changes in this release.

## 6.4.0

### Minor Changes

- feat(layout): make the tablet and desktop breakpoints customizable - [see commit 78559f9](https://github.com/db-ux-design-system/core-web/commit/78559f9147423b1a243f3470f7868d0722496cf0):

    - a single inheriting band token, `--db-breakpoint` (`"mobile"` / `"tablet"` / `"desktop"`), drives the layout switch; foundations resolve it from the viewport with two default media queries (tablet from `48em`/768px, desktop from `64em`/1024px) set on `:root` and `:host`
    - non-deprecated components now switch via a container style query against `--db-breakpoint` instead of a fixed media query: `DBShell`, `DBControlPanelDesktop/Mobile/FlatIcon` and `DBControlPanelNavigation` switch at desktop; `DBBreadcrumb`, `DBPagination`, `DBFooterMeta`, `DBCustomSelect`, `DBPopover` and `DBTooltip` switch at the breakpoint matching their existing behavior
    - a consumer moves a switch point by RE-DECLARING `--db-breakpoint` at any scope - their own `@media` on `:root`, `body` or a wrapper, or via JS - not by a length value; a style query reads an ancestor, so the override just needs to sit on an ancestor of the component
    - set `--db-breakpoint: "mobile"` unconditionally to force the mobile layout on any viewport ("force mobile"), or `"desktop"` to force desktop - the force-mobile / force-desktop escape hatch
    - the `DBShell`/`DBControlPanel` default switch is now `md` (1024px), aligned with `DBHeader` (was `sm`/768px); to restore the old 768px switch, add a consumer `@media (width >= 48em) { :root { --db-breakpoint: "desktop"; } }`
    - the deprecated `DBPage`, `DBHeader`, `DBNavigation` and `DBNavigationItem` keep the old media-query mechanism (and `forceMobile`) unchanged
    - styling-only, no rendered HTML changed, but CSS-only consumers pinned to the 768px switch should review the new default

## 6.3.2

### Patch Changes

- docs: link the documentation in the IDE and the type descriptions to Storybook and the Design System Platform instead of the Patternhub - [see commit ead9061](https://github.com/db-ux-design-system/core-web/commit/ead9061209323b4282b04c11a28328956c49252e):

    - `web-types.json` of the Web Components: every element links to its overview page in the Web Components Storybook, parts to their section on the page of the main component
    - `icon` properties: the icons overview on the Design System Platform
    - `@db-ux/core-foundations` README: the CSS, SCSS and Tailwind sections of the README itself

## 6.3.1

No changes in this release.

## 6.3.0

### Patch Changes

- fix(icons): only generate the icon-font sizes that are actually used - [see commit 7f66983](https://github.com/db-ux-design-system/core-web/commit/7f669837a91e84d719ef16439abc7634dc592633):

    - the icon-font build now passes the new `sizes` option of `@db-ux/icon-font-tools`, so it only generates the six weights that `scss/icons/relative.scss` loads (16, 20, 24, 32, 48, 64) plus the base `default` / `filled` folder
    - the unused `all` output folder and the never-referenced `_12`, `_14` and `_28` folders (both variants) are no longer generated or shipped, shrinking the published `@db-ux/core-foundations` assets
    - no consumer-facing output change: every `@font-face` and `data-icon-weight` rule and every font folder a consumer actually loads is unchanged; weights like 28, 40, 80, 96 and 120 keep rounding to the nearest generated weight at runtime as before

## 6.2.1

No changes in this release.

## 6.2.0

No changes in this release.

## 6.1.1

No changes in this release.

## 6.1.0

### Minor Changes

- fix(foundations): resolve assets in `relative.css` from the package root - [see commit 1ef7e4a](https://github.com/db-ux-design-system/core-web/commit/1ef7e4a5bce0ffadbe56c186bc561cf69aaa8b41):

    - The default asset path in `theme/relative.css`, `fonts/relative.css` and `icons/relative.css` changes from `../../assets/` to `../../../assets/`. The CSS now finds fonts and icon fonts directly in the package, e.g. when loaded from a CDN.
    - **Action required** if you copy `build/styles/` and `assets/` side by side into your `public` folder: keep the package structure (`build/styles/` next to `assets/`) or override `$icons-path`, `$fonts-path` and `$images-path`.

## 6.0.1

No changes in this release.

## 6.0.0

### Major Changes

- refactor(DBHeading): strip block spacing by default, remove `alignment` and `paragraphSpacing`, rename `size` to `visualSize` - [see commit 56cf6f9](https://github.com/db-ux-design-system/core-web/commit/56cf6f9ae9dba4d8e17c1f84d6deae994260c619):

    - Block-level text elements (`h1`-`h6`, `p`) no longer carry a `margin-block` by default. Set `data-text-spacing="true"` on an ancestor or on the element itself to add the spacing (`calc(1lh / 2)`, derived from each element's own line height) back. The Heading `paragraphSpacing` and `alignment` properties were removed, and `size` was renamed to `visualSize`.

- feat(DBStack): `overflow: auto` removed - a stack no longer scrolls - [see commit 6da172d](https://github.com/db-ux-design-system/core-web/commit/6da172d5ff05cd3c44b93c430c77664b43d25a5f):

    - It clipped the focus ring of its children. Content that does not fit is now visible outside the
    - stack instead of being scrollable; set `overflow` on the stack yourself if you relied on it.
    - `wrap` keeps the scroll container, since wrapped items overflow by design.
    - New `data-focus-container` / `.db-focus-container` helper reserves the room a focus ring needs
    - inside any clipping container, for the cases where that combination is needed. It owns the
    - padding and margin of the element it sits on, so it belongs on a container that brings no
    - spacing of its own.

### Minor Changes

- feat(DBBreadcrumb): add breadcrumb (`DBBreadcrumb`, `DBBreadcrumbItem` and `DBBreadcrumbPopoverItem`) components with truncation - [see commit 592bf6a](https://github.com/db-ux-design-system/core-web/commit/592bf6aebb76bc58e9f8e05daf5d5f7bb04330de):

    - Supports composition (slotted items) and options API (`items`), `size` and `separator` variants, disabled and icon-only (`noText`) items, automatic collapsing, and manual truncation via `DBBreadcrumbPopoverItem` which reveals the hidden items in a popover. Also refactors `DBAccordion` to reuse the shared `parseItems` utility.

## 5.7.1

### Patch Changes

- fix(icons): make `data-icon-variant="filled"` work in themed projects - [see commit cab6ff5](https://github.com/db-ux-design-system/core-web/commit/cab6ff57916d5b986ef9ac6d39357494be9797b4):

    - The generic `default` / `filled` variant names were only emitted in the foundations theme CSS and hard-coded the whitelabel `db-ux-*` font families. Themed projects load `@db-ux/db-theme` instead of the foundations theme CSS, so the selectors never shipped and `data-icon-variant="filled"` silently fell back to the default icon font. The mapping now lives in the always-loaded defaults bundle and resolves through the themeable `--db-icon-<variant>-font-family` custom property.

## 5.7.0

### Patch Changes

- fix(icons): prevent layout shift while the icon font is loading in webkit - [see commit 6fba5a6](https://github.com/db-ux-design-system/core-web/commit/6fba5a6b128e5de8f98d84862a97c44490112a89)

## 5.6.2

No changes in this release.

## 5.6.1

No changes in this release.

## 5.6.0

### Minor Changes

- feat(DBLoadingIndicator): add component to handle spinners, progress-bars etc. - [see commit a0f37cf](https://github.com/db-ux-design-system/core-web/commit/a0f37cf3531b94ace8be6bd606a08de2d7ee5f35)

## 5.5.0

No changes in this release.

## 5.4.0

No changes in this release.

## 5.3.0

### Minor Changes

- feat: add logo token variables - [see commit eafd85b](https://github.com/db-ux-design-system/core-web/commit/eafd85bc0d1692e9124a7599fe1397f9ff68a759):
    - Providing `--db-logo-url`, `--db-logo-aspect-ratio`, `--db-logo-url-short`, and `--db-logo-aspect-ratio-short` tokens.

## 5.2.1

_version bump_

## 5.2.0

### Minor Changes

- refactor(SASS): expose the headline level mapping as `fonts.$headlines` - [see commit dfa8e2c](https://github.com/db-ux-design-system/core-web/commit/dfa8e2cf7c05d7bc42782a38b1eb3d65d971e156):

    - The default visual size per semantic level moves from
    - `defaults/default-fonts.scss` into the new non-emitting partial
    - `fonts/_headline-levels.scss`, so `defaults/default-fonts.scss` and the Heading
    - component styles share one source of truth. The emitted CSS is unchanged.

## 5.1.6

_version bump_

## 5.1.5

_version bump_

## 5.1.4

### Patch Changes

- fix: prevent Sass from emitting `@charset` in published SCSS output for non-ASCII characters, which causes problems e.g. in Next.js - [see commit cefb202](https://github.com/db-ux-design-system/core-web/commit/cefb20259dc650d478e9a58f67e4f46051ee46e3)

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

_version bump_

## 5.0.2

_version bump_

## 5.0.1

_version bump_

## 5.0.0

We're providing a [migration guide for all 4.x to 5.0.0](https://github.com/db-ux-design-system/core-web/blob/main/docs/migration/v4.x.x-to-v5.0.0.md) changes.

### Major Changes

- refactor: remove default `margin-inline` from `[data-icon]` pseudo-elements in favor of `gap` - [see commit 635f4b7](https://github.com/db-ux-design-system/core-web/commit/635f4b7ff6ce2aa9341932cb0b8a9c8657ed1ade)

### Patch Changes

- refactor: we're not assigning our CSS Custom Properties to the `:host` selector anymore, but only `:root`, which even also covers `:host`, as the ShadowRoot boundary doesn't block the CSS cascade. - [see commit b6f0600](https://github.com/db-ux-design-system/core-web/commit/b6f06000c5f23ba10c324f93faae8fb7cc4fe33d)

## 4.14.0

### Minor Changes

- refactor: consolidate floating component listeners into shared abstractions - [see commit de676fe](https://github.com/db-ux-design-system/core-web/commit/de676fe17e8a8157acd2e574fcea28ab6022389c)

### Patch Changes

- fix: allow overriding font-weight on `text-body-*` / `text-head-*` Tailwind utilities - [see commit 771da1a](https://github.com/db-ux-design-system/core-web/commit/771da1aead25ba11a3aff37b7a578edeecf54605):

    - The typography utilities applied the `font` shorthand, which reset `font-weight` to its initial value and made utilities like `font-bold` ineffective. The utilities now re-apply `font-weight` via Tailwind's `--tw-font-weight` variable, keeping the token's natural weight as the default while allowing independent overrides.

## 4.13.0

### Patch Changes

- fix: add missing `@property --db-screen-lg` - [see commit 43c450e](https://github.com/db-ux-design-system/core-web/commit/43c450e0a731b85f59ae22efd029ceb435bdeca4)

## 4.12.1

_version bump_

## 4.12.0

_version bump_

## 4.11.1

_version bump_

## 4.11.0

### Minor Changes

- feat: add DBTable, DBTableHead, DBTableBody, DBTableFooter, DBTableRow, DBTableHeaderCell, and DBTableDataCell components - [see commit f64b6e0](https://github.com/db-ux-design-system/core-web/commit/f64b6e0f4b36ea4987c1d9ac7a0328bf317cdcad)

## 4.10.2

### Patch Changes

- refactor: replaced external fallback icon font as inline base64 to ensure it loads with CSS even when the font file cannot be fetched, preventing layout shifts. - [see commit 8a6b622](https://github.com/db-ux-design-system/core-web/commit/8a6b622179dfd3fc61cecd149cd3b61a40147f92)

- fix: ensure that the icon fallback is displayed as a rectangle - [see commit 6ebc636](https://github.com/db-ux-design-system/core-web/commit/6ebc6361f06fbb44476435b1f011def97318d586)

## 4.10.1

### Patch Changes

- refactor: simplify cursor-pointer SCSS mixin for inputs and fix tab-item hover/active states - [see commit 17af11f](https://github.com/db-ux-design-system/core-web/commit/17af11fb67c478534e3ee8ec44d8b3cc36623c11)

## 4.10.0

_version bump_

## 4.9.1

### Patch Changes

- fix: correct default relative asset base for fonts/icons in `build/styles/theme/relative.css` and other `*relative.css` files - [see commit f465d98](https://github.com/db-ux-design-system/core-web/commit/f465d98c2c091dfe8d9f8f1f461d8073c52a5f15)

## 4.9.0

_version bump_

## 4.8.0

_version bump_

## 4.7.3

### Patch Changes

- fix: `meta[name="color-scheme"]` HTML tag support - [see commit b23c57b](https://github.com/db-ux-design-system/core-web/commit/b23c57b9f735a88ceb4308f2d1bcf38092f50786)

## 4.7.2

_version bump_

## 4.7.1

_version bump_

## 4.7.0

_version bump_

## 4.6.1

_version bump_

## 4.6.0

### Minor Changes

- refactor: exclude whitelabel-theme from default bundle to reduce size and to align with "how to import a theme" - [see commit f272967](https://github.com/db-ux-design-system/core-web/commit/f272967acb7a37dc9b07d9786134e437b284e9b6)

### Patch Changes

- fix: issue with tailwind duplicating some classes by using `@theme` inline - [see commit 92de4e6](https://github.com/db-ux-design-system/core-web/commit/92de4e6e5fdad3be5629d7457944d3b9b7396cf4)

## 4.5.4

### Patch Changes

- fix: adjusted `@media` queries (removed `screen` from combined queries) to avoid broken layouts when printing - [see commit 0960eb6](https://github.com/db-ux-design-system/core-web/commit/0960eb6f9223fe23bdaac0de685cf7aa5eb7654e)

## 4.5.3

_version bump_

## 4.5.2

_version bump_

## 4.5.1

### Patch Changes

- fix: issue with hover state when using DBPopover/Tooltip with animation - [see commit bc4801b](https://github.com/db-ux-design-system/core-web/commit/bc4801bf0b32d5dc4fd8e29626a6122e34fb6ada)

## 4.5.0

_version bump_

## 4.4.3

_version bump_

## 4.4.2

_version bump_

## 4.4.1

### Patch Changes

- fix: issue with tailwind not reflecting adaptive color changes with `[data-color="xxx"]` - [see commit 936638d](https://github.com/db-ux-design-system/core-web/commit/936638d672bbb6c0f8a0ecf77bf41fafa0e31656)

## 4.4.0

_version bump_

## 4.3.2

_version bump_

## 4.3.1

_version bump_

## 4.3.0

### Minor Changes

- _version bump_ (staying in sync with the Figma library) - [see commit 9e03702](https://github.com/db-ux-design-system/core-web/commit/9e0370266511fa99085ff837e430ad83f28856ec)

## 4.2.6

_version bump_

## 4.2.5

_version bump_

## 4.2.4

### Patch Changes

- refactor(Open Sans): added missing Ukrainian glyph - [see commit d6c15a7](https://github.com/db-ux-design-system/core-web/commit/d6c15a72759ad2c076eb2dc0b4de1e2d75e63a68)

## 4.2.3

### Patch Changes

- fix(SASS): return typed values from scss functions `px-to-rem` and `px-to-em` instead of strings - [see commit e1be60a](https://github.com/db-ux-design-system/core-web/commit/e1be60a871596107d8026390b194f0730c84a8ad)

- refactor(css): replacing slow selector - [see commit 1133c21](https://github.com/db-ux-design-system/core-web/commit/1133c216ab5ec802241c6986fc9287ff22a287b0)

## 4.2.2

_version bump_

## 4.2.1

_version bump_

## 4.2.0

_version bump_

## 4.1.0

_version bump_

## 4.0.4

_version bump_

## 4.0.3

_version bump_

## 4.0.2

### Patch Changes

- chore: update instructions files for better copilot outputs - [see commit e4bc905](https://github.com/db-ux-design-system/core-web/commit/e4bc90508479387371d816d5776f9f568aa5fb82):
    - fix: add some missing variables

- fix(tailwind): add individual color theme files for all color variants - [see commit e8d58bd](https://github.com/db-ux-design-system/core-web/commit/e8d58bde01039a3d233105c2c72efa71c619c4b4):
    - Create separate CSS files for each color
    - Move colors.css to colors/ subdirectory with adaptive theme
    - Add colors/index.css that imports all color variants
    - Update theme/index.css to import from colors/index.css
        - burgundy
        - critical
        - cyan
        - green
        - informational
        - light-green
        - neutral
        - orange
        - pink
        - red
        - successful
        - turquoise
        - violet
        - warning
        - yellow

## 4.0.1

### Patch Changes

- fix: prevent cropped icons in webkit - [see commit 76c3459](https://github.com/db-ux-design-system/core-web/commit/76c3459d8a043f0320ec8d6bc3b520d3f69f055b)

## 4.0.0

_version bump_

## 3.1.20

_version bump_

## 3.1.19

### Patch Changes

- fix: added icon fallback font - [see commit 9643085](https://github.com/db-ux-design-system/core-web/commit/964308522935db01b220c681b47960b8191c74a6)

## 3.1.18

### Patch Changes

- enabled [`@db-ux/agent-cli`](https://www.npmjs.com/package/@db-ux/agent-cli) for every package - [see commit 0233048](https://github.com/db-ux-design-system/core-web/commit/023304869e61f5a506dca66a22d69e5f3d70f4d0):
    - auto-generate/auto-update `.github/copilot-instructions.md`, to ensure GitHub Copilot uses DB UX Components for code generation

## 3.1.17

_version bump_

## 3.1.16

_version bump_

## 3.1.15
