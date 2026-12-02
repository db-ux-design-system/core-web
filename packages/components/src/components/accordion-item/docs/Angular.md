## Angular

For general installation and configuration look at the [ngx-core-components](https://www.npmjs.com/package/@db-ux/ngx-core-components) package.

### Load component

```ts app.component.ts
// app.component.ts
import { DBAccordion, DBAccordionItem } from '@db-ux/ngx-core-components';

@Component({
  // ...
  standalone: true,
  imports: [..., DBAccordion, DBAccordionItem],
  // ...
})
```

### Use component

#### With Content Projection

```html app.component.html
<!-- app.component.html -->
<db-accordion>
	<db-accordion-item>
		<ng-container *headline>Title</ng-container>
		Content
	</db-accordion-item>
</db-accordion>
```

#### With attributes

```html app.component.html
<!-- app.component.html -->
<db-accordion>
	<db-accordion-item
		headlinePlain="Title"
		content="Content"
	></db-accordion-item>
</db-accordion>
```

#### Controlled

If you pass `open`, the item is controlled and has to follow `(toggle)`. The browser also changes the open state natively, e.g. when a sibling closes the item in an accordion with `behavior="single"`, and `(toggle)` reports these changes as well. For items opened via `initOpenIndex`, `(toggle)` is emitted once on load.

```html app.component.html
<!-- app.component.html -->
<db-accordion>
	<db-accordion-item
		headlinePlain="Title"
		[open]="open"
		(toggle)="open = $event"
	>
		Content
	</db-accordion-item>
</db-accordion>
```

```ts app.component.ts
// app.component.ts
export class AppComponent {
	open = false;
}
```
