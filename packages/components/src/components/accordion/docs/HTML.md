## HTML

For general installation and configuration look at the [components](https://www.npmjs.com/package/@db-ux/core-components) package.

### Use component

The accordion is a list of `details` elements. The summary content goes into a `db-accordion-item-header`, which only allows phrasing content: no headings and no interactive elements.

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
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title 2
						</span>
					</span>
				</summary>
				<div>Content 2</div>
			</details>
		</li>
	</ul>
</body>
```

For `behavior="single"`, give all `details` of one accordion the same, page-unique `name`.
