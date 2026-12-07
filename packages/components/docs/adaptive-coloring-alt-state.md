# Adaptive coloring: modes and alt state

This page describes how an element gets its adaptive colors and when it uses the alternative state ("alt state"). The rules apply to the DB UX components and to hand-written markup, for example CSS-only usage or own components.

## The 4 modes of every element

Every element can set 4 modes. Each one is an HTML attribute; the components render it from the prop of the same name.

| Mode            | Attribute              | Prop             |
| --------------- | ---------------------- | ---------------- |
| Material        | `data-material`        | `material`       |
| Color           | `data-adaptive-color`  | `color`          |
| Emphasis        | `data-emphasis`        | `emphasis`       |
| Vibrant content | `data-vibrant-content` | `vibrantContent` |

- An element without an attribute takes the value of the surrounding element. The prop value `auto` renders no attribute.
- The generated theme sets the tokens `--db-bg-*`, `--db-text-*`, `--db-visual-*` and `--db-border-*` from these modes.
- A non-interactive element only needs these 4 modes.

## The alt state

The alt state is a second token set, `--db-alt-state-*`. It has the same 4 modes with their own attributes:

| Mode            | Attribute                        | Prop                     |
| --------------- | -------------------------------- | ------------------------ |
| Material        | `data-alt-state-material`        | `altStateMaterial`       |
| Color           | `data-alt-state-adaptive-color`  | `altStateColor`          |
| Emphasis        | `data-alt-state-emphasis`        | `altStateEmphasis`       |
| Vibrant content | `data-alt-state-vibrant-content` | `altStateVibrantContent` |

- The theme resolves the alt-state tokens only against `data-alt-state-material`. There is no fallback to `data-material`.
- An alt-state color without an alt-state material uses the default material `filled-1`. To keep the own material, set `data-alt-state-material` to the same value as `data-material`.
- Like all tokens, the alt-state tokens are inherited by the children.

## Interactive elements: choose one trigger

An interactive element triggers its alt state either with `:hover` or with `:checked` / active. It never uses both.

### Trigger `:hover`

The hover switches to the alt-state material and color.

- With alt-state attributes on the element itself, the hover uses the alt-state `-hovered` tokens.
- Without alt-state attributes, the hover uses the own `-hovered` tokens.
- Only the attributes of the element itself count. An alt state on an ancestor does not change the hover.
- The alt-state emphasis does not apply to the hover. A bold hover would shift the text.

Components: `DBButton`, `DBCustomButton` (button or link), `DBLink`, `DBCard` with `behavior="interactive"`, `DBAccordion`, `DBAccordionItem`, `DBInput` and `DBTextarea`.

A read-only `DBInput` / `DBTextarea` has no alt state and no surface: a transparent background, no hover and only a divider on the inline-start (the text color at 16%).

- These components render no alt state by default.
- With `altStateColor` or `altStateVibrantContent` they default `altStateMaterial` to their own material.
- `DBLink` always has an alt state: `altStateColor` defaults to `informational` (`primary` with `variant="brand"`), `altStateVibrantContent` to `true`, and `altStateMaterial` to the `material` prop.

```html
<!-- Hover keeps the ghost material and switches to the color "informational" -->
<button
	class="db-button"
	data-variant="ghost"
	data-material="transparent"
	data-alt-state-material="transparent"
	data-alt-state-adaptive-color="informational"
>
	Button
</button>

<!-- Hover switches to the material "vibrant" -->
<button
	class="db-button"
	data-material="filled-1"
	data-alt-state-material="vibrant"
	data-alt-state-adaptive-color="successful"
>
	Button
</button>
```

### Trigger `:checked` / active

The checked or active state uses the alt-state tokens. The hover always uses the own `-hovered` tokens.

- The checked or active state applies the alt-state emphasis: `data-alt-state-emphasis="high"` makes it bold.
- On hover, a checked element uses the alt-state `-hovered` tokens.
- These components always render an alt-state material, by default their own material or a checked material.

Components and their states:

| Component                                                 | State                           | Default alt-state material                |
| --------------------------------------------------------- | ------------------------------- | ----------------------------------------- |
| `DBTabs` / `DBTabItem`                                    | `aria-selected="true"`          | `transparent` (on `DBTabs`)               |
| `DBNavigationItem`, `DBControlPanelNavigationItem(Group)` | `aria-current="page"`, `active` | the own material (`transparent`)          |
| `DBBreadcrumbItem`                                        | `aria-current="page"`           | the own material (`transparent`)          |
| `DBTableRow` with `interactive`                           | checked row                     | `filled-2`, color `informational`         |
| `DBTag`, `DBCustomButton` with a toggle                   | `:checked`                      | `vibrant` / `inverted`                    |
| `DBCustomSelect` option                                   | `:checked`                      | `inverted` (checkbox), `filled-1` (radio) |
| `DBCheckbox`, `DBRadio`, `DBSwitch`                       | `:checked`                      | `inverted`, `vibrant` when valid/invalid  |

```html
<!-- The active item uses the alt state, the hover stays on the own tokens -->
<li
	class="db-navigation-item"
	data-material="transparent"
	data-alt-state-material="transparent"
	data-alt-state-adaptive-color="informational"
>
	<a href="#" aria-current="page">Navigation item</a>
</li>
```

`DBCheckbox`, `DBRadio` and `DBSwitch` render the alt-state attributes on the `<input>`, not on the wrapper. The tokens are inherited, so on the wrapper the label and slotted content would sit in the `inverted` / `vibrant` scope and lose their contrast. The label is always `outlined` and gets the color and vibrant content of the input.

