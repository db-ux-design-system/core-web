## HTML

For general installation and configuration take a look at the [components](https://www.npmjs.com/package/@db-ux/core-components) package.

### Use component

The header is placed inside the `<summary>` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

- Icons: `data-icon` / `data-icon-trailing` on `db-accordion-item-header-content`
- Chevron in front: `data-chevron-position="start"` on `db-accordion-item-header`

```html index.html
<!-- index.html -->
...
<body>
	<ul class="db-accordion">
		<li class="db-accordion-item">
			<details>
				<summary>
					<span
						class="db-accordion-item-header"
						data-chevron-position="start"
					>
						<span
							class="db-accordion-item-header-content"
							data-icon="account"
						>
							Title 1
						</span>
					</span>
				</summary>
				<div>Content 1</div>
			</details>
		</li>
	</ul>
</body>
```
