## React

For general installation and configuration look at the [react-core-components](https://www.npmjs.com/package/@db-ux/react-core-components) package.

### Use component

```tsx App.tsx
// App.tsx
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion>
		<DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
			Content 1
		</DBAccordionItem>
		<DBAccordionItem header={<DBAccordionItemHeader text="Item 2" />}>
			Content 2
		</DBAccordionItem>
	</DBAccordion>
);
export default App;
```

### Chevron position

`chevronPosition="start"` on `DBAccordion` shows the chevron in front of the header for all items (default: `end`), keeping its open/close rotation.

```tsx
<DBAccordion chevronPosition="start">
	<DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
		Content 1
	</DBAccordionItem>
</DBAccordion>
```

### With `items`

Pass a `header` object with the properties of `DBAccordionItemHeader`. `headlinePlain` still works, but is deprecated.

```tsx App.tsx
// App.tsx
import { DBAccordion } from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion
		items={[
			{
				header: { text: "Item 1", iconLeading: "account" },
				text: "Content 1"
			},
			{ header: { text: "Item 2" }, text: "Content 2" }
		]}
	/>
);
export default App;
```
