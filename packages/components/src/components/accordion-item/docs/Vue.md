## Vue

For general installation and configuration look at the [v-core-components](https://www.npmjs.com/package/@db-ux/v-core-components) package.

### Use component

#### With Slots

```vue App.vue
<!-- App.vue -->
<script>
import { DBAccordion, DBAccordionItem } from "@db-ux/v-core-components";
</script>

<template>
	<DBAccordion>
		<DBAccordionItem>
			<template v-slot:headline>Title</template>
			Content
		</DBAccordionItem>
	</DBAccordion>
</template>
```

#### With attributes

```vue App.vue
<!-- App.vue -->
<script>
import { DBAccordion, DBAccordionItem } from "@db-ux/v-core-components";
</script>

<template>
	<DBAccordion>
		<DBAccordionItem headline="Title" content="Content"></DBAccordionItem>
	</DBAccordion>
</template>
```

#### Controlled

If you pass `open`, the item is controlled and has to follow `onToggle`. The browser also changes the open state natively, e.g. when a sibling closes the item in an accordion with `behavior="single"`, and `onToggle` reports these changes as well. For items opened via `initOpenIndex`, `onToggle` is called once on load.

```vue App.vue
<!-- App.vue -->
<script setup>
import { ref } from "vue";
import { DBAccordion, DBAccordionItem } from "@db-ux/v-core-components";

const open = ref(false);
const toggle = (value) => {
	open.value = value;
};
</script>

<template>
	<DBAccordion>
		<DBAccordionItem headlinePlain="Title" :open="open" :onToggle="toggle">
			Content
		</DBAccordionItem>
	</DBAccordion>
</template>
```
