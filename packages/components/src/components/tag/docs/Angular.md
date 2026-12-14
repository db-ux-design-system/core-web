## Angular

For general installation and configuration take a look at the [ngx-core-components](https://www.npmjs.com/package/@db-ux/ngx-core-components) package.

### Load component

```ts app.component.ts
// app.component.ts
import { DBTag } from '@db-ux/ngx-core-components';

@Component({
  // ...
  standalone: true,
  imports: [..., DBTag],
  // ...
})
```

### Use component

```html app.component.html
<!-- app.component.html -->
<db-tag><db-button>Tag as Button</db-button></db-tag>
<db-tag>
	<db-link> Tag as Link </db-link>
</db-tag>
<db-tag><db-checkbox>Tag as Checkbox</db-checkbox></db-tag>
<db-tag><db-radio>Tag as Radio</db-radio></db-tag>
<db-tag>Static Tag</db-tag>
<db-tag [overflow]="true"><span>Static Tag with overflow</span></db-tag>
```

### Customize the remove button tooltip

The text of the remove button and its tooltip comes from `removeButton`. Use `propOverrides.removeButton.tooltip` to change the tooltip. It supports `id`, `className`, `emphasis`, `placement`, `showArrow`, `wrap`, `animation`, `delay` and `width`. `propOverrides.removeButton.id` sets the `id` of the remove `<button>`. The tooltip `variant` is fixed to `label` and can't be overridden, because its text is the button label and would be announced twice otherwise. See the example "Remove Button Tooltip" for the usage.

```html app.component.html
<!-- app.component.html -->
<db-tag
	behavior="removable"
	removeButton="Remove Strong Tooltip"
	[propOverrides]="{
		removeButton: { tooltip: { emphasis: 'strong', placement: 'bottom' } }
	}"
	>Strong Tooltip</db-tag
>
```
