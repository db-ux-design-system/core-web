## Vue

For general installation and configuration take a look at the [v-core-components](https://www.npmjs.com/package/@db-ux/v-core-components) package.

### Use component

The header is placed inside the `<summary>` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

```vue App.vue
<!-- App.vue -->
<script>
import {
	DBAccordionItem,
	DBAccordionItemHeader,
	DBBadge
} from "@db-ux/v-core-components";
</script>

<template>
	<DBAccordionItem>
		<template v-slot:headline>
			<DBAccordionItemHeader>
				Title
				<template v-slot:endSlot><DBBadge>New</DBBadge></template>
			</DBAccordionItemHeader>
		</template>
		Content
	</DBAccordionItem>
</template>
```
