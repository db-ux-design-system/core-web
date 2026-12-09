## Vue

For general installation and configuration look at the [v-core-components](https://www.npmjs.com/package/@db-ux/v-core-components) package.

### Use component

#### With header

Use the `header` slot with `DBAccordionItemHeader`. It only allows phrasing content: no headings and no interactive elements.

```vue App.vue
<!-- App.vue -->
<script>
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/v-core-components";
</script>

<template>
	<DBAccordion>
		<DBAccordionItem>
			<template v-slot:header>
				<DBAccordionItemHeader>Title</DBAccordionItemHeader>
			</template>
			Content
		</DBAccordionItem>
	</DBAccordion>
</template>
```

#### Deprecated: `headline` and `headlinePlain`

The `headline` slot and `headlinePlain` still work, but are deprecated and will be removed in the next major version. Replace them with the `header` slot.

#### Disabled

`disabled` keeps the item from being opened by mouse, keyboard, find in page or `initOpenIndex`. The header is skipped in the tab order (`tabindex="-1"`), but stays in the accessibility tree and is announced as unavailable; the content is inert. An open item (`open` / `defaultOpen`) stays open, and `behavior="single"` can still close it. Explain inside the item or next to the accordion why it isn't available.

#### Controlled

If you pass `open`, the item is controlled and has to follow `onToggle`. The browser also changes the open state natively, e.g. when a sibling closes the item in an accordion with `behavior="single"`, and `onToggle` reports these changes as well. For items opened via `initOpenIndex`, `onToggle` is called once on load.

```vue App.vue
<!-- App.vue -->
<script setup>
import { ref } from "vue";
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/v-core-components";

const open = ref(false);
const toggle = (value) => {
	open.value = value;
};
</script>

<template>
	<DBAccordion>
		<DBAccordionItem :open="open" :onToggle="toggle">
			<template v-slot:header>
				<DBAccordionItemHeader text="Title" />
			</template>
			Content
		</DBAccordionItem>
	</DBAccordion>
</template>
```