With a valid / invalid state, the label and the unchecked control are tinted (`data-vibrant-content="true"`), and the checked control uses the `vibrant` material without vibrant content (the alt state):

```html
<div class="db-checkbox">
	<label
		for="checkbox-2"
		data-material="outlined"
		data-adaptive-color="critical"
		data-vibrant-content="true"
	>
		<input
			id="checkbox-2"
			type="checkbox"
			data-material="outlined"
			data-adaptive-color="critical"
			data-vibrant-content="true"
			data-alt-state-material="vibrant"
			data-alt-state-adaptive-color="critical"
			data-alt-state-vibrant-content="false"
		/>
		Checkbox
	</label>
</div>
```

## Non-interactive elements

A non-interactive element can use the alt state too, when it needs a second surface next to its own. It has no trigger: the alt-state tokens apply permanently.

Examples:

- the current crumb of `DBBreadcrumb` (`aria-current="page"`, not a link target),
- the strong sub-header of `DBTableHead` and the weak sub-header of a `zebra` `DBTable`,
- the weak sub-header row of `DBTableRow`.

## Hovered tokens

- `-hovered` tokens (`--db-bg-hovered`, `--db-text-hovered` and the alt-state variants) are reserved for an element whose background changes on hover.
- There is no hovered border token: a hover changes the background, the border stays.
- `--db-text-hovered` and `--db-visual-hovered` equal their `-default` tokens unless vibrant content sets a tinted hover color.
- A text-only element without a hovered background, such as a link, uses `--db-alt-state-text-default` on hover.
- There is no pressed state: `:active` uses the hovered tokens.

## Disabled

The disabled look is a mode of its own: `data-disabled="true"`. It is separate from the behavior, which stays native (`disabled` on a `<button>`, `<input>` or `<select>`, `aria-disabled="true"` on other elements).

- Every material and color has precomputed disabled tokens: `--db-text-disabled` and `--db-bg-disabled` (32% of the regular color), plus the same for the alt state (`--db-alt-state-text-disabled`, `--db-alt-state-bg-disabled`).
- `data-disabled="true"` points the regular tokens (`-default` and `-hovered`) of the element and of everything inside it to them: text and icons (`--db-visual-*`) to `--db-text-disabled`, the background to `--db-bg-disabled` and the border to `--db-border-decorative` (16%, like the disabled border in the design). Slotted content, icons and nested components follow without own selectors.
- It has the highest priority: it wins over low emphasis, vibrant content and the alt state, also in high contrast.
- `data-disabled="false"` opts a part out, for example a tooltip of a disabled button.
- The components render `data-disabled="true"` on their root while `disabled` is set. They keep the native attribute for the behavior.

```html
<!-- Behavior: native `disabled` on the input. Look: `data-disabled` on the wrapper -->
<div class="db-checkbox" data-material="filled-1" data-disabled="true">
	<label for="checkbox-1">
		<input id="checkbox-1" type="checkbox" disabled />
		Checkbox
	</label>
</div>

<!-- Your own component -->
<div data-material="filled-2" data-disabled="true">
	<p>Not available</p>
	<span data-disabled="false">Still readable</span>
</div>
```

## Hand-written markup

Without the components, set the attributes yourself and choose the role with `data-adaptive-coloring`:

| Role                                    | Use                                                                      |
| --------------------------------------- | ------------------------------------------------------------------------ |
| `container`, `text`                     | Static surface or text with the own tokens                               |
| `interactive-container`                 | Trigger `:hover`: own tokens, alt-state tokens with alt-state attributes |
| `interactive-text`                      | Trigger `:hover` for text: `--db-alt-state-text-default` on hover        |
| `own-interactive-container`             | Trigger `:checked` / active: the hover stays on the own tokens           |
| `alt-state-container`, `alt-state-text` | Checked / active state, or a non-interactive alt-state surface           |
| `alt-state-interactive-container`       | Checked / active state that hovers with the alt-state tokens             |

```html
<!-- A hand-written toggle: own hover, alt state when checked -->
<label
	data-adaptive-coloring="own-interactive-container"
	data-material="filled-1"
	data-alt-state-material="inverted"
>
	<input type="checkbox" />
	Toggle
</label>
```

For a checked element, switch the role to `alt-state-interactive-container`, for example with a class or with `:has(:checked)` in your own CSS.

## Component authors

The placeholders live in `packages/components/src/styles/adaptive/_component.scss`:

- `%adaptive-coloring-interactive-container` and `%adaptive-coloring-interactive-text` for the `:hover` trigger,
- `%adaptive-coloring-own-interactive-container` for the `:checked` / active trigger,
- `%adaptive-coloring-alt-state-container` and `%adaptive-coloring-alt-state-interactive-container` for the checked / active state and non-interactive alt-state surfaces,
- `%adaptive-coloring-alt-state-hover-container` for a part whose component root carries the alt state (select the root with `$alt-state-attributes`),
- `%disabled` (and the `disabled-tokens` mixin) for an element that is only disabled natively; it applies the same token remap as `data-disabled="true"` and resets the legacy `opacity`.

In the `.lite.tsx`, `getAltStateMaterial` (`src/utils`) returns the alt-state material of a `:hover` trigger: the explicit `altStateMaterial`, or the own material as soon as `altStateColor` or `altStateVibrantContent` is set.

The Storybook overview page of each component names its trigger in the section "Adaptive coloring". The source is `storybooks/_shared/overview/alt-state-triggers.json`. Add an entry when a component gets an alt state, and update it when the trigger changes.
