## HTML

For general installation and configuration take a look at the [components](https://www.npmjs.com/package/@db-ux/core-components) package.

### Use component

The header is placed inside the `<summary>` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

- Icons: `data-icon` / `data-icon-trailing` on `db-accordion-item-header-content`
- Start slot / end slot: place the element before / after `db-accordion-item-header-content` inside `db-accordion-item-header`
- Chevron in front for all items: `data-chevron-position="start"` on `db-accordion`

```html index.html
<!-- index.html -->
...
<body>
	<ul class="db-accordion" data-chevron-position="start">
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span
							class="db-accordion-item-header-content"
							data-icon="person"
						>
							Title 1
						</span>
					</span>
				</summary>
				<div>Content 1</div>
			</details>
		</li>
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title 2
						</span>
						<!-- end slot -->
						<span class="db-badge">New</span>
					</span>
				</summary>
				<div>Content 2</div>
			</details>
		</li>
	</ul>
</body>
```
