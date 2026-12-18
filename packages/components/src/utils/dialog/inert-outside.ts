/**
 * Makes the content behind a non-modal `<dialog>` inert while it is open.
 *
 * `dialog.show()` (used by non-modal drawers to stay out of the top layer) does
 * not make the rest of the document inert like `showModal()` does, so keyboard
 * and screen reader focus can move to content that is visually covered by the
 * drawer's backdrop (see #3412). Setting the native `inert` attribute on that
 * content restores the modal behavior without moving the dialog to the top layer.
 *
 * The elements this module marks are tracked per dialog, so elements a consumer
 * made inert on their own are never touched and stay inert after release.
 */

type InertRecord = {
	elements: HTMLElement[];
	returnFocus?: HTMLElement;
};

const records = new WeakMap<HTMLDialogElement, InertRecord>();

/**
 * @internal
 * Resolves the element an absolutely positioned dialog is laid out in: its
 * parent, skipping a custom element host with `display: contents`
 * (Angular/Stencil), which does not create a containing block.
 */
export const resolveDialogContainer = (
	dialog?: HTMLDialogElement | null
): HTMLElement | null => {
	let parent = dialog?.parentElement ?? null;
	if (parent && getComputedStyle(parent).display === 'contents') {
		parent = parent.parentElement;
	}
	return parent;
};

/**
 * @internal
 * Sets `inert` on everything inside `root` except the dialog (and its
 * ancestors up to `root`), by walking from the dialog up to `root` and marking
 * the siblings on every level. Idempotent while the dialog stays open.
 *
 * @param dialog The open `<dialog>`
 * @param root Boundary of the area to make inert, e.g. `document.body` or the
 * container of an absolutely positioned drawer
 * @param returnFocus Element that had focus before the dialog opened. Native
 * focus restoration on `close()` cannot reach it while it is still inert, so
 * `releaseOutsideInert` restores it as a fallback.
 */
export const setOutsideInert = (
	dialog?: HTMLDialogElement | null,
	root?: HTMLElement | null,
	returnFocus?: Element | null
): void => {
	if (!dialog || !root || records.has(dialog) || !root.contains(dialog)) {
		return;
	}

	const elements: HTMLElement[] = [];
	let node: Element = dialog;
	while (node !== root && node.parentElement) {
		const parent: HTMLElement = node.parentElement;
		for (const sibling of Array.from(parent.children)) {
			if (
				sibling !== node &&
				sibling instanceof HTMLElement &&
				!sibling.inert
			) {
				sibling.inert = true;
				elements.push(sibling);
			}
		}
		node = parent;
	}

	records.set(dialog, {
		elements,
		returnFocus:
			returnFocus instanceof HTMLElement && !dialog.contains(returnFocus)
				? returnFocus
				: undefined
	});
};

/**
 * @internal
 * Removes the `inert` attributes set by `setOutsideInert` for this dialog and,
 * if focus got lost (it is on `<body>` or still inside the closed dialog),
 * moves it back to the element that had focus before the dialog opened.
 */
export const releaseOutsideInert = (
	dialog?: HTMLDialogElement | null
): void => {
	const record = dialog ? records.get(dialog) : undefined;
	if (!dialog || !record) {
		return;
	}
	records.delete(dialog);

	for (const element of record.elements) {
		element.inert = false;
	}

	const { returnFocus } = record;
	const active = document.activeElement;
	const focusLost =
		!active || active === document.body || dialog.contains(active);
	if (!dialog.open && focusLost && returnFocus?.isConnected) {
		returnFocus.focus();
	}
};
