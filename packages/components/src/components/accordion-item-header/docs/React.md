## React

For general installation and configuration take a look at the [react-core-components](https://www.npmjs.com/package/@db-ux/react-core-components) package.

### Use component

The header is placed inside the `<summary>` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

- `iconLeading` / `iconTrailing` show an icon before / after the text (toggle with `showIconLeading` / `showIconTrailing`)
- `chevronPosition="start"` shows the chevron in front of the header (default: `end`)

```tsx App.tsx
// App.tsx
import {
	DBAccordionItem,
	DBAccordionItemHeader,
	DBBadge
} from "@db-ux/react-core-components";

const App = () => (
	<DBAccordionItem
		header={
			<DBAccordionItemHeader
				iconLeading="account"
				chevronPosition="start"
				endSlot={<DBBadge>New</DBBadge>}
			>
				Title
			</DBAccordionItemHeader>
		}
	>
		Content
	</DBAccordionItem>
);

export default App;
```
