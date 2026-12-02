## Angular

For general installation and configuration look at the [ngx-core-components](https://www.npmjs.com/package/@db-ux/ngx-core-components) package.

### Load component

```ts app.component.ts
// app.component.ts
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from '@db-ux/ngx-core-components';

@Component({
  // ...
  standalone: true,
  imports: [..., DBAccordion, DBAccordionItem, DBAccordionItemHeader],
  // ...
})
```

### Use component

```html app.component.html
<!-- app.component.html -->
<db-accordion>
	<db-accordion-item text="Content 1">
		<db-accordion-item-header
			header
			text="Item 1"
		></db-accordion-item-header>
	</db-accordion-item>
	<db-accordion-item text="Content 2">
		<db-accordion-item-header
			header
			text="Item 2"
		></db-accordion-item-header>
	</db-accordion-item>
</db-accordion>
```

### Chevron position

`chevronPosition="start"` on `db-accordion` shows the chevron in front of the header for all items (default: `end`).

```html
<db-accordion chevronPosition="start">
	<db-accordion-item text="Content 1">
		<db-accordion-item-header
			header
			text="Item 1"
		></db-accordion-item-header>
	</db-accordion-item>
</db-accordion>
```
