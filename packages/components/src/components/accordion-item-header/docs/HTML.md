## HTML

For general installation and configuration take a look at the [components](https://www.npmjs.com/package/@db-ux/core-components) package.

### Use component

The header is placed inside the `<summary>` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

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
