## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

### class

| Before          | Status | After               | Description                                                                                                                      |
| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |

### props

| Before     | Status | After    | Description                                                                                                                                                    |
| ---------- | :----: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `summary`  |   🔁   | `header` | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |
| `emphasis` |   ❌   | ❌       | There is no emphasis anymore.                                                                                                                                  |
| `size`     |   ❌   | ❌       | Controlled by the density.                                                                                                                                     |
|            |   🆕   | `text`   | Pass in a simple string as fallback to normal children/slot                                                                                                    |

`disabled` now also blocks the keyboard, find in page and `initOpenIndex`, not only the mouse. The header is skipped in the tab order, but announced as unavailable; the content is inert.
