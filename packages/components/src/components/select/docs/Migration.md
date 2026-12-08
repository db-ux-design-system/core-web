## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

### class

| Before       | Status | After       | Description |
| ------------ | :----: | ----------- | ----------- |
| `elm-select` |   🔁   | `db-select` |             |

### select

| Before     | Status | After      | Description                                                                                                                               |
| ---------- | :----: | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `multiple` |   🔁   | `multiple` | Still supported. Renders `size="1"` by default (drop-down where supported, Chromium-based browsers), set `size` for a multi-row list box. |
| `size`     |   ❌   |            | We removed this attribute for now, there are no valid designs for this use case.                                                          |
