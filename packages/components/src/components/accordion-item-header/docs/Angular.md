## Angular

For general installation and configuration take a look at the [ngx-core-components](https://www.npmjs.com/package/@db-ux/ngx-core-components) package.

### Load component

```ts app.component.ts
// app.component.ts
import {
	DBAccordionItem,
	DBAccordionItemHeader,
	DBBadge
} from '@db-ux/ngx-core-components';

@Component({
  // ...
  imports: [..., DBAccordionItem, DBAccordionItemHeader, DBBadge],
  standalone: true
  // ...
})
```

### Use component

The header is placed inside the `<summary>` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

```html app.component.html
<!-- app.component.html -->
<db-accordion-item>
	<ng-container *headline>
		<db-accordion-item-header>
			Title
			<db-badge end-slot>New</db-badge>
		</db-accordion-item-header>
	</ng-container>
	Content
</db-accordion-item>
```
