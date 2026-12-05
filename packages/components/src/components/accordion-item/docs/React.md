## React

For general installation and configuration look at the [react-core-components](https://www.npmjs.com/package/@db-ux/react-core-components) package.

### Use component

#### With header

Use the `header` slot with `DBAccordionItemHeader`. It only allows phrasing content: no headings and no interactive elements.

```tsx App.tsx
// App.tsx
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion>
		<DBAccordionItem
			header={<DBAccordionItemHeader>Title</DBAccordionItemHeader>}
		>
			Content
		</DBAccordionItem>
	</DBAccordion>
);
export default App;
```

#### Deprecated: `headline` and `headlinePlain`

`headline` and `headlinePlain` still work, but are deprecated and will be removed in the next major version. Replace them with `header`, e.g. `headlinePlain="Title"` with `header={<DBAccordionItemHeader text="Title" />}`.

#### Deprecated: `disabled`

`disabled` still works, but is deprecated and will be removed in the next major version. `<summary>` has no native disabled state, so keyboard, find in page and `behavior="single"` still toggle the item. Don't render content that is not available, or explain inside the item why it isn't.

#### Controlled

If you pass `open`, the item is controlled and has to follow `onToggle`. The browser also changes the open state natively, e.g. when a sibling closes the item in an accordion with `behavior="single"`, and `onToggle` reports these changes as well. For items opened via `initOpenIndex`, `onToggle` is called once on load.

```tsx App.tsx
// App.tsx
import { useState } from "react";
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/react-core-components";

const App = () => {
	const [open, setOpen] = useState(false);

	return (
		<DBAccordion>
			<DBAccordionItem
				header={<DBAccordionItemHeader text="Title" />}
				open={open}
				onToggle={setOpen}
			>
				Content
			</DBAccordionItem>
		</DBAccordion>
	);
};
export default App;
```
