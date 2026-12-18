## HTML

For general installation and configuration take a look at the [components](https://www.npmjs.com/package/@db-ux/core-components) package.

### General

If you use `containerSize !== full` you are able to overwrite the `max-width` with `--db-drawer-max-width:` CSS variable.

### Use component

Use [Invoker Commands](https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API) (`command` and
`commandfor` HTML attributes) to declaratively connect buttons with the `<dialog>` element via its `id`. The
built-in commands for `<dialog>` are `show-modal`, `close` and `request-close` (`request-close` is recommended over
`close`).

Prefer `request-close` for close buttons: it fires a `cancel` event before closing, so you can veto the close with
`event.preventDefault()`. `close` dismisses the drawer immediately without that opportunity.

There is **no** built-in command to open a drawer non-modally (`backdrop="none"`, `variant="inside"` or
`position="absolute"`, via `dialog.show()`). For that, open it from your own code (e.g. the framework `open` property)
or wire a [custom command](https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API#custom_commands) - a
`command` value starting with `--` dispatches a `command` event on the target that you handle yourself:

```html
<button class="db-button" command="--show" commandfor="my-drawer">
	Open Drawer
</button>
<script>
	document
		.querySelector("#my-drawer")
		.addEventListener("command", (event) => {
			if (event.command === "--show") {
				event.currentTarget.show();
			}
		});
</script>
```

`dialog.show()` does not make the rest of the page inert. A drawer with `data-variant="inside"` or
`data-position="absolute"` still covers content, so set the [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert)
attribute on that content while the drawer is open (the rest of the page for `inside`, the other children of the parent
element for `absolute`) and remove it again on `close`. The framework components do this for you.

```html index.html
<!-- index.html -->
...
<body>
	<button class="db-button" command="show-modal" commandfor="my-drawer">
		Open Drawer
	</button>
	<dialog
		id="my-drawer"
		class="db-drawer"
		data-backdrop="strong"
		closedby="any"
		aria-labelledby="my-drawer-heading"
	>
		<article class="db-drawer-container">
			<header class="db-drawer-header">
				<div id="my-drawer-heading" class="db-drawer-header-content">
					<h2>Drawer title</h2>
				</div>
				<button
					class="db-button is-icon-text-replace"
					data-icon="cross"
					data-variant="ghost"
					type="button"
					command="request-close"
					commandfor="my-drawer"
				>
					Close
				</button>
			</header>
			<div class="db-drawer-content">My Drawer content</div>
		</article>
	</dialog>
</body>
```

### Ponyfill

Two fallbacks ship for browser features that our [Browserslist](https://browsersl.ist) targets do not fully cover yet
(currently blocked by Firefox ESR). Both live in dedicated files so they can be deleted in one step.

| File                                    | Missing feature                           | Deleted when                                     | Behaviour without native support                                                                                                                    |
| --------------------------------------- | ----------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `utils/dialog/ponyfill.ts`              | `closedby` attribute and Invoker Commands | every Browserslist target supports both features | `data-closedby="not-supported"` is set on the drawer, and a click on a `command="request-close"` button calls `requestClose()` on the drawer itself |
| `styles/internal/_dialog-ponyfill.scss` | `closedby` attribute                      | every Browserslist target supports `closedby`    | the close button gets a hit area covering the area outside the drawer box, so clicking the backdrop still closes the drawer                         |

The `utils/dialog/ponyfill.ts` fallback covers a `command="request-close"` button that sits **inside** the drawer (the built-in close button and any request-close control you place in the header or content). It does **not** cover an external invoker placed outside the drawer (e.g. `<button command="request-close" commandfor="my-drawer">` elsewhere on the page): its click never reaches the drawer's listener, so in browsers without Invoker Commands support it does nothing. Native support handles external invokers, and for unsupported targets you wire them yourself with the feature-detection fallback shown below.

If you do need to provide support for [browser versions that haven't implemented Invoker Commands](https://caniuse.com/wf-invoker-commands), add a feature detection fallback in JavaScript (see example below) or the [polyfill `invokers-polyfill`](https://github.com/keithamus/invokers-polyfill).

In plain HTML you wire these fallbacks yourself: mark the drawer when `closedby` is unsupported (so the CSS backdrop fallback applies) and fall back to event handlers when Invoker Commands are unsupported:

```html index.html
<!-- index.html -->
<script>
	const drawer = document.querySelector("#my-drawer");

	/*
	 * Feature detection for the `closedby` attribute:
	 * If the browser does not support it, mark the drawer so the shipped CSS
	 * backdrop fallback (gated on `[data-closedby="not-supported"]`) extends
	 * the close button's hit area over the backdrop.
	 */
	if (!("closedBy" in HTMLDialogElement.prototype)) {
		drawer?.setAttribute("data-closedby", "not-supported");

		/*
		 * A non-modal drawer (backdrop="none", variant="inside" or
		 * position="absolute", opened via show()) does not dismiss on Escape
		 * natively - only modal drawers (showModal()) do - and without
		 * `closedby` the browser adds no light-dismiss. Close it on Escape
		 * yourself. Register at DOCUMENT scope, not on the drawer: a non-modal
		 * drawer does not trap focus, so once focus moves to a control outside
		 * it, Escape fires on that element and an element-scoped listener would
		 * never run. Guard so it acts only while the drawer is open, only when
		 * it is not `:modal` (modal drawers keep their native Escape), and not
		 * when the Escape landed inside another dialog.
		 */
		document.addEventListener("keydown", (event) => {
			if (event.key !== "Escape" || !drawer?.open) return;
			if (drawer.matches(":modal")) return;
			const targetDialog = event.target?.closest?.("dialog");
			if (targetDialog && targetDialog !== drawer) return;
			drawer.requestClose?.();
		});
	}

	/*
	 * Feature detection for Invoker Commands:
	 * If the browser does not support the `command` and `commandfor`
	 * HTML attributes, we fall back to JavaScript event handlers.
	 */
	if (!("commandForElement" in HTMLButtonElement.prototype)) {
		document
			.querySelectorAll('[commandfor="my-drawer"][command="show-modal"]')
			.forEach((button) => {
				button.addEventListener("click", () => {
					drawer?.showModal?.();
				});
			});
		document
			.querySelectorAll(
				'[commandfor="my-drawer"][command="request-close"]'
			)
			.forEach((button) => {
				button.addEventListener("click", () => {
					drawer?.requestClose?.();
				});
			});
	}
</script>
```
