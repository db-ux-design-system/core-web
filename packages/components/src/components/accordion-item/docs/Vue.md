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
