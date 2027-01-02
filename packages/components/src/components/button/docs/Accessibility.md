## Accessibility

- DBButton renders a native `<button>`: focus, keyboard activation and the disabled state come from the browser.
- Without `type`, the button is `button` if it has a click handler or `commandfor`, otherwise `submit`. Set `type` explicitly inside forms.
- Icon only (`noText`): the text stays in the markup as the accessible name. Never leave it empty.
- If a tooltip repeats that accessible name, use `DBTooltip variant="label"` (Angular: `variant="label"`) so it supplies the name rather than a duplicate description. Keep the button text as a fallback before the tooltip initializes. Use the default description variant only for additional information, not to repeat the name. For CSS-only markup, reference the tooltip via `aria-labelledby` rather than `aria-describedby` when it supplies the name.

Design rules for accessibility, such as the minimum target size and tooltips for icon-only buttons, are in the [guidelines on the Design System Platform](https://design-system.deutschebahn.com/documentation/components/button).
