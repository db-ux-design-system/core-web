## HTML

For general installation and configuration look at the [components](https://www.npmjs.com/package/@db-ux/core-components) package.

### Use component

An accordion item is a list item inside a `ul.db-accordion`. The summary content goes into a `db-accordion-item-header`, which only allows phrasing content: no headings and no interactive elements.

```html index.html
<!-- index.html -->
...
<body>
	<ul class="db-accordion">
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title
						</span>
					</span>
				</summary>
				<div>Content</div>
			</details>
		</li>
	</ul>
</body>
```
