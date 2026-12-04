---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

feat(components): add adaptive `material`, `color`, `vibrantContent` and `emphasis` props to every component

- every component now accepts the shared `material` and `color` props to opt into the adaptive color system, bound as `data-material` / `data-adaptive-color` on its root element
- `material`, `color`, `vibrantContent` and `emphasis` (and their `altState*` counterparts) accept `auto`: the component renders no attribute and takes the value of the surrounding element
- text-only components (`DBInfotext`, `DBBrand`, `DBParagraph` and the `DBHeading` family incl. `DBCustomHeading`) expose only `color`, `vibrantContent` and `emphasis`; they inherit their `material` from the surface they are placed on
- with adaptive coloring a disabled component (`disabled` prop) renders `data-disabled="true"` and uses the disabled colors of the theme (32% text, icons and background, 16% border) instead of an `opacity`; slotted content follows automatically, a `DBTooltip` inside stays readable
- every component gains a `vibrantContent` prop (bound as `data-vibrant-content`) that switches its text, icon and border colors to the tinted colors of its `color`
- every component gains an `emphasis` prop (`low` / `high` / `auto`, bound as `data-emphasis`): `low` uses the low-emphasis text color, `high` a bold font weight; `DBBadge`, `DBTag`, `DBDivider` and `DBTooltip` keep their existing `emphasis` prop (`weak` / `strong`), set the content emphasis on a surrounding element instead
- interactive components (`DBButton`, `DBCustomButton`, `DBLink`, `DBBreadcrumbItem`, `DBCard`, `DBAccordion`, `DBAccordionItem`, `DBTabs`, `DBTabItem`, `DBNavigationItem`, `DBControlPanelNavigationItem`, `DBControlPanelNavigationItemGroup`) and the alt-state-aware form components accept `altStateMaterial`, `altStateColor`, `altStateEmphasis` and `altStateVibrantContent`, bound as `data-alt-state-*`
- every interactive component triggers its alt state either with the hover (`DBButton`, `DBCustomButton` with a button or link, `DBLink`, `DBCard` with `behavior="interactive"`, `DBAccordion`, `DBAccordionItem`) or with the checked / active state (`DBTabs` / `DBTabItem`, the navigation items, `DBBreadcrumbItem`, `DBTableRow`, `DBTag`, toggles, form controls); the alt-state emphasis only applies to the checked / active state
- hover trigger: without alt-state props the hover uses the own colors; with `altStateColor` or `altStateVibrantContent`, `altStateMaterial` defaults to the own material, so the hover only switches the color; set `altStateMaterial` to switch the material too
- `DBLink` gains a `material` prop; its hover uses `altStateColor="informational"` (a brand link keeps `primary`) with `altStateVibrantContent`, and `altStateMaterial` defaults to `material`
- checked / active trigger: the hover always uses the own colors; `altStateMaterial` defaults to the own material (`DBTabs`: `transparent`)
- `DBTabItem` defaults to `altStateEmphasis="high"`, so the selected tab is bold (`altStateEmphasis` only applies to the checked / active state, never to the hover); `DBTabs` passes its alt state on to the tab items
- `DBTabItem`, `DBNavigationItem`, `DBControlPanelNavigationItem` and `DBControlPanelNavigationItemGroup` gain a `showIndicator` prop (default `true`); `false` marks the active item by its colors only
- with adaptive coloring, `DBButton` and `DBCustomButton` are no longer bold by default; their font weight follows the content emphasis (bold with `emphasis="high"` on the button or a surrounding element)
- `DBButton` / `DBCustomButton` gain a new `auto` value for the `variant` prop (no own material, taken from the surrounding element)
- `DBLink` gains a new `auto` value for the `variant` prop; `adaptive` stays as a deprecated alias and will be removed with the next major version
- the `color` prop accepts the base colors plus the semantic colors `neutral`, `primary`, `informational`, `successful`, `warning` and `critical`; there is no `brand` color, `variant="brand"` (`DBButton`, `DBCustomButton`, `DBLink`) uses `primary`
- `vibrantContent` defaults to `true` for `DBInfotext` and `DBLoadingIndicator`, for `DBLink` with `variant="brand"`, `DBDivider` with `emphasis="strong"`, `DBTableRow` with `subHeaderEmphasis="weak"`, `DBCustomSelectListItem` group titles, and for `DBCheckbox`, `DBRadio`, `DBSwitch`, `DBInput`, `DBTextarea`, `DBSelect` and `DBCustomSelect` while they show a validation state
- all additions are backward compatible: existing markup renders unchanged when the new props are omitted
