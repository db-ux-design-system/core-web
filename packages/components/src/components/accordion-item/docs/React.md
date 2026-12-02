## React

For general installation and configuration look at the [react-core-components](https://www.npmjs.com/package/@db-ux/react-core-components) package.

### Use component

#### With Slots

```tsx App.tsx
// App.tsx
import { DBAccordion, DBAccordionItem } from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion>
		<DBAccordionItem headline="Title">Content</DBAccordionItem>
	</DBAccordion>
);
export default App;
```

#### With attributes

```tsx App.tsx
// App.tsx
import { DBAccordion, DBAccordionItem } from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion>
		<DBAccordionItem headline="Title" content="Content" />
	</DBAccordion>
);
export default App;
```

#### Controlled

If you pass `open`, the item is controlled and has to follow `onToggle`. The browser also changes the open state natively, e.g. when a sibling closes the item in an accordion with `behavior="single"`, and `onToggle` reports these changes as well. For items opened via `initOpenIndex`, `onToggle` is called once on load.

```tsx App.tsx
// App.tsx
import { useState } from "react";
import { DBAccordion, DBAccordionItem } from "@db-ux/react-core-components";

const App = () => {
	const [open, setOpen] = useState(false);

	return (
		<DBAccordion>
			<DBAccordionItem
				headlinePlain="Title"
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
