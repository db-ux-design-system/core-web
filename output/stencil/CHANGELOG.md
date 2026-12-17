# @db-ux/wc-core-components

## 6.8.0

### Minor Changes

- feat(DBSelect): set `size="1"` by default when `multiple` is used - [see commit 9252ff7](https://github.com/db-ux-design-system/core-web/commit/9252ff7251928adbf3988dd5e0a746d8a84c81f8):

    - the native `select` now renders `size="1"` for `multiple` selects so it keeps the dropdown display, a custom `size` still overrides it
    - browsers that don't support the drop-down display for `multiple` selects yet (currently Firefox, Safari support is in development) render a single-row list box instead
    - to keep the previous multi-row list box, set `size` explicitly, e.g. `size={4}` (or `size="4"` for HTML)

- feat(DBTag): add `propOverrides.removeButton` and `propOverrides.removeButton.tooltip` to customize the remove button (`id`) and its tooltip (e.g. `id`, `emphasis`, `placement`) - [see commit 393e93d](https://github.com/db-ux-design-system/core-web/commit/393e93de5d49a51e1bdbdd25316412fe0ed408d0)

### Patch Changes

- fix(DBSelect, DBInput, DBTextarea, DBCheckbox, DBSwitch, DBCustomSelect): re-read the browser `validationMessage` fallback when `required`, `disabled`, the value or a constraint like `min`/`max`/`pattern` changes at runtime or the user enters a valid value, so a stale message is no longer shown - [see commit 4d5e3d7](https://github.com/db-ux-design-system/core-web/commit/4d5e3d74d33e4d045392ab26c43144443043085e)

## 6.7.0

### Minor Changes

- feat(DBAccordion): refactor the accordion header with `DBAccordionItemHeader`, `chevronPosition` and deprecations - [see commit 3d78452](https://github.com/db-ux-design-system/core-web/commit/3d784527190905b86da2436c7c875090827912f3):

    - New sub-component `DBAccordionItemHeader` for the content of an item's `<summary>` with `text`, `iconLeading` / `iconTrailing` (+ `showIconLeading` / `showIconTrailing`), an optional `startSlot` (e.g. icon) and `endSlot` (e.g. badge); it renders a `<span>`, so only phrasing content is allowed: no headings and no interactive elements
    - `DBAccordionItem`: new `header` slot for `DBAccordionItemHeader`; `headline` and `headlinePlain` still work, but are deprecated and will be removed in the next major version
    - `DBAccordion`: new `chevronPosition` (`start` / `end`, default `end`) for all items, the chevron keeps its open/close rotation
    - `DBAccordion`: objects in `items` accept a `header` with `text`, `iconLeading`, `iconTrailing`, `showIconLeading` and `showIconTrailing` as replacement for the deprecated `headlinePlain`
    - `DBAccordionItem`: `disabled` now also blocks the keyboard, find in page and `initOpenIndex`, not only the mouse; the header is skipped in the tab order, but announced as unavailable; the content is inert
    - `DBAccordionItem`: the content padding is `md` on all sides (previously `lg` at the bottom), aligned with Figma
    - `DBAccordionItemHeader`: the header text is bold, aligned with Figma (a `DBAccordionItem` using the deprecated `headline` / `headlinePlain` keeps the regular weight; `items` of `DBAccordion` always render the bold header)
    - `DBAccordion` with `variant="card"`: an open item shows a border between header and content, aligned with Figma

### Patch Changes

- fix(DBAccordion): parse `initOpenIndex` passed as JSON string - [see commit 3d78452](https://github.com/db-ux-design-system/core-web/commit/3d784527190905b86da2436c7c875090827912f3):

    - `initOpenIndex` set as an HTML attribute (e.g. `init-open-index="[0, 2]"` on Web Components) was compared character by character and opened wrong items. It now accepts an array or a JSON string, like `items`, so its type is `number[] | string`.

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

### Patch Changes

- fix(DBAccordion, DBAccordionItem): keep the open state of `DBAccordionItem` in sync with the native details element - [see commit 5509b72](https://github.com/db-ux-design-system/core-web/commit/5509b7282aadca817b2af91423b1d3c082e723fc):

    - `behavior="single"` and `initOpenIndex` no longer require a second click to open or close an item, the item now follows the native `toggle` event of its `details`
    - `onToggle` of `DBAccordionItem` is now also called when the browser changes the open state: when a sibling of the exclusive group opens, and once on load for items opened by `initOpenIndex`
    - a controlled `DBAccordionItem` (`open` property) has to follow `onToggle`, because the browser can close it natively
    - the exclusive `name` is only set on the `details` of the accordion items, a nested `DBCustomSelect` no longer closes its parent item
    - `initOpenIndex` only counts the `details` of the accordion items, which have to be direct children of `li.db-accordion-item`

- fix(DBCustomButton): icon now matches the button `size` and the brand `variant` color - [see commit e690c0c](https://github.com/db-ux-design-system/core-web/commit/e690c0c1eafa79786deb8076ac00f7b46b97ae1a)

## 6.5.0

### Minor Changes

- feat(DBTable): support expandable rows with `details` and `summary` - [see commit 0a6edf1](https://github.com/db-ux-design-system/core-web/commit/0a6edf193237f97372d1a5c94343a3cf0b166108):

    - put a `<details>` into a cell of an interactive row and mark its `<summary>` with `data-table-row-trigger="true"`, the whole row then toggles the details
    - the opened content spans the full row below the cells, for the default table layout and for `mobileVariant="list"`
    - a `<summary>` with `data-icon="chevron_down"` rotates its icon while the details are open
    - the opened content has the `level-2` background, for `variant="zebra"` it keeps the background color of its own row
    - fix: a `noText` header cell no longer shows up as an empty item in the header row of `mobileVariant="list"`
    - fix: cells of a `noText` column no longer show the header text as visual label in `mobileVariant="list"`

- fix(DBTable): markup changes for `mobileVariant="list"` and expandable rows - [see commit 0a6edf1](https://github.com/db-ux-design-system/core-web/commit/0a6edf193237f97372d1a5c94343a3cf0b166108):

    - cells of a column whose header cell has `data-no-text="true"` no longer get a `data-header` attribute, set `data-header` only for columns with a visible header text
    - expandable row: `<td><details><summary data-table-row-trigger="true">…</summary><div>…</div></details></td>` inside a `<tr>` with `data-interactive="true"`, the cell and the `<details>` get `display: contents`

- feat(stencil): add opt-in `experimentalSlotFixes` build variant - [see commit b32948e](https://github.com/db-ux-design-system/core-web/commit/b32948edd73c7268995cd7815e87157197218dcd):

    - adds a second build produced from `stencil.config.slot-fixes.ts` with Stencil's `extras.experimentalSlotFixes` enabled, shipped under `dist-slot-fixes/` and `bundle-slot-fixes/`
    - new entry points: `@db-ux/wc-core-components/slot-fixes` (loader, needs `@stencil/core`) and `@db-ux/wc-core-components/bundle-slot-fixes` (self-contained)
    - the default entry points (`.`, `./bundle`) are unchanged and do NOT enable the slot fixes, so DOM-walking tooling such as axe-core keeps working
    - use the opt-in variant when a framework reorders, removes or prepends slotted children at runtime and triggers `NotFoundError` or misplaced slotted content (e.g. `db-stack`, `db-accordion`, `db-select`) - see issue #8807

### Patch Changes

- fix(DBPopover): resolve the trigger independently of its child position - [see commit b32948e](https://github.com/db-ux-design-system/core-web/commit/b32948edd73c7268995cd7815e87157197218dcd):

    - `getTrigger` now locates the slotted trigger host via `slot="trigger"` (web components), the `trigger` attribute (Angular), or the first child that is not `.db-popover-content`, instead of assuming it is `children[0]` with at least two children
    - for a custom-element trigger host (e.g. `db-button`), the focusable control is now found with `querySelector` instead of `host.children`, so `aria-haspopup` and `aria-expanded` are still applied when the web-component build relocates slotted nodes
    - fixes the controlled-mode popover trigger losing its `aria-expanded` state under the opt-in `experimentalSlotFixes` web-component build

- fix(DBTable): improve divider rendering for `mobileVariant="list"` - [see commit 19587f4](https://github.com/db-ux-design-system/core-web/commit/19587f46b1e3124283dd0477ed54db2205ee70af):

    - the vertical divider is now drawn by the label (`::before`) of the cell, the cell markup is unchanged
    - a header row with interactive controls stays visible in the list layout
    - a `thead` without controls is now only visually hidden in the list layout
    - the colon after the label is removed, the label is rendered as `attr(data-header)` instead of `attr(data-header) ":"`
    - new custom property `--db-table-mobile-variant-list-grid-columns` (default `40% 1fr`) sets the grid columns of header label and content, e.g. `30% 1fr`
    - the cell padding of the selected `size` is preserved in the list layout

- fix(DBTable): `mobileVariant="list"` no longer applies the spaced styles on wide screens - [see commit 0a6edf1](https://github.com/db-ux-design-system/core-web/commit/0a6edf193237f97372d1a5c94343a3cf0b166108):

    - the row gap, the card border of the rows and the transparent header row of `variant="spaced"` now only apply to `mobileVariant="list"` below the `sm` breakpoint of the table

## 6.4.1

### Patch Changes

- docs: document the CSS custom properties of the components - [see commit 0d3faa8](https://github.com/db-ux-design-system/core-web/commit/0d3faa8483e7e61dbf1d22df04983b9c9c0b7d89):

    - The styling API (CSS custom properties consumers may set) is now registered with `@property` and documented for DBInput, DBSelect, DBCustomSelect, DBTextarea, DBCard, DBPopover, DBTooltip, DBDialog, DBDrawer, DBTable, DBLoadingIndicator, DBCustomSelectDropdown, DBControlPanelBrand, DBControlPanelDesktop and DBShellSubNavigation. Registering changes nothing at runtime: the properties have no `initial-value`, so the existing fallbacks still apply.
    - The build writes the documented properties of a component to `build/components/<name>/<name>.css-properties.json`, shown as "CSS custom properties" on the overview pages in Storybook.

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

- feat(DBTable): add `text` property to DBTableDataCell and DBTableHeaderCell, update cell padding and selected interactive row styling - [see commit e873176](https://github.com/db-ux-design-system/core-web/commit/e873176a18d90fd09dbf357b56daf851c2062d9e):

    - `DBTableDataCell` and `DBTableHeaderCell` gain an optional `text` property as an alternative to the default slot/children, matching the shared `TextProps` used by other components.
    - Markup change: the `<td class="db-table-data-cell">` and `<th class="db-table-header-cell">` render `props.text` when it is set and fall back to their children otherwise, so the two are never rendered together.
    - `DBTableRow` now forwards the `text` property of its `cells` entries to the rendered `DBTableDataCell` / `DBTableHeaderCell`, so the data-driven API renders `text` instead of silently ignoring it.
    - Table cell padding now uses a smaller block value than inline for every size (block is one spacing step below inline): medium (default) `fixed-2xs`/`fixed-xs`, large `fixed-xs`/`fixed-sm`, small and x-small `fixed-3xs`/`fixed-2xs`.
    - A selected interactive row now uses the `level-3` background tokens (default/hovered/pressed) instead of `level-2`, while keeping the informational color context.
    - A selected interactive row now pins its divider `border-color` (row and cells) to the fixed neutral token (`neutral-on-bg-basic-emphasis-60`) so the border stays neutral instead of following the informational color context.

- feat(DBTextarea): add `--db-form-component-min-block-size` styling API - [see commit 7c9b6e7](https://github.com/db-ux-design-system/core-web/commit/7c9b6e7aebf0de7b030afd56dbb1331733231a1e):

    - Set the `--db-form-component-min-block-size` CSS Custom Property on a `.db-textarea` to give its textarea a minimum height, e.g. so a `fieldSizing="content"` textarea reserves room for a number of lines (`4lh`) even when empty or manually shrunk.
    - Accepts any length; defaults to `auto` (no minimum), so the textarea is unchanged when the property is not set. Mirrors the existing `--db-form-component-min-inline-size`.

## 6.3.2

### Patch Changes

- docs: link the documentation in the IDE and the type descriptions to Storybook and the Design System Platform instead of the Patternhub - [see commit ead9061](https://github.com/db-ux-design-system/core-web/commit/ead9061209323b4282b04c11a28328956c49252e):

    - `web-types.json` of the Web Components: every element links to its overview page in the Web Components Storybook, parts to their section on the page of the main component
    - `icon` properties: the icons overview on the Design System Platform
    - `@db-ux/core-foundations` README: the CSS, SCSS and Tailwind sections of the README itself

- fix(DBTable): support more than 20 columns via `--db-table-columns` - [see commit ca3a079](https://github.com/db-ux-design-system/core-web/commit/ca3a0799fbeb59d4f99e4938f7f384c5fc1670b9):

    - The table detects up to 20 columns automatically. Wider tables fell back to a single grid track and stacked every cell. Set the column count with the new `--db-table-columns` custom property, e.g. `--db-table-columns: 25`. For custom tracks, `--db-table-grid-template-columns` now applies to any column count as well. The caption now spans all columns, including custom ones. In browsers with [typed `attr()` support](https://caniuse.com/css3-attr), `colspan` and `rowspan` values above 20 work, too. The column detection also generates less CSS.

## 6.3.1

### Patch Changes

- fix(DBCustomSelect): align form field height of `selectedType="tag"` with the other selected types - [see commit 8a8fce9](https://github.com/db-ux-design-system/core-web/commit/8a8fce99ce9b6a9830edd9eedb8afb06f46ea3ba)
- fix(DBNotification): keep the overlay height unchanged when a timestamp is shown - [see commit d13aa9d](https://github.com/db-ux-design-system/core-web/commit/d13aa9de25147c732e553196330a07c98a47c554)
- fix(attribute passing): remove forwarded `data-*`, `aria-*`, `role`, `title` and `style` attributes from the inner element when a binding removes them from the host (e.g. `[attr.aria-label]="null"`) - [see commit fcc148f](https://github.com/db-ux-design-system/core-web/commit/fcc148fac854866db3eca454237b55fd7aec1df5)

## 6.3.0

### Minor Changes

- fix(DBCustomSelect): stop tag removal from crashing the Web Component - [see commit 53b9283](https://github.com/db-ux-design-system/core-web/commit/53b928369a9e60eb4518a197799d55d7ce148ce0):

    - Removing a selected tag (or clearing all) in a `multiple` + `selected-type="tag"` custom select no longer throws `TypeError: Cannot read properties of null (reading 'nodeType')` / `elm.remove is not a function` in the `@db-ux/wc-core-components` output.
    - Root cause: each selected tag rendered as a `<db-tag>` custom element, a scoped-slot host; removing one from the shrinking tag list crashed Stencil's scoped-slot relocation runtime. The selected tags now render as the CSS-only `db-tag` markup directly, so there is no nested slot host to relocate.
    - Markup change: a selected tag is now `<div class="db-tag" data-emphasis="strong">` containing the label and a `<button class="db-button db-tab-remove-button">` (previously a `<db-tag>` custom element). The remove button keeps its accessible name via the nested label tooltip, unchanged for consumers who style `.db-tag` / `.db-tab-remove-button`.
    - Removing a tag while the dropdown is open no longer closes the dropdown: the remove button's click now stops propagating to the document click listener, which `DBTag` did before but the plain markup did not.

### Patch Changes

- fix(DBDivider): `variant="vertical"` now stretches to the height of its flex or grid container, also with `align-items: center` or `width="full"` - [see commit 980b5be](https://github.com/db-ux-design-system/core-web/commit/980b5be791fba4572038e6ea7e42269e47de6010)

## 6.2.1

### Patch Changes

- fix(DBControlPanelNavigation): update overflow scroll buttons without a fixed delay and when the menu content changes size - [see commit e54e1dd](https://github.com/db-ux-design-system/core-web/commit/e54e1dd7424fabdcf33dc955e531edac1e86a650)
- fix(DBCustomSelect): submit every selected value of a `multiple` custom select, including values preselected via `values`, and clear a `multiple` custom select without initial `values` on form reset instead of keeping the current selection - [see commit 0ff72da](https://github.com/db-ux-design-system/core-web/commit/0ff72da5d361eda02ad83f8dbd2b3a2a088cec1b)
- fix(DBLoadingIndicator): remove stray whitespace and fix spinner size inside buttons - [see commit 7798947](https://github.com/db-ux-design-system/core-web/commit/7798947c65ad499f414c2dc5f59d31f1392832f4):

    - removed the stray inline gap next to the spinner inside a button so it no longer resizes the button
    - removed the stray gap below the progress bar when the label is hidden and no progress text is shown (`data-hide-label="true"` together with `data-show-progress-text="false"` or no progress span)
    - a loading indicator inside a button now always matches the button's icon size (24px, and 20px for `size="small"` buttons) instead of requiring a manual `size="large"`; this overrides an explicit `size` on the indicator and the overlay spinner, so a default-button overlay spinner is now 24px (previously 20px)
    - CSS-only consumers need to add the `db-loading-indicator-progress-text` class to the progress text `<span>` so the gap removal targets it correctly

- fix(DBPagination): make the current page a non-interactive dead end - [see commit f43e369](https://github.com/db-ux-design-system/core-web/commit/f43e369f17b63312c6c2f82c73282be55baaa6ee):

    - A click inside `db-pagination` no longer throws `TypeError: this.isModifiedLinkClick is not a function` in the Web Component output: the capture-phase `click` listener that lost its binding is gone.
    - Instead, the current page control is taken out of play: it renders with `tabindex="-1"` and `pagination-item.scss` sets `pointer-events: none` on the filled control, so a pointer click cannot land on it and there is no link default to cancel.
    - This also fixes a keyboard/screen-reader issue: the current page is no longer a tab stop that announces an actionable control which does nothing, while `aria-current="page"` still marks it as the current page.
    - Because a pointer click can no longer reach the current link instead of being prevented after the fact, a composed router link (React Router `<Link>`, Vue `<RouterLink>`) no longer navigates to the current URL again - the earlier bubble-phase `preventDefault` ran after the router handler and was not seen.
    - Markup change: the current page control (`a`/`button` inside `li[data-variant="filled"]`) now carries `tabindex="-1"`; non-current controls carry no `tabindex`.

- fix(DBTabs): keep the active panel visible while mounting and clean up observers on unmount - [see commit 7a5894d](https://github.com/db-ux-design-system/core-web/commit/7a5894dfa86185d7baa61ca21772b5b4a64fbc1d)

## 6.2.0

### Minor Changes

- feat(DBButton): forward native form submission attributes - [see commit 4e0662c](https://github.com/db-ux-design-system/core-web/commit/4e0662cee7bfe8bfef728fc2d6584032867dc1e5):

    - Adds the native `<button>` form-submission attributes (`formAction`, `formEncType`, `formMethod`, `formNoValidate`, `formTarget`) as properties on `DBButton` and renders them on the inner `<button>`, so a submit button can override its owning `<form>` (most notably `formMethod="dialog"` to close a `<dialog>`). Previously these never reached the native button for the Angular and Web Component outputs, so `<db-button formmethod="dialog">` silently submitted the form normally. Each attribute accepts both the camelCase React DOM spelling and the native lowercase spelling.

- feat(DBControlPanelMobile): expose the drawer header for customization - [see commit b8ec490](https://github.com/db-ux-design-system/core-web/commit/b8ec490fa423889b4140c76ccbf4968a11833946):

    - add `closeButtonText` and `closeButtonId` properties, forwarded to the internal drawer header, so the close button tooltip is configurable (i18n)
    - add a `header` slot that replaces the internal drawer header when `showDrawerHeaderSlot` is set, so action elements or a subtitle can be placed next to the close button (the consumer then provides the close button, e.g. via `DBDrawerHeader`)
    - when `showDrawerHeaderSlot` is not set, the internal drawer header is rendered as before, so existing usage is unchanged

- feat(DBHeader): add `header` slot to replace the internal drawer header - [see commit b8ec490](https://github.com/db-ux-design-system/core-web/commit/b8ec490fa423889b4140c76ccbf4968a11833946):

    - the `header` slot replaces the internal drawer header when `showDrawerHeaderSlot` is set, so action elements or a subtitle can be placed next to the close button (the consumer then provides the close button, e.g. via `DBDrawerHeader`, and `closeButtonId` / `closeButtonText` have no effect)
    - when `showDrawerHeaderSlot` is not set, the internal drawer header is rendered as before, so existing usage is unchanged
    - note: `@db-ux/wc-core-components` strips the internal `db-drawer` from `db-header` (the mobile drawer is handled by `db-shell`), so the `header` slot has no effect there; use `db-control-panel-mobile` for the web-component mobile drawer header

### Patch Changes

- fix(DBSelect): hide placeholder overlay while the dropdown is open - [see commit 35e4713](https://github.com/db-ux-design-system/core-web/commit/35e47134cfc763285735f54f11b5bfb1878f1b9b)

## 6.1.1

### Patch Changes

- fix(DBControlPanel): reveal drilldown sub-navigation on the web component output - [see commit 841ce66](https://github.com/db-ux-design-system/core-web/commit/841ce669f0e2f1892b6e0c7b9b66db921d601673):

    - The previous-level slide-out transform was applied to the whole navigation item group element on the host-wrapped (web component) output, turning it into the open overlay's containing block and dragging the sub-navigation off-screen (sub-items collapsed to zero height).
    - The slide-out now always targets the group's expand button, never the group element that wraps the overlay, so the drilldown overlay stays anchored to the scroll container across all framework outputs.

- fix(DBLoadingIndicator): keep `NodeJS.Timeout` out of the published typings - [see commit 0fb5c8d](https://github.com/db-ux-design-system/core-web/commit/0fb5c8d69db433a9dd6adfdf39994d99633b744a):

    - Type the internal `_timeoutId` state field as `number` instead of `ReturnType<typeof setTimeout>`, which resolved to the Node-only `NodeJS.Timeout` during the Angular output compile and leaked an non-declarable `NodeJS` namespace into `@db-ux/ngx-core-components` typings.
    - Browser-only Angular apps can now import the package without `@types/node` or `skipLibCheck`.

- fix(stencil): emit `onInit` logic as `componentWillLoad` - [see commit 16ac858](https://github.com/db-ux-design-system/core-web/commit/16ac858bb15fbd5e84c1de796ac879a72f19ad92):

    - The Mitosis Stencil generator never read `json.hooks.onInit`, so any logic a component placed in `onInit` was silently dropped from the Web Components output. The Stencil plugin now injects a `componentWillLoad()` method carrying the `onInit` body (the semantic equivalent, running once before the first render), restoring the missing behavior for `DBPage`, `DBControlPanelDesktop`, `DBShell` and `DBShellSubNavigation`.

- fix(DBTabs): wire up and select tabs added at runtime - [see commit b29e435](https://github.com/db-ux-design-system/core-web/commit/b29e435947b736fb108b4ffb77adcfbd9f653591)
- fix: keep passing `data-*`, `aria-*`, `class` and `style` attributes to the inner element after a component has been moved in the DOM - [see commit 39ea2fb](https://github.com/db-ux-design-system/core-web/commit/39ea2fb9de5ef03108e61791c0b6e62d29576a40)

## 6.1.0

### Minor Changes

- fix(DBCustomSelect): remove nested-interactive violation for removable tags - [see commit 57cd3f1](https://github.com/db-ux-design-system/core-web/commit/57cd3f1ef22fd0553bdfaf194a95bcfe0e35142b):

    - The removable tags in `selectedType="tag"` mode no longer render inside the interactive `<summary>`, resolving the `nested-interactive` accessibility violation (WCAG 4.1.2). The public API (props, events, custom-element tags) is unchanged — only the rendered HTML structure moved, so CSS-only consumers who copied the markup should update it:
        - the field box is now a wrapping `<div class="db-custom-select-form-field">` around the `<details>` (previously the `<summary>` carried that class)
        - the toggle is an empty `<summary class="db-custom-select-summary">`, with the selection rendered beside it instead of inside it
        - selected labels now render in `<span class="db-custom-select-label">`
        - tags now render in `<div class="db-custom-select-tags">`
        - the clear button is now `<button class="db-custom-select-clear">` as a flex item inside the field (previously positioned over it)

- feat(DBHeading): allow theme-overridable `fontWeight` values via `OverwriteHeadingFontWeights` - [see commit fe0dbd6](https://github.com/db-ux-design-system/core-web/commit/fe0dbd6b43a51c13b201d6ab362aa47678fda133)
- fix(foundations): resolve assets in `relative.css` from the package root - [see commit 1ef7e4a](https://github.com/db-ux-design-system/core-web/commit/1ef7e4a5bce0ffadbe56c186bc561cf69aaa8b41):

    - The default asset path in `theme/relative.css`, `fonts/relative.css` and `icons/relative.css` changes from `../../assets/` to `../../../assets/`. The CSS now finds fonts and icon fonts directly in the package, e.g. when loaded from a CDN.
    - **Action required** if you copy `build/styles/` and `assets/` side by side into your `public` folder: keep the package structure (`build/styles/` next to `assets/`) or override `$icons-path`, `$fonts-path` and `$images-path`.

## 6.0.1

### Patch Changes

- fix(DBCustomSelect): synchronize values autofilled into the native select - [see commit 6e43646](https://github.com/db-ux-design-system/core-web/commit/6e43646f7d369e91b56162a471ce67d3a8bc4ecf):

    - Browser autofill and password managers write to the hidden backing `<select>` that carries the advertised `autocomplete`. Its `change` handler previously only stopped propagation, so the visible summary, the option states and `onOptionSelected` stayed stale while the submitted form value had already changed - and the next validation run silently overwrote the autofilled value again. The handler now mirrors the native selection back into the component state.

- fix(DBHeader): always report the closed state when the drawer closes - [see commit 4f63880](https://github.com/db-ux-design-system/core-web/commit/4f638806a2955dd95c28690af2cc0da1a8f0bcbe):

    - The drawer's close event was routed through the toggle handler, which derives its value by inverting `drawerOpen`. When the drawer was closed via the state (a navigation item click, or a consumer calling `setDrawerOpen(false)`), the dialog closed only after `drawerOpen` was already `false`, so the inverted value reported "open" and reopened the drawer immediately. `onToggle` now always receives `false` on close.

## 6.0.0

### Major Changes

- feat(DBStack)!: add `width` and `height` properties and remove default `block-size: 100%` - [see commit 5d3c1d2](https://github.com/db-ux-design-system/core-web/commit/5d3c1d2956f3f88c25c67f80970573a4ec018b90):

    - BREAKING CHANGE: `DBStack` no longer forces `block-size: 100%`. The default height is now `auto`, so a stack shrinks around its children instead of stretching to a definite-height parent. Add `height="full"` to any stack that relied on the previous full-height behavior (e.g. column `justifyContent`/`alignment` layouts). See the v5 ➡ v6 migration guide.

- refactor(DBHeading): strip block spacing by default, remove `alignment` and `paragraphSpacing`, rename `size` to `visualSize` - [see commit 56cf6f9](https://github.com/db-ux-design-system/core-web/commit/56cf6f9ae9dba4d8e17c1f84d6deae994260c619):

    - Block-level text elements (`h1`-`h6`, `p`) no longer carry a `margin-block` by default. Set `data-text-spacing="true"` on an ancestor or on the element itself to add the spacing (`calc(1lh / 2)`, derived from each element's own line height) back. The Heading `paragraphSpacing` and `alignment` properties were removed, and `size` was renamed to `visualSize`.

- refactor(DBDialog)!: scope the native `dialog` element styles to the components - [see commit 08dabda](https://github.com/db-ux-design-system/core-web/commit/08dabda8e003c03ffef5b345ab899db183042e33):

    - Breaking change: styling is no longer applied to the bare `dialog` element - only to `.db-dialog` and `.db-drawer`. If you relied on the design system styling native `<dialog>` elements that are not DB components, scope your own styles to those elements. The rendered output of `DBDialog` and `DBDrawer` themselves is unchanged.
    - The `styles/dialog-init` Sass entry point was also removed. If you imported it for its global `dialog` reset, drop the import; if you used its `$backdrop-color-strong` / `$backdrop-color-weak` variables, they moved to the internal `styles/internal/dialog-components` partial (no stability guarantee - prefer defining your own tokens). See the [v5 → v6 migration guide](https://github.com/db-ux-design-system/core-web/blob/main/docs/migration/v5.x.x-to-v6.0.0.md).

- feat(DBStack): `overflow: auto` removed - a stack no longer scrolls - [see commit 6da172d](https://github.com/db-ux-design-system/core-web/commit/6da172d5ff05cd3c44b93c430c77664b43d25a5f):

    - It clipped the focus ring of its children. Content that does not fit is now visible outside the stack instead of being scrollable; set `overflow` on the stack yourself if you relied on it.
      `wrap` keeps the scroll container, since wrapped items overflow by design.
    - New `data-focus-container` / `.db-focus-container` helper reserves the room a focus ring needs inside any clipping container, for the cases where that combination is needed. It owns the padding and margin of the element it sits on, so it belongs on a container that brings no spacing of its own.

### Minor Changes

- feat(DBBreadcrumb): add breadcrumb (`DBBreadcrumb`, `DBBreadcrumbItem` and `DBBreadcrumbPopoverItem`) components with truncation - [see commit 592bf6a](https://github.com/db-ux-design-system/core-web/commit/592bf6aebb76bc58e9f8e05daf5d5f7bb04330de):

    - Supports composition (slotted items) and options API (`items`), `size` and `separator` variants, disabled and icon-only (`noText`) items, automatic collapsing, and manual truncation via `DBBreadcrumbPopoverItem` which reveals the hidden items in a popover. Also refactors `DBAccordion` to reuse the shared `parseItems` utility.

- refactor: remove roundness not controlled by `db-border-radius` variables in preparation for the new DB Theme - [see commit af0901e](https://github.com/db-ux-design-system/core-web/commit/af0901e2d01449b01210bc468e1296d721bc3b0e):

        - `DBTooltip`: drop the hardcoded `border-radius` on the tooltip arrow
        - `DBLoadingIndicator`: remove the rounded line caps (`stroke-linecap: round`) from the circular segment; the segment length is now driven by the true circumference so it still works with a percentage and shows a fixed 25% arc while indeterminate. **Visible change:** the indeterminate arc is now a fixed 25% for both orientations. The horizontal spinner is roughly unchanged, but the vertical spinner's arc grows from about 19% to 25% because the removed round line caps no longer add visual length to the segment.
        - `DBDrawer`: deprecate the `rounded` property (`@deprecated`) and stop setting it internally in `DBHeader` and `DBControlPanelMobile`; the property still works for now. **Visible change:** the `DBHeader` and `DBControlPanelMobile` drawers lose their rounded corners (they no longer pass `rounded` to the drawer). Their corner radius is now governed by the `db-border-radius` tokens from the DB Theme instead of this hardcoded opt-in.

- feat(DBParagraph): add beta Paragraph and TextGroup components - [see commit 600aa2d](https://github.com/db-ux-design-system/core-web/commit/600aa2dc2706f964a0f368bca2286e4f2811ed0f):

    - `DBParagraph` renders a `p` for body copy and takes `size` (`lg`, `md`, `sm`). It has no default, so omitting it inherits from the surrounding typography, which in a default context is the medium step. There is no font-weight property: emphasis belongs to `strong`, and a presentational weight comes from the foundations' `data-font` annotation. Inline text is covered by a plain `span`, there is no component for it.
    - `DBTextGroup` is a separate component in its own folder. It renders a presentational `div` that groups block-level text and takes `alignment` plus `textSpacing`. `textSpacing` renders the foundations' `data-text-spacing` attribute, which gives every `h1`-`h6` and `p` below it half a line height above and below, so plain markup and components share one rhythm. Omitting it inherits from an ancestor, `false` opts out.

## 5.7.1

### Patch Changes

- fix(icons): make `data-icon-variant="filled"` work in themed projects - [see commit cab6ff5](https://github.com/db-ux-design-system/core-web/commit/cab6ff57916d5b986ef9ac6d39357494be9797b4):

    - The generic `default` / `filled` variant names were only emitted in the foundations theme CSS and hard-coded the whitelabel `db-ux-*` font families. Themed projects load `@db-ux/db-theme` instead of the foundations theme CSS, so the selectors never shipped and `data-icon-variant="filled"` silently fell back to the default icon font. The mapping now lives in the always-loaded defaults bundle and resolves through the themeable `--db-icon-<variant>-font-family` custom property.

- fix(DBTag): add accessible text to the removable tag button - [see commit 2956aab](https://github.com/db-ux-design-system/core-web/commit/2956aabbf2926c64d0a6fc7aff52f59e64999ae6):

    - The removable tag button only rendered a `DBTooltip` with the remove label and had no text content of its own, leaving the button without an accessible name. This surfaced on the tags in `DBCustomSelect`. The remove label is now also rendered as the button's text content so the button has a reliable accessible name.

## 5.7.0

### Minor Changes

- refactor(DBSelect): hide the empty option with the native `hidden` attribute - [see commit 6003ff8](https://github.com/db-ux-design-system/core-web/commit/6003ff8c007e6be1e97dcf1be6d1c62fd0c76ec7):

    - The empty option of a `placeholder` or floating label select was hidden through CSS that reacted to `option[data-show-empty-option="false"]` combined with `:has()` and `:open`. It now carries the native `hidden` attribute instead, so the state lives in the markup rather than in a conditional style rule.
    - Consumers who wrote the markup by hand and relied on `data-show-empty-option="false"` being hidden by our stylesheet need to set `hidden` on that option instead.

- feat(DBTooltip): allow customizing the appear delay via `--db-animation-delay` - [see commit 0abcc96](https://github.com/db-ux-design-system/core-web/commit/0abcc96f3920f62918ceec67a35040631cbf807d)

### Patch Changes

- fix(DBPopover): align tooltip and popover gap distance to `sm` - [see commit 014af2c](https://github.com/db-ux-design-system/core-web/commit/014af2cbde7cae2a1a68257c701cc6fb5a17193c):

    - The popover gap distance now matches the tooltip, using `$db-spacing-fixed-sm` for both instead of `$db-spacing-fixed-md` for the popover. This keeps the spacing consistent with the design.

- fix(DBControlPanel): wrap full-width action groups instead of overflowing - [see commit f656073](https://github.com/db-ux-design-system/core-web/commit/f656073957338818d328947c26ed912574cde3ca):

    - Full-width control panel action groups relied on the default `flex-wrap: nowrap`, so their items overflowed horizontally once they ran out of space. `flex-wrap: wrap` now lets them wrap onto the next line in the mobile drawer footer (`.db-control-panel-actions-2`) and in the desktop vertical orientation (`.db-control-panel-actions-1` / `.db-control-panel-actions-2`). The mobile `actions-1` group stays unwrapped because it lives in a `min-content` grid track, and the desktop horizontal orientation is unchanged.

- fix(DBCustomSelect): skip group titles during keyboard navigation on all frameworks - [see commit 130f6dc](https://github.com/db-ux-design-system/core-web/commit/130f6dcddb9ee241edc8c4697ccb2d70d9f45461):

    - Option-group keyboard navigation walked `<li>` siblings, which broke on the Angular and Stencil outputs where every list item is wrapped in a `db-custom-select-list-item` custom-element host and therefore has no sibling `<li>`. Navigation now iterates the flat list of option inputs, so arrow keys skip group titles consistently across React, Vue, Angular and Web Components (#4920).
    - fix(DBDialogHeader): compose dialog aria-labelledby after attribute forwarding
    - `DBDialogHeader` linked the surrounding dialog to its heading via `aria-labelledby` in `onMount`, which on the Angular and Web Component outputs ran before the attribute-passing observer forwarded a consumer `aria-label` / `aria-labelledby` from the `db-dialog` host onto the inner `<dialog>`. The two writes fell out of sync, so the heading token could be clobbered or a stale token could defeat a consumer `aria-label`. The composition is now deferred with `requestAnimationFrame` so it runs after forwarding has landed.

- fix(icons): prevent layout shift while the icon font is loading in webkit - [see commit 6fba5a6](https://github.com/db-ux-design-system/core-web/commit/6fba5a6b128e5de8f98d84862a97c44490112a89)
- fix(DBTabs): no stray vertical scrollbar in the tab list at fractional browser zoom - [see commit 12dcc47](https://github.com/db-ux-design-system/core-web/commit/12dcc474728aff834b9cb7a2130be0183d0ecf81):

    - A vertical tab list nested inside a horizontal `DBTabs` no longer inherits the horizontal list's overflow and is no longer a scroll container, matching a standalone vertical tab list.

## 5.6.2

### Patch Changes

- fix(DBInput): keep a partially typed date that the browser cannot parse - [see commit 4ab2aaa](https://github.com/db-ux-design-system/core-web/commit/4ab2aaa9cc652823f0b467d6d8048b6a48d36748)
- fix(DBControlPanelNavigationItemGroup): correct drilldown and popover z-index layering - [see commit 1e855b9](https://github.com/db-ux-design-system/core-web/commit/1e855b9cc207d82458bb27033f642a79f480b7ee)
- fix(DBShellSubNavigation): keep the left border above the drilldown navigation overlay - [see commit 8992130](https://github.com/db-ux-design-system/core-web/commit/89921307a2f5fe928302d3d9eab0cbc9f11b0c4a)

## 5.6.1

### Patch Changes

- fix(DBControlPanel): open drilldown with a transition instead of a clip-path - [see commit b4165ee](https://github.com/db-ux-design-system/core-web/commit/b4165ee83c5c8ae14bfd3b4755c48d8b99bae1a6):
    - open the navigation drilldown with a transition instead of a `clip-path`
    - pin the drilldown overlay to the scroll viewport so it is not shifted up by an existing scroll offset
    - restore the flat-icon navigation indicator and the drilldown group icons
    - recompute the navigation variant on viewport resize so it no longer sticks to popover after switching from drilldown
    - reduce the navigation item and expand button gap to fix wrong icon spacing
    - move `data-icon` / `data-show-icon` for a navigation item group from the group `<li>` to its expand button (CSS-only consumers who hand-write the markup have to move these attributes onto the `.db-control-panel-navigation-item-group-expand-button`)
- fix(DBPopover): a controlled `open` no longer freezes the page in Angular - [see commit 2f14f69](https://github.com/db-ux-design-system/core-web/commit/2f14f69919bd57853661e90edc8f36915974e306)
- fix(DBFooterMeta): remove double space before the copyright holder in Angular - [see commit bc83f12](https://github.com/db-ux-design-system/core-web/commit/bc83f1280911791ff8c4a7ab611589825109f332):
    - The copyright sign and its non-breaking space were a text node next to the `copyright` interpolation. For Angular that generated `©&nbsp; {{copyright()}}`, and Angular does not collapse whitespace next to a `&nbsp;`, so the Angular output rendered the line about 3px wider than React and Vue. Sign and space are now part of the interpolated expression, so every target renders the same text.
- docs(DBIcon): document that the icon is always decorative - [see commit 6d48a36](https://github.com/db-ux-design-system/core-web/commit/6d48a366bf7078e52e029e73103d686a36198bb8):
    - The usage examples showed `<DBIcon icon="x_placeholder">Icon</DBIcon>`, which suggests the child text is rendered somewhere. It is not: the component renders `aria-hidden="true"` and `font-size: 0`, so `text` and children are hidden both visually and from the accessibility tree, and `role` / `aria-label` on the component have no effect either. The examples now show the icon without content, and a new accessibility page explains how to label an informative icon (named wrapper, the parent component's `icon` property, or the `data-icon` attribute).
- fix(DBShell): stop reserving an empty sub-navigation row on mobile - [see commit bc83f12](https://github.com/db-ux-design-system/core-web/commit/bc83f1280911791ff8c4a7ab611589825109f332):
    - The mobile grid templates declared the `sub-navigation` row unconditionally, while the desktop templates guard it with `:has()`. Without a sub-navigation the empty row captured any unplaced child of `DBShell` -- a `DBFooter` added as a direct child was rendered between the control panel and the content instead of below it. The mobile templates now add the row only when a sub-navigation is present, matching desktop.
    - Also documents the supported composition: a footer belongs in the `endSlot` of `DBShellContent`, not in `DBShell`.
- fix(DBShell): prevent logo position jump between expanded and collapsed state - [see commit 2fe98a8](https://github.com/db-ux-design-system/core-web/commit/2fe98a82a6a52f40f41593bd437945795f30a7b8)
- style(Dialog & Drawer): corrected the headlines `font-family` (regular, instead of heading) - [see commit 2938761](https://github.com/db-ux-design-system/core-web/commit/29387612c7834664dbd93102dc09141c021fa159)

## 5.6.0

### Minor Changes

- feat(DBPagination): add controlled pagination component - [see commit 333d265](https://github.com/db-ux-design-system/core-web/commit/333d265974b64c159e68918d76565ef854f593b5)
- feat(DBDialog): add `DBDialog`, `DBDialogHeader` and `DBDialogFooter` - [see commit 477e716](https://github.com/db-ux-design-system/core-web/commit/477e71630bee91ab280462857a5921777a02e8fd):
    - Based on the native `<dialog>` element, using its centring and top-layer behaviour. Supports `backdrop` (`strong`, `weak`, `none`) and `containerSize` (`small`, `medium`, `large`, `full`).
    - Open/close declaratively via `open`, natively via Invoker Commands (`command`/`commandfor`) or `<form method="dialog">`; reports `onClose` and `onCancel`.
    - `DBDialogHeader` provides the heading, `startSlot`/`endSlot` and the close button, and composes the dialog's `aria-labelledby` (appending its heading id, preserving a consumer value; a consumer `aria-label` still wins). `DBDialogFooter` holds the actions.
    - Adjust the max inline size with `--db-dialog-max-width` and the viewport distance with `--db-dialog-viewport-inset`.
- feat(DBDrawer): new event props and renamed header content class - [see commit 477e716](https://github.com/db-ux-design-system/core-web/commit/477e71630bee91ab280462857a5921777a02e8fd):
    - Adds the `onClick` and `onCancel` props to `DBDrawerProps` (matching `DBDialog`). They are composed with the internal ponyfill handlers, so a consumer callback fires and `onCancel` can veto a native close via `event.preventDefault()`.
    - Renames the heading wrapper class `db-drawer-header-container` to `db-drawer-header-content` (same for `db-dialog-header-content`) and moves the start slot before it. Update selectors that target the old class.
- feat(DBLoadingIndicator): add component to handle spinners, progress-bars etc. - [see commit a0f37cf](https://github.com/db-ux-design-system/core-web/commit/a0f37cf3531b94ace8be6bd606a08de2d7ee5f35)

### Patch Changes

- fix(DBDrawer): accessibility, dismissal and shared dialog layer - [see commit 477e716](https://github.com/db-ux-design-system/core-web/commit/477e71630bee91ab280462857a5921777a02e8fd):
    - The header composes the drawer's `aria-labelledby` (appending its heading id, preserving a consumer value) instead of overwriting it; a consumer `aria-label` still wins.
    - Non-modal drawers (`backdrop="none"`, `variant="inside"`, `position="absolute"`) now dismiss on Escape and backdrop click in browsers without `closedby` support (e.g. Firefox ESR) via the ponyfill.
    - Generates the fallback `id` hydration-safely (via the framework `useId()`), re-syncing when the consumer `id` changes or is cleared, so the document never keeps a stale or duplicate id.
    - `open={undefined}` no longer counts as "closed", so a natively opened drawer stays open until `open` is set explicitly.
    - Now uses the shared dialog utils, style mixins and ponyfill module. Behaviour change: the header close button no longer calls `stopPropagation()`, so its click follows native bubbling like every other click in the drawer (identify it via `command="request-close"` on `event.target` if you relied on the old behaviour).
    - Behaviour change: `onClose` now fires on the native `<dialog>` `close` event, so its argument is that `close` event rather than the originating `MouseEvent`/`KeyboardEvent`. The declared `DBDrawerProps["onClose"]` type still reflects the previous union. In the edge case of distinguishing Escape, backdrop and close-button dismissal via `event.key`/`event.type`/`event.target` inside `onClose`, read the initiating event from `onCancel` (Escape/cancel) or `onClick` (pointer) instead.

## 5.5.0

### Patch Changes

- fix(DBCustomSelectListItem): make label bold when checked - [see commit 58df675](https://github.com/db-ux-design-system/core-web/commit/58df6754fde599346696e4e9372d97e13c384082)
- fix(table): remove unwanted white background on component wrapper for `variant="spaced"` - [see commit 1524afe](https://github.com/db-ux-design-system/core-web/commit/1524afe64488b90e47c133594438182bb47a59e7)

## 5.4.0

### Minor Changes

- feat(DBFooter): add the composable DBFooter, DBFooterContent and DBFooterMeta components - [see commit 7df9937](https://github.com/db-ux-design-system/core-web/commit/7df99378cb41c17ca818792918e7e8f18a96a2ec):

    - `DBFooter` renders the native `contentinfo` landmark and the layout container with the
    - optional `width` variants. `DBFooterContent` holds the primary area, `DBFooterMeta` the
    - secondary one including an optional `copyright` holder, for which the component prepends
    - the copyright symbol. Both areas are optional, so consumers compose only the parts they
    - need and wrap navigational content in a labelled `nav` themselves.
    - Inside `DBFooterMeta` the copyright and the secondary content sit side by side from a
    - viewport width of 768 px upwards, with the copyright aligned to the top of the row, and
    - stack below that. `data-force-mobile="true"` on the footer forces the stacked
    - arrangement, for a footer placed in a region narrower than the viewport suggests.

## 5.3.0

### Minor Changes

- feat: introduce control-panel shell architecture (deprecates DBPage, DBHeader, DBBrand, DBNavigation, DBNavigationItem) - [see commit eafd85b](https://github.com/db-ux-design-system/core-web/commit/eafd85bc0d1692e9124a7599fe1397f9ff68a759):
    - New `DBShell` component (deprecates `DBPage`)
    - New `DBControlPanelDesktop` and `DBControlPanelMobile` (deprecates `DBHeader`)
    - New `DBControlPanelBrand` (deprecates `DBBrand`)
    - New `DBControlPanelNavigation` (deprecates `DBNavigation`)
    - New `DBControlPanelNavigationItem` (deprecates `DBNavigationItem`)
    - New `DBControlPanelNavigationItemGroup` for sub-navigation
    - New `DBShellContent` component for main content area
    - New `DBShellSubNavigation` for secondary navigation panels
    - New `DBControlPanelMeta`, `DBControlPanelActions1`, `DBControlPanelActions2` slot components
    - New `DBControlPanelFlatIcon` for collapsed icon-only navigation

- feat: add logo token variables - [see commit eafd85b](https://github.com/db-ux-design-system/core-web/commit/eafd85bc0d1692e9124a7599fe1397f9ff68a759):
    - Providing `--db-logo-url`, `--db-logo-aspect-ratio`, `--db-logo-url-short`, and `--db-logo-aspect-ratio-short` tokens.

### Patch Changes

- fix(DBSelect): keep the user's selection when validation runs on `input` - [see commit 86d0feb](https://github.com/db-ux-design-system/core-web/commit/86d0feb14e3af59e170f08204fccf8c269e4c5fb):
    - A browser dispatches `input` and `change` for a `select` in separate tasks. `DBSelect` validated synchronously on `input`, which changed internal state and triggered a re-render while the controlled `value` was still the previous one. Because React re-applies the `value` on every commit of a `select`, that re-render discarded the selection before `change` was dispatched — so controlled `required` selects never received the new value. Validation now runs once the value has been propagated.

- fix(DBSwitch): icon no longer bleeds through a closed popover - [see commit 6d4deb5](https://github.com/db-ux-design-system/core-web/commit/6d4deb54cff50c36b45b3ea9b6331b333d072845)

## 5.2.1

### Patch Changes

- fix(DBCustomSelect): synchronize values and options when resetting - [see commit e39f57b](https://github.com/db-ux-design-system/core-web/commit/e39f57bdd2002c13e957cff01423c5d801f7c4b5)
- fix(radio): checked state barely visible at `size="small"` with `density="functional"` - [see commit e39f57b](https://github.com/db-ux-design-system/core-web/commit/e39f57bdd2002c13e957cff01423c5d801f7c4b5)
- fix(DBRadio): use `:user-valid`/`:user-invalid` instead of `:valid`/`:invalid` for radio inputs - [see commit e39f57b](https://github.com/db-ux-design-system/core-web/commit/e39f57bdd2002c13e957cff01423c5d801f7c4b5)
- fix(DBCustomSelect): reset inline positioning when switching to mobile screen sizes - [see commit e39f57b](https://github.com/db-ux-design-system/core-web/commit/e39f57bdd2002c13e957cff01423c5d801f7c4b5)

## 5.2.0

### Minor Changes

- feat: add static and custom Heading components (beta) - [see commit dfa8e2c](https://github.com/db-ux-design-system/core-web/commit/dfa8e2cf7c05d7bc42782a38b1eb3d65d971e156):

    - `DBCustomHeading` takes the native heading as its default content and offers a
    - `startSlot` and an `endSlot` for the content next to it, so that content stays out
    - of the accessible heading name.

### Patch Changes

- fix: preserve component sizing inside custom headings - [see commit 6f860bb](https://github.com/db-ux-design-system/core-web/commit/6f860bb13d99ea484030f3671f4c19993499a5d5)
- fix(DBCustomSelect): initialize search value as empty string instead of undefined - [see commit 6f860bb](https://github.com/db-ux-design-system/core-web/commit/6f860bb13d99ea484030f3671f4c19993499a5d5)

## 5.1.6

### Patch Changes

- fix: multiple issues for DBPopover - [see commit a1a575c](https://github.com/db-ux-design-system/core-web/commit/a1a575c893d0b54aff6bddcb56719e4f8c40197d):
    - DBPopover hides when moving mouse too slow
    - DBPopover changes aria-expanded independently of open state
    - DBPopover - wrong content position on programmatic "open" prop
- refactor(`DBHeader`): removed DBDrawer, which doesn't get rendered anyhow (we're currently preparing a solution by the new DBShell component) - [see commit 563c816](https://github.com/db-ux-design-system/core-web/commit/563c816171643abfd7ccdd54dba75b7c78ee3429)
- fix(select): move placeholder text to `::before` pseudo-element to avoid axe-core false positive - [see commit 5f1584d](https://github.com/db-ux-design-system/core-web/commit/5f1584d2488115ef9418ca24b8e04f7bddbca803)
- refactor: rely on Stencil's native `focusgroup`/`focusgroupstart` JSX types and set `focusgroupstart` as a boolean attribute on the active tab item - [see commit 53765e1](https://github.com/db-ux-design-system/core-web/commit/53765e1b7d5b6572d0e91d77f323cc572617a44a)

## 5.1.5

### Patch Changes

- fix: handle `env(safe-area-inset-*)` correctly for drawer `direction="up"` and `direction="down"` - [see commit d2cbdf7](https://github.com/db-ux-design-system/core-web/commit/d2cbdf7b78195b57de2d9103f43431b9920d3a4f)
- fix(`DBHeader`): react to `forceMobile` changes after the initial render - [see commit d2cbdf7](https://github.com/db-ux-design-system/core-web/commit/d2cbdf7b78195b57de2d9103f43431b9920d3a4f)

## 5.1.4

### Patch Changes

- fix: use `dvh`/`dvw` instead of `lvh`/`lvw` for correct mobile viewport sizing in drawer - [see commit 630593c](https://github.com/db-ux-design-system/core-web/commit/630593c9c2a222d117b0644bb03d0dea5e194eea)

- fix: re-run tooltip auto-placement when content changes - [see commit 32d9b9a](https://github.com/db-ux-design-system/core-web/commit/32d9b9a364cc525e3818c26b3c0eae1a05f2b550)

- fix: allow auto-width tab items to fit their complete content - [see commit 7e4ae9a](https://github.com/db-ux-design-system/core-web/commit/7e4ae9adf2bd7dd1c00f03eac3a87c904bde75e7)

- fix: layout issue with sub-navigation-item inside the mobile drawer - [see commit bc079f0](https://github.com/db-ux-design-system/core-web/commit/bc079f055c02532334af4aaa295d08d104f92456)

## 5.1.3

_version bump_

## 5.1.2

### Patch Changes

- refactor(drawer): further simplified transition implementation - [see commit 895522b](https://github.com/db-ux-design-system/core-web/commit/895522b4fc3d5eecbfbfd0b99dbc73f80e483592)

## 5.1.1

_version bump_

## 5.1.0

### Minor Changes

- feat: accept `autoComplete` (camelCase) as alias for `autocomplete` on form components - [see commit 6ac2c72](https://github.com/db-ux-design-system/core-web/commit/6ac2c722ea1a3d992218f78c4881b30c2c8c65cf)

- refactor(drawer): replace JS transition workaround with CSS native functionality - [see commit 9370d63](https://github.com/db-ux-design-system/core-web/commit/9370d638176cf270e5700094c2a544d712c7413b)

## 5.0.4

_version bump_

## 5.0.3

### Patch Changes

- fix(Header): missing close-button default label in drawer - [see commit ad24b1c](https://github.com/db-ux-design-system/core-web/commit/ad24b1cc24b0e34617941d874059cd69eb289d70)

- fix: safe-guarding the access to `ref` in several components - [see commit 7b0e6da](https://github.com/db-ux-design-system/core-web/commit/7b0e6dac904748d7c61bc064963ab729a1c3c5b4)

## 5.0.2

### Patch Changes

- fix(links): removing icon underline at 110% zoom level - [see commit dc5a0de](https://github.com/db-ux-design-system/core-web/commit/dc5a0de4067468f858a7b22e53c5565c14688949)

- refactor: prevent placeholder from being hidden when select is opened - [see commit 1421a4f](https://github.com/db-ux-design-system/core-web/commit/1421a4fb9ed5fe7307960fba00e5932f3971665a)

- fix(Angular & Stencil): attributePassing skips attributes - [see commit 90aa1ed](https://github.com/db-ux-design-system/core-web/commit/90aa1ed9cfc2daafc0bd4d199cb43a02784e7a60)

## 5.0.1

### Patch Changes

- fix: drawer close handling by removing timeout state management - [see commit 45d93f0](https://github.com/db-ux-design-system/core-web/commit/45d93f010bf0caece669f96c6f00d288ebdf5363)

- fix(select): icon overlapping the floating label - [see commit 9dff6ed](https://github.com/db-ux-design-system/core-web/commit/9dff6ed85fa5e2f6aebd89b3b2662e3a017b196e)

## 5.0.0

We're providing a [migration guide for all 4.x to 5.0.0](https://github.com/db-ux-design-system/core-web/blob/main/docs/migration/v4.x.x-to-v5.0.0.md) changes.

### Major Changes

- refactor: DBDrawer with breaking changes - [see commit 9189f6c](https://github.com/db-ux-design-system/core-web/commit/9189f6c24cd3a64f072c2f60f8c8127d1ed68c55):

        - The `DBDrawer` component now requires a `DBDrawerHeader` component to be passed in the `header` slot.
        - The `spacing` property has been removed from `DBDrawer`.
        - The default `direction` has changed from `right` to `to-left`.
        - The `width` property has been renamed to `containerSize`.
        - The `direction` values have been renamed from `right`/`left` to `to-left`/`to-right`.

- refactor: remove default `margin-inline` from `[data-icon]` pseudo-elements in favor of `gap` - [see commit 635f4b7](https://github.com/db-ux-design-system/core-web/commit/635f4b7ff6ce2aa9341932cb0b8a9c8657ed1ade)

- refactor: rework DBTabs and DBTabItem - [see commit c50e522](https://github.com/db-ux-design-system/core-web/commit/c50e5221a4c6f3357ff52451291bdc5772267178):

        - **Breaking:** DBTabItem now renders a native `button` (`role="tab"`) instead of a radio `input`.
        - **Breaking:** Removed `checked`, `noText` and `name` from DBTabItem.
        - **Breaking:** Renamed DBTabs props `onTabSelect` → `onIndexChange`, `alignment` → `tabItemAlignment`, `width` → `tabItemWidth`.
        - **Breaking:** Deep linking derives the tab id from the `id` prop instead of `label`.
        - Added truncation tooltip for overflowing tab labels and fixed vertical layout, trailing icon and tooltip placement.

### Patch Changes

- fix: remove dead `z-index` and `position: relative` from table-row interactive children - [see commit 7edb77b](https://github.com/db-ux-design-system/core-web/commit/7edb77bb9f90d4a79f238ebab362074d12f02f0f)

## 4.14.0

### Minor Changes

- refactor: consolidate floating component listeners into shared abstractions - [see commit de676fe](https://github.com/db-ux-design-system/core-web/commit/de676fe17e8a8157acd2e574fcea28ab6022389c)

### Patch Changes

- fix: correct accordion variant backgrounds to match design (divider is transparent, card is level-1 including the open content area) - [see commit b611b84](https://github.com/db-ux-design-system/core-web/commit/b611b845e6aded8f50dd07f3727ebf5fdf902b69)

- fix: use inline-flex with align-items center for link components to vertically center text with fixed height across densities - [see commit 5ebdef8](https://github.com/db-ux-design-system/core-web/commit/5ebdef89b14d56d901630aa61e098213704ba603)

- fix: `key` special attributes need to be unique - [see commit 63eb9d5](https://github.com/db-ux-design-system/core-web/commit/63eb9d596e83f196ca00aee1de26a5a2e33b4864)

## 4.13.0

### Minor Changes

- feat: enable Invoker Commands (`command`- and `commandfor`-HTML-attributes) for DBButton - [see commit 00f50c3](https://github.com/db-ux-design-system/core-web/commit/00f50c3fc4508e62f2e30589c00148c54e2fc852)

## 4.12.1

### Patch Changes

- fix(custom-select): dropdown with `dropdownWidth="auto"` now correctly sizes to content width and respects the trigger minimum width. Long option labels no longer get truncated: `auto` keeps them on a single line (dropdown grows to the longest option), while `fixed` and `full` wrap long labels onto new lines. - [see commit 68dedc3](https://github.com/db-ux-design-system/core-web/commit/68dedc33c324b48339d5bb73a85fdff3045ed059)

- fix(drawer): prevent backdrop drag-close when selection starts inside content - [see commit b53ff8a](https://github.com/db-ux-design-system/core-web/commit/b53ff8a4f0a5350c5be41fad072e14797676bba7)

## 4.12.0

### Minor Changes

- feat: emit spec-compliant ESM with explicit import extensions - [see commit 73808d6](https://github.com/db-ux-design-system/core-web/commit/73808d6ec80085451d72e5ad73eb154198a60558):

    - The generated React, Vue and Web Component outputs now produce standards-compliant
    - ESM: every relative import/export carries an explicit `.js` / `/index.js` (or `.vue`)
    - extension, added during Mitosis generation. This resolves `ERR_UNSUPPORTED_DIR_IMPORT`
    - in strict ESM environments such as Node.js native ESM and Vitest 4.
    - The React output additionally compiles with `module`/`moduleResolution: "node16"`
    - (plus `jsx: "react-jsx"` and `target: "es2022"`), so missing extensions are caught at
    - compile time. As a result the emitted React JS uses the `react/jsx-runtime` transform
    - and es2022 syntax (React 19 compatible).

## 4.11.1

### Patch Changes

- fix: resolve attribute passing issues for custom components by adding a MutationObserver to reactively forward attributes from parent to child in Angular and Stencil targets, and improve handling of style, `data-`, and `aria-` attributes - [see commit 8de7430](https://github.com/db-ux-design-system/core-web/commit/8de7430b6045bf0571d300c45717a8162fc4ae25)

- fix: remove `readonly` attribute on `DBInput` and `DBTextarea` when `readOnly`/`readonly` is `false` - [see commit 312ad4c](https://github.com/db-ux-design-system/core-web/commit/312ad4c7582b7315042b23a7cc8b485889ba6fd8):

    - Passing `readOnly={false}` (e.g. via Angular's `formField` directive) previously rendered `readonly="false"` into the DOM. Since `readonly` is a boolean HTML attribute, its mere presence made the field read-only. The binding now resolves to `undefined` when not read-only, so the attribute is omitted entirely.

- fix(tooltip): clean up parent listeners and observers on unmount - [see commit b050660](https://github.com/db-ux-design-system/core-web/commit/b050660b3b8cc9f0fde2a9d96dfbd6c0f02cc24f)

## 4.11.0

### Minor Changes

- feat: add DBTable, DBTableHead, DBTableBody, DBTableFooter, DBTableRow, DBTableHeaderCell, and DBTableDataCell components - [see commit f64b6e0](https://github.com/db-ux-design-system/core-web/commit/f64b6e0f4b36ea4987c1d9ac7a0328bf317cdcad)

### Patch Changes

- fix: Add missing `propertyName` parameter to all `getBooleanAsString` calls across components for consistent string-based boolean parsing. - [see commit 6c11be5](https://github.com/db-ux-design-system/core-web/commit/6c11be54397c425607103f44b987b752efffb6d5)

- fix: Remove unwanted whitespace characters from rendered output to prevent layout shifts - [see commit a0f23a4](https://github.com/db-ux-design-system/core-web/commit/a0f23a4a3e715414de3d045b59b88dc3ac28d5e7)

## 4.10.2

_version bump_

## 4.10.1

### Patch Changes

- refactor: enhanced imports matrix and adjusted import path for `defineCustomElements` example in `README` - [see commit da9e96a](https://github.com/db-ux-design-system/core-web/commit/da9e96a2e8044c6586da206f39b8a9746fd05ab8)

- refactor: simplify cursor-pointer SCSS mixin for inputs and fix tab-item hover/active states - [see commit 17af11f](https://github.com/db-ux-design-system/core-web/commit/17af11fb67c478534e3ee8ec44d8b3cc36623c11)

## 4.10.0

### Minor Changes

- feat(`DBAccordionItem`): add `open` prop to control the expanded state of an accordion item programmatically. - [see commit 8e7c85d](https://github.com/db-ux-design-system/core-web/commit/8e7c85dfba9e0b013fce9db2151545b8f336a29a)

- refactor(form components): replace hard 25ch label width limit with customizable CSS variable `--db-label-max-size` (defaults to `100%`). To restore the previous behavior, set `--db-label-max-size: 25ch;` in your project styles. - [see commit 08b1234](https://github.com/db-ux-design-system/core-web/commit/08b1234342e3c0d622116d528a979ff53d7e2356)

- feat: add bundled output (`bundle/`) so the web-components package can be consumed directly via a single script import without a bundler. - [see commit 8e7c85d](https://github.com/db-ux-design-system/core-web/commit/8e7c85dfba9e0b013fce9db2151545b8f336a29a)

## 4.9.1

### Patch Changes

- fix(switch): use `2lh` unit and add `min-inline-size` to prevent track from shrinking - [see commit 78c9fde](https://github.com/db-ux-design-system/core-web/commit/78c9fde67d9677f61eaa41761a088b9c1a9773a1)

- fix(notification): remove empty grid gap when icon is hidden - [see commit 96f94c6](https://github.com/db-ux-design-system/core-web/commit/96f94c651391f014e2d073402c2700b524ccbf5e)

## 4.9.0

### Minor Changes

- refactor: allow text and children to be used together in components - [see commit cecb833](https://github.com/db-ux-design-system/core-web/commit/cecb833e2d2b2d15b47f9ac1ed57ccf1040374f0):
    - feat: add `text` property to components that previously only supported children for their label, like e.g. `DBTooltip`.
    - refactor: allow `text` property and components children to be used in parallel in components. Previously, `text` and children were mutually exclusive.
    - refactor(`DBRadio`, `DBCheckbox`, `DBSwitch`): `label` and `children` can now be used together. Previously they were mutually exclusive.
    - fix(`DBTag`): changed render order of `children` and `text` to align with design (children rendered before text).

## 4.8.0

### Minor Changes

- Notification content now supports additional inline elements like `span` without styling collisions. And added the possibility to set the duration as a machine-readable value via the new `timestampDatetime` property - [see commit dae5149](https://github.com/db-ux-design-system/core-web/commit/dae514902f92a74cb95a3a3adab205d560174692)

## 4.7.3

_version bump_

## 4.7.2

### Patch Changes

- fix(navigation): changed transform inside the drawer led to overlapping sub-navigation on smaller viewports - [see commit dd88a33](https://github.com/db-ux-design-system/core-web/commit/dd88a339fe6e7510e964c6979eeee84f4e40df59)

## 4.7.1

_version bump_

## 4.7.0

### Minor Changes

- DBSelect: correctly hiding empty `option` element for _placeholder_ or _floating label_ components with property `showEmptyOption=false` - [see commit ec01b5c](https://github.com/db-ux-design-system/core-web/commit/ec01b5cb56e1fc05911d33cbff0fc8f385644628)

- refactor(notification): not enforcing a paragraph for it's contents anymore. You could set any block level elements now as children. - [see commit 3170b3a](https://github.com/db-ux-design-system/core-web/commit/3170b3a6ef57bb73fa32b3176b7b8cf651a38641) and [commit 2ebe315](https://github.com/db-ux-design-system/core-web/commit/2ebe3156cd45e3702cf4acdc4224cd34da31d907)

## 4.6.1

### Patch Changes

- fix(navigation): issue with changed transform inside drawer lead to broken sub-navigation for mobile view - [see commit 1762975](https://github.com/db-ux-design-system/core-web/commit/17629755c0c249808c0bb69686f167677d4181ee)

## 4.6.0

### Minor Changes

- refactor: exclude whitelabel-theme from default bundle to reduce size and to align with "how to import a theme" - [see commit f272967](https://github.com/db-ux-design-system/core-web/commit/f272967acb7a37dc9b07d9786134e437b284e9b6)

### Patch Changes

- fix: issue with tailwind duplicating some classes by using `@theme` inline - [see commit 92de4e6](https://github.com/db-ux-design-system/core-web/commit/92de4e6e5fdad3be5629d7457944d3b9b7396cf4)

- docs(vite): mentioning version 8 configuration in `README.md` file - [see commit 4c5fc92](https://github.com/db-ux-design-system/core-web/commit/4c5fc9266402d9585087f4738a1a800cff1515f1)

- fix(number input): prevent from clearing on intermediate decimal entry - [see commit aa85967](https://github.com/db-ux-design-system/core-web/commit/aa85967ffeaa685f6b647069d0e1d415d812dc87):
    - fix(input,textarea): allow using `undefined` as `value`

## 4.5.4

### Patch Changes

- refactor: Enhance the accessibility of the navigation components by adding missing WAI-ARIA attributes (`aria-controls`, `aria-label`, `aria-haspopup`) for better screen reader support. - [see commit f040188](https://github.com/db-ux-design-system/core-web/commit/f0401886267359518c37062373bb0f9df311214c)

- fix: adjusted `@media` queries (removed `screen` from combined queries) to avoid broken layouts when printing - [see commit 0960eb6](https://github.com/db-ux-design-system/core-web/commit/0960eb6f9223fe23bdaac0de685cf7aa5eb7654e)

- fix(switch): removed obsolete gap towards label in `small` variant - [see commit 40bad01](https://github.com/db-ux-design-system/core-web/commit/40bad017f068bf8968829977808a6d8e9d21b4fe)

## 4.5.3

_version bump_

## 4.5.2

### Patch Changes

- fix: issue with wrong size for DBCustomButton using `noText` property - [see commit 1c9ccd4](https://github.com/db-ux-design-system/core-web/commit/1c9ccd43d23052be84fb810ced1ec26a1a9c9984)

## 4.5.1

### Patch Changes

- fix: issue with DBButton `noText` and `width="full"` not having fixed size - [see commit bc81b40](https://github.com/db-ux-design-system/core-web/commit/bc81b402660871d706b1bf8d3fbac6713a7c9670)

- fix: issue with hover state when using DBPopover/Tooltip with animation - [see commit bc4801b](https://github.com/db-ux-design-system/core-web/commit/bc4801bf0b32d5dc4fd8e29626a6122e34fb6ada)

- fix: Add null guard in `floating-components.ts` to prevent errors when `element` or `parent` is `null` inside tests. - [see commit ac50f97](https://github.com/db-ux-design-system/core-web/commit/ac50f97fa503ef4f62d37f316f3b5da0f6d7742e)

- fix: issue with DBCustomSelect inside DBDrawer (or other `<dialog>` based) components, which has a problem with top-layer and focus - [see commit 6547ada](https://github.com/db-ux-design-system/core-web/commit/6547ada44844cbed1b8207db742a5119edb945f6)

- fix(`input type="date"`): wrong padding and color for successful and critical state - [see commit 4f3db42](https://github.com/db-ux-design-system/core-web/commit/4f3db4262a652ac8d6353bd1a0a92a4a62b6ff86)

## 4.5.0

### Minor Changes

- feat: add `wrap` property for possible inline components (badge, button, infotext, tooltip) besides link and navigation-item, which already have the `wrap` property - [see commit c08970c](https://github.com/db-ux-design-system/core-web/commit/c08970c640f24abee93ed17de258f4e15fa7cb7f)

- feat: add `propOverrides` property for components to provide a possibility for avoiding duplicated `id` property on Angular and Web Components - [see commit 9720ebb](https://github.com/db-ux-design-system/core-web/commit/9720ebb9c47302ed0d9939ce219a7d876ba0155c)

- feat: add DBCustomButton for development to style `<a>` or `<label><input/>` children - [see commit a50323b](https://github.com/db-ux-design-system/core-web/commit/a50323b21363981c02bbabf7828a6f2d94f11e4d)

## 4.4.3

### Patch Changes

- fix: icon color for DBTag with semantic property set - [see commit 89c4ad7](https://github.com/db-ux-design-system/core-web/commit/89c4ad7274cdadaccc0aedc106d6f2c781e6ce8a)

- fix: issue with DBCustomSelect not working properly with customValidity="no-validation" - [see commit 758ecb9](https://github.com/db-ux-design-system/core-web/commit/758ecb90f82a6c3d648728fa92c92474600b9941)

- fix: issue with floating-components (tooltip, popover, etc.) inside other absolute or fixed elements - [see commit e6d934f](https://github.com/db-ux-design-system/core-web/commit/e6d934f0c0a4af0b6dd57f81773831a2431b94e1)

## 4.4.2

### Patch Changes

- fix(SSR-compatibility): Implement framework-specific `useId` for UUID generation in React and Vue outputs - [see commit 1073c46](https://github.com/db-ux-design-system/core-web/commit/1073c469a20bf1346f150c00364ee1aeab7643d0)

- fix: issue with DBInput not working properly with `datalist` and `type="time"` - [see commit 72ccb09](https://github.com/db-ux-design-system/core-web/commit/72ccb09d1304aec894b4fde27624f90029efec9d)

## 4.4.1

### Patch Changes

- fix: issue with tailwind not reflecting adaptive color changes with `[data-color="xxx"]` - [see commit 936638d](https://github.com/db-ux-design-system/core-web/commit/936638d672bbb6c0f8a0ecf77bf41fafa0e31656)

- DBCustomSelect: Prevent floating label from flickering during initial render - [see commit e5ceff8](https://github.com/db-ux-design-system/core-web/commit/e5ceff861534186cf86d1f5f0a876e04aeac9e41)

## 4.4.0

### Minor Changes

- feat: add `role` property to DBNotification & automatically add role based on semantic if no `role` or `ariaLive` is provided to increase UX for screen-reader users - [see commit 177d71e](https://github.com/db-ux-design-system/core-web/commit/177d71e287a64a6491ba446e7812d0adbda1717e)

- feat(DBSelect): hide empty first option in `required` selects with placeholder after the first user selection, and add `showEmptyOption` prop to overwrite this - [see commit 4280bc4](https://github.com/db-ux-design-system/core-web/commit/4280bc47538d6983d6bb5575f012b6c6b25b40e8)

## 4.3.2

### Patch Changes

- fix(input): add missing `accept` attribute for file inputs - [see commit d74707d](https://github.com/db-ux-design-system/core-web/commit/d74707d17045a0efb182856e9a3db192a4d6e2fa)

- fix: rendering issue with drawer and sub-navigation when user has `prefers-reduced-motion: reduce` - [see commit cd23ff2](https://github.com/db-ux-design-system/core-web/commit/cd23ff2da5fa8a11121c3195467b4b4c0ab2ebb6)

- fix(customselect): select last remaining result with enter key - [see commit cc6a445](https://github.com/db-ux-design-system/core-web/commit/cc6a445c523cc196b9c93584c62772ba9864996f)

## 4.3.1

### Patch Changes

- fix(angular): issue with form-components not applying value changes because of [attr.value] instead of native [value] binding - [see commit 61ab4a3](https://github.com/db-ux-design-system/core-web/commit/61ab4a3e9a781459b829c74cf23624a23edd9e3f)

## 4.3.0

### Minor Changes

- _version bump_ (staying in sync with the Figma library) - [see commit 9e03702](https://github.com/db-ux-design-system/core-web/commit/9e0370266511fa99085ff837e430ad83f28856ec)

### Patch Changes

- fix(input): support `step`-HTML-attribute/-property with `"any"` value for `number` inputs - [see commit 748d1af](https://github.com/db-ux-design-system/core-web/commit/748d1af8ca38c8c10ea134ef23b2846e047186a6)

## 4.2.6

### Patch Changes

- fix(switch): not displaying the `forced-colors` content on regular display mode - [see commit 3b18938](https://github.com/db-ux-design-system/core-web/commit/3b189383324edd2a30b2d60b45fe1130ae5b8478)

## 4.2.5

### Patch Changes

- fix: placeholder for DBSelect with variant floating is moved down - [see commit 9e1e48c](https://github.com/db-ux-design-system/core-web/commit/9e1e48c3ee10e72c52df58b65f4562be007d3447)

## 4.2.4

_version bump_

## 4.2.3

### Patch Changes

- fix(SASS): return typed values from scss functions `px-to-rem` and `px-to-em` instead of strings - [see commit e1be60a](https://github.com/db-ux-design-system/core-web/commit/e1be60a871596107d8026390b194f0730c84a8ad)

- refactor(css): replacing slow selector - [see commit 1133c21](https://github.com/db-ux-design-system/core-web/commit/1133c216ab5ec802241c6986fc9287ff22a287b0)

- fix: DBSection ignoring `id` prop during SSR - [see commit 254a705](https://github.com/db-ux-design-system/core-web/commit/254a70507422b070c35b69487323b797de3c73a9)

- fix(textarea): "responsiveness" due to CSS selector - [see commit c1104df](https://github.com/db-ux-design-system/core-web/commit/c1104dfe242a455ea8cf80716322a591e6e6e109)

## 4.2.2

### Patch Changes

- fix(form elements): `valid` background- and border-colors - [see commit 8f07e55](https://github.com/db-ux-design-system/core-web/commit/8f07e55f2155fcb619198857397ce354f90c4803)

- fix: set DBTabItem internal state `_selected` correctly - [see commit f7625cb](https://github.com/db-ux-design-system/core-web/commit/f7625cbd9d64513527e826c9d2c1ef42b2734a4b):
    - Now also sets aria-selected=true|false correctly which improves screen reader behaviour

## 4.2.1

### Patch Changes

- refactor(DBSwitch): Also toggle on pressing Enter key, not just Space - [see commit 95a7569](https://github.com/db-ux-design-system/core-web/commit/95a7569121ccf0fef318df4f23941c3f48a4a074)

## 4.2.0

### Minor Changes

- feat(DBHeader): Passthrough property `closeButtonText` for the close button within the inner `DBDrawer`. - [see commit 211cf1d](https://github.com/db-ux-design-system/core-web/commit/211cf1d1fa98938d5bce732863da8bb3f7b75f98)

## 4.1.0

### Minor Changes

- refactor(notification): update and simplify grid layout for block link variant - [see commit cb83f96](https://github.com/db-ux-design-system/core-web/commit/cb83f966eaf29c85b4cf0079750bdd563f216d6e)

- fix(DBCustomSelect): properly announce selected options - [see commit 773edeb](https://github.com/db-ux-design-system/core-web/commit/773edeb943a085eb79e1c8d59059137b2830fbf0):
    - feat(DBCustomSelect): introduce new property `selectedPrefix`

### Patch Changes

- fix(DBCustomSelect): automatically handle form reset events - [see commit 6af5246](https://github.com/db-ux-design-system/core-web/commit/6af5246b3b2e6febdc6ff6342ba1a8eb10184d14):
    - An event listener is now added for every form component (input, custom-select, etc.) when a `form` property is passed.
    - This listener detects form resets and updates the component's internal value/checked state accordingly.
    - > **Note**: This does not work for `ngModel` in Angular.

- fix(button): Replace fixed height with min-height for buttons to allow dynamic height adjustment when text wraps - [see commit d1fd2c4](https://github.com/db-ux-design-system/core-web/commit/d1fd2c4e58a5ed6f75fab44700cd2d93c7232474)

- fix(input): Date or time types – initial value gets displayed as placeholder [see commit e3c7ce7](e3c7ce7718803624557bc8fc66f7b662b42ff0be)

## 4.0.4

### Patch Changes

- fix: hide-animation for drawer - [see commit d4a73fa](https://github.com/db-ux-design-system/core-web/commit/d4a73fa9faba38b6f20fda6f7c85d5c6617793fe)

## 4.0.3

### Patch Changes

- chore: generate Amazon Q rule file with [`@db-ux/agent-cli` node package](https://www.npmjs.com/package/@db-ux/agent-cli) - [see commit b61c8b1](https://github.com/db-ux-design-system/core-web/commit/b61c8b14992f5a5b3615c6bff74018d5682aa0cc)

## 4.0.2

### Patch Changes

- fix(card): Remove the obsolete but harmful declaration regarding wrapping button and link styles. - [see commit 34c78df](https://github.com/db-ux-design-system/core-web/commit/34c78dffd4f43b0ac740574358b426a562e05cd0)

- Set border of select, textarea, custom select and input to corresponding color when in/valid state is set. - [see commit 2a02263](https://github.com/db-ux-design-system/core-web/commit/2a022632f8fea7445e77fb632f109d6cd093e2d3)

## 4.0.1

_version bump_

## 4.0.0

### Major Changes

- feat: Switch stable rework - [see commit cb2deb0](https://github.com/db-ux-design-system/core-web/commit/cb2deb0f1c54900d1967483aea05d81279c02f59):
    - **BREAKING CHANGE**: remove `emphasis` property
    - introduce validation (invalid and valid)
    - configurable label position

- **BREAKING CHANGE**: refactor(Custom Select): renamed `ariaListLabel` property to `listLabel` - [see commit 966d5ad](https://github.com/db-ux-design-system/core-web/commit/966d5ad01f00d0ca1707cc316a63e2d431fff1e9)

## 3.1.20

### Patch Changes

- fix(input): iOS Safari VoiceOver bug for types `date`, `datetime-local`, `week`, `month`, `time` and `color` - [see commit 2ca96c8](https://github.com/db-ux-design-system/core-web/commit/2ca96c8852b7413f9a3281d69e9c4fc6f79c4f13)

## 3.1.19

_version bump_

## 3.1.18

### Patch Changes

- fix(DBTabs): ensure navigation arrows appear correctly on window resize - [see commit 4e65e00](https://github.com/db-ux-design-system/core-web/commit/4e65e00d280cae18baee03b5a7a9b13eec063835):
    - This update resolves an issue where navigation arrows in DBTabs would not appear or update correctly when the window was resized. The component now properly responds to resize events, ensuring arrows are always shown or hidden as needed.

- fix(select): jumping placeholder for label above - [see commit 7ed8d22](https://github.com/db-ux-design-system/core-web/commit/7ed8d2225102e0e9044437e95917e11eef4bc73f)

- enabled [`@db-ux/agent-cli`](https://www.npmjs.com/package/@db-ux/agent-cli) for every package - [see commit 0233048](https://github.com/db-ux-design-system/core-web/commit/023304869e61f5a506dca66a22d69e5f3d70f4d0):
    - auto-generate/auto-update `.github/copilot-instructions.md`, to ensure GitHub Copilot uses DB UX Components for code generation

## 3.1.17

### Patch Changes

- fix: color mode for textarea resizer control set by color-mode-switch documentation UI component - [see commit 354e270](https://github.com/db-ux-design-system/core-web/commit/354e27029a4378288a97ed5e31b75c11758f0c01)
- refactor: enabling `hidden` HTML attribute in every context in which we need to set overwriting styling declarations (`display`) - [see commit 4826455](https://github.com/db-ux-design-system/core-web/commit/4826455637590b6ae780afb93abb9effe9380342)

## 3.1.16

### Patch Changes

- a28eb71: fix(custom-select): keyboard navigation for option groups in single-select mode - [see commit 6d60bab](https://github.com/db-ux-design-system/core-web/commit/6d60bab2eb87f16a9ffa942085bffd658564769c):
    - Fixes a keyboard accessibility issue where users could not navigate to options in subsequent option groups using arrow keys in single-select mode.
    - Now, all options are accessible via keyboard regardless of group boundaries.
- fix: JS framework core-components packages are missing `@db-ux` dependencies - [see commit 49df866](https://github.com/db-ux-design-system/core-web/commit/49df866e753a9459f5acdca4ad1e19141b477471)

## 3.1.15

### Patch Changes

- 262964b: fix(Switch): double event firing with Angular signals
- 262964b: fix(CustomSelect): tags remaining visible when form values are reset
- 262964b: fix(CustomSelect): custom removeTagsTexts are not applied correctly
