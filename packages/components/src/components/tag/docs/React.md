## React

For general installation and configuration take a look at the [react-core-components](https://www.npmjs.com/package/@db-ux/react-core-components) package.

### Use component

```tsx App.tsx
// App.tsx
import { DBTag } from "@db-ux/react-core-components";

const App = () => (
	<>
		<DBTag>
			<DBButton>Tag as Button</DBButton>
		</DBTag>
		<DBTag>
			<DBLink>Tag as Link</DBLink>
		</DBTag>
		<DBTag>
			<DBCheckbox>Tag as Checkbox</DBCheckbox>
		</DBTag>
		<DBTag>
			<DBRadio>Tag as Radio</DBRadio>
		</DBTag>
		<DBTag>Static Tag</DBTag>
		<DBTag overflow={true}>
			<span>Static Tag with overflow</span>
		</DBTag>
	</>
);

export default App;
```

### Customize the remove button tooltip

The text of the remove button and its tooltip comes from `removeButton`. Use `propOverrides.removeButton.tooltip` to change the look of the tooltip, e.g. `emphasis` or `placement`. `propOverrides.removeButton.id` sets the `id` of the remove `<button>`. The tooltip `variant` is fixed to `label` and can't be overridden, because its text is the button label and would be announced twice otherwise. See the example "Remove Button Tooltip" for the usage.
