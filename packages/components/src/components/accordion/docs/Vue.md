## Vue

For general installation and configuration look at the [v-core-components](https://www.npmjs.com/package/@db-ux/v-core-components) package.

### Use component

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
		<DBAccordionItem text="Content 1">
			<template v-slot:header>
				<DBAccordionItemHeader text="Item 1" />
			</template>
		</DBAccordionItem>
		<DBAccordionItem text="Content 2">
			<template v-slot:header>
				<DBAccordionItemHeader text="Item 2" />
			</template>
		</DBAccordionItem>
	</DBAccordion>
</template>
```

### Chevron position

`chevronPosition="start"` on `DBAccordion` shows the chevron in front of the header for all items (default: `end`).

```vue
<DBAccordion chevronPosition="start">
	<DBAccordionItem text="Content 1">
		<template v-slot:header>
			<DBAccordionItemHeader text="Item 1" />
		</template>
	</DBAccordionItem>
</DBAccordion>
```
