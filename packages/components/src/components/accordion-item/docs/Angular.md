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

#### With header

Use the `header` slot with `db-accordion-item-header`. It only allows phrasing content: no headings and no interactive elements.

```html app.component.html
<!-- app.component.html -->
<db-accordion>
	<db-accordion-item>
		<db-accordion-item-header header>Title</db-accordion-item-header>
		Content
	</db-accordion-item>
</db-accordion>
```

#### Deprecated: `headline` and `headlinePlain`

`*headline` and `headlinePlain` still work, but are deprecated and will be removed in the next major version. Replace them with the `header` slot.

#### Deprecated: `disabled`

`disabled` still works, but is deprecated and will be removed in the next major version. `<summary>` has no native disabled state, so keyboard, find in page and `behavior="single"` still toggle the item. Don't render content that is not available, or explain inside the item why it isn't.
