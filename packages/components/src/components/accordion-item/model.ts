import type {
	GlobalProps,
	InitializedState,
	NameProps,
	NameState,
	TextProps,
	ToggleEventProps,
	ToggleEventState
} from '../../shared/model';

export type DBAccordionItemDefaultProps = {
	/**
	 * Initial state for the accordion item
	 */
	defaultOpen?: boolean;
	/**
	 * State for the accordion item. A controlled item has to follow `onToggle`,
	 * because the browser also closes it natively, e.g. when a sibling of an
	 * accordion with `behavior="single"` opens.
	 */
	open?: boolean | string;
	/**
	 * Keeps the item from being opened by mouse, keyboard, find in page or
	 * `initOpenIndex`. The header is skipped in the tab order, but announced
	 * as unavailable; the content is inert. An open item (`open` / `defaultOpen`)
	 * stays open, and `behavior="single"` can still close it.
	 * Explain inside the item or next to the accordion why it isn't available.
	 */
	disabled?: boolean | string;
	/**
	 * Content of the summary as slot, use `DBAccordionItemHeader`.
	 * Phrasing content only: no headings and no interactive elements
	 * (buttons, links, inputs), because the summary is exposed as a button.
	 * Don't combine it with the deprecated `headline` or `headlinePlain`.
	 */
	header?: any;
	/**
	 * Title of the accordion-item as slot
	 * @deprecated Use `header` slot with `DBAccordionItemHeader` instead. Will be removed in the next major version.
	 */
	headline?: any;
	/**
	 * Title of the accordion-item as plain text
	 * @deprecated Use `header` slot with `DBAccordionItemHeader` (e.g. its `text` property) instead. Will be removed in the next major version.
	 */
	headlinePlain?: string;
} & TextProps;

export type DBAccordionItemProps = DBAccordionItemDefaultProps &
	GlobalProps &
	ToggleEventProps &
	NameProps;

export type DBAccordionItemDefaultState = {
	_open?: boolean;
	/**
	 * Synchronizes the internal open state with the native `open` property of
	 * the details element. The browser changes it without a click on our
	 * summary, e.g. when a sibling of an exclusive group (`name`) opens or
	 * when the parent accordion sets it via `initOpenIndex`. Reports such a
	 * change via `onToggle` and only writes the internal state when the item
	 * is uncontrolled (`open` is not set). Ignores toggle events of nested
	 * details elements, which React dispatches through its component tree.
	 */
	handleDetailsToggle: (event?: Event | any) => void;
};

export type DBAccordionItemState = DBAccordionItemDefaultState &
	ToggleEventState<HTMLElement> &
	InitializedState &
	NameState;
