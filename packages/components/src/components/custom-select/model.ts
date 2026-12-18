import type {
	BaseFormProps,
	CloseEventState,
	CustomFormProps,
	DocumentScrollState,
	FormMessageProps,
	FormState,
	FromValidState,
	GeneralEvent,
	GlobalProps,
	GlobalState,
	IconProps,
	InputEvent,
	InteractionEvent,
	PlacementVerticalType,
	RequiredProps,
	ShowIconProps,
	ShowLabelProps,
	ValidationType,
	WidthType
} from '../../shared/model';
import type { CustomSelectDropdownWidthType } from '../custom-select-dropdown/model';
import type { DBCustomSelectFormFieldDefaultProps } from '../custom-select-form-field/model';
import type { DBCustomSelectListItemExtraProps } from '../custom-select-list-item/model';

export type CustomSelectOptionType = {
	/**
	 * Disables this option
	 */
	disabled?: boolean;

	/**
	 * Identifier for option
	 */
	id?: string;

	/**
	 * If the value is different from the label you want to show to the user.
	 */
	label?: string;

	/**
	 * The value for the option
	 */
	value?: string;
} & DBCustomSelectListItemExtraProps;

export const SelectedTypeList = ['amount', 'text', 'tag'] as const;
export type SelectedTypeType = (typeof SelectedTypeList)[number];

export type DBCustomSelectEvents = {
	/**
	 * Optional: if select-type="amount" when amount changes
	 * @param amount The amount of selected checkboxes
	 */
	onAmountChange?: (amount: number) => void;

	/**
	 * Optional: if select-type="amount" when amount changes
	 * @param amount The amount of selected checkboxes
	 */
	amountChange?: (amount: number) => void;
	/**
	 * Triggers after some option was clicked in dropdown
	 * @param values the changed values
	 */
	onOptionSelected?: (values: string[]) => void;
	/**
	 * Triggers after some option was clicked in dropdown
	 * @param values the changed values
	 */
	optionSelected?: (values: string[]) => void;

	/**
	 * Informs the user when dropdown was toggled.
	 */
	onDropdownToggle?: (event: GeneralEvent<HTMLDetailsElement>) => void;
	/**
	 * Informs the user when dropdown was toggled.
	 */
	dropdownToggle?: (event: GeneralEvent<HTMLDetailsElement>) => void;

	/**
	 * Informs the user when a search was performed.
	 */
	onSearch?: (event: InputEvent<HTMLInputElement>) => void;
	/**
	 * Informs the user when a search was performed.
	 */
	search?: (event: InputEvent<HTMLInputElement>) => void;
};

export type DBCustomSelectDefaultProps = {
	/**
	 * Optional: if select-type="amount" change the shown text
	 */
	amountText?: string;
	/**
	 * Overwrite the default aria-label (props.label) for the custom-select-list
	 */
	listLabel?: string;

	/**
	 * Label for the clear selection button
	 */
	clearSelectionText?: string;

	/**
	 * Changes the behavior of the dropdown with.
	 * Default: fixed 328px
	 * Auto: Based on the size of the form-field
	 */
	dropdownWidth?: CustomSelectDropdownWidthType | string;

	/**
	 * Width of the component. Auto width based on children size, full width based on parent elements width.
	 */
	formFieldWidth?: WidthType | string;

	/**
	 * Dropdown - hint if data has to be loaded
	 */
	loadingText?: string;

	/**
	 * Change the button text for mobile close
	 */
	mobileCloseButtonText?: string;

	/**
	 * Enables CustomSelect
	 */

	multiple?: boolean | string;
	/**
	 * Dropdown - hint if there are no options
	 */
	noResultsText?: string;
	/**
	 * Programmatically open the dropdown. May differ if you don't use onDropdownToggle.
	 */
	open?: boolean;

	/**
	 * You should pass in the options as an array.
	 */
	options?: CustomSelectOptionType[];

	/**
	 * The `placement` attributes values change the position to absolute and adds a transform based on the placement.
	 */
	placement?: PlacementVerticalType;

	/**
	 * Optional: if you use selectedType=tag and options, you need to set the removeTagsTexts for screen reader users
	 */
	removeTagsTexts?: string[];

	/**
	 * Optional: Change the filter function for the search input
	 */
	searchFilter?: (
		option: CustomSelectOptionType,
		filterText: string
	) => boolean;

	/**
	 * Search label
	 */
	searchLabel?: string;

	/**
	 * Search placeholder
	 */
	searchPlaceholder?: string;

	/**
	 * Optional: Prefill the value of the search input
	 */
	searchValue?: string;

	/**
	 * Select all checkbox label
	 */
	selectAllLabel?: string;

	/**
	 * Optional: If you want to show a custom label for the selected values.
	 * You need to define the empty state as well based on selected options.
	 */
	selectedLabels?: string;

	/**
	 * Optional: Prefix text announced by screen readers before the selection
	 * (e.g. "Selected").
	 */
	selectedPrefix?: string;

	/**
	 * Change the selected type for values shown in multi select
	 */
	selectedType?: SelectedTypeType;

	/**
	 * Show clear selection button (default:true). Hide it if you have very small inputs e.g. in tables.
	 */
	showClearSelection?: boolean;

	/**
	 * Dropdown - enable loading infotext and spinner
	 */
	showLoading?: boolean;

	/**
	 * Dropdown - enable no options infotext
	 */
	showNoResults?: boolean;

	/**
	 * Forces search in header.
	 */
	showSearch?: boolean;
	/**
	 * Forces select all checkbox (only for multiple).
	 */
	showSelectAll?: boolean;

	/**
	 * Optional: If you want to show a custom label based on the selected options.
	 */
	transformSelectedLabels?: (
		selectedOptions?: CustomSelectOptionType[]
	) => string;

	/**
	 * Initial value for multi select
	 */
	values?: string[];
};

export type DBCustomSelectProps = GlobalProps &
	CustomFormProps &
	BaseFormProps &
	RequiredProps &
	FormMessageProps &
	DBCustomSelectDefaultProps &
	DBCustomSelectEvents &
	DBCustomSelectFormFieldDefaultProps &
	IconProps &
	ShowIconProps &
	ShowLabelProps;

export type DBCustomSelectDefaultState = {
	_validity?: ValidationType;
	_values?: string[];
	_options?: CustomSelectOptionType[];
	_selectedOptions?: CustomSelectOptionType[];
	_hasNoOptions: boolean;
	_selectId?: string;
	_labelId?: string;
	_summaryId?: string;
	_placeholderId?: string;
	_selectedLabels?: string;
	_selectedLabelsId?: string;
	_infoTextId?: string;
	_internalChangeTimestamp: number;
	_documentClickListenerCallbackId?: string;
	_documentScrollListenerCallbackId?: string;
	handleDocumentScroll: (event: any) => void;
	_intersectionObserverCallbackId?: string;
	_resizeObserverCallbackId?: string;
	_searchValue?: string;
	_userInteraction?: boolean;
	getNativeSelectValue: () => string;
	syncNativeSelect: () => void;
	getOptionLabel: (option: CustomSelectOptionType) => string;
	getOptionChecked: (value?: string) => boolean;
	getTagRemoveLabel: (option: CustomSelectOptionType) => string;
	selectAllEnabled: boolean;
	searchEnabled: boolean;
	amountOptions: number;
	setDescById: (descId?: string) => void;
	handleTagRemove: (option: CustomSelectOptionType) => void;
	handleSummaryFocus: () => void;
	handleSelect: (value?: string) => void;
	handleSelectAll: (event: any) => void;
	handleClearAll: (event: any) => void;
	/**
	 * Toggles `tabindex`/`aria-disabled` on every `<button>` inside the field
	 * (tag remove buttons + clear button) based on `props.disabled`, so a
	 * disabled custom select exposes no keyboard- or pointer-reachable controls.
	 */
	syncDisabledButtons: () => void;
	handleDropdownToggle: (event: any) => void;
	handleDocumentClose: (event: any) => void;
	/**
	 * Whether the given event target is inside the custom select field. The tags
	 * and clear button render as siblings of the `<details>` element inside the
	 * wrapping `.db-custom-select-form-field`, so a plain `detailsRef.contains`
	 * check would wrongly treat them as outside and close the open dropdown.
	 */
	fieldContains: (target?: EventTarget | null) => boolean;
	/**
	 * Keeps the focus inside the field on mousedown. A press on a non-focusable
	 * part of the dropdown (scrollbar, padding, group title, label) and, in
	 * Safari, on a checkbox, radio or button would otherwise focus the nearest
	 * focusable ancestor, e.g. a `DBTabPanel` with `tabindex="0"`, and the
	 * `focusout` would close the dropdown (#8898). The default is prevented and
	 * the pressed control (or the control of a pressed label) is focused
	 * explicitly. Summary, text fields, native `<select>` and `contenteditable`
	 * elements keep their native behavior (caret placement, picker, editing).
	 * As a trade-off, text inside the dropdown (e.g. option labels) cannot be
	 * selected by dragging.
	 */
	handleDropdownMouseDown: (event: any) => void;
	handleOpenByKeyboardFocus: () => void;
	handleFocusFirstDropdownCheckbox: (activeElement?: Element) => void;
	handleKeyboardPress: (event: any) => void;
	handleFieldKeyboardPress: (event: any) => void;
	handleArrowDownUp: (event: any) => void;
	handleSearch: (event: any) => void;
	/** Applies a selection. `skipDebounce` is for external changes like autofill. */
	handleOptionSelected: (_values: string[], skipDebounce?: boolean) => void;
	/** Mirrors a value autofilled into the hidden native select into the state. */
	handleNativeSelectChange: (event: any) => void;
	getSelectAllLabel: () => string;
	selectAllChecked: boolean;
	selectAllIndeterminate: boolean;
	handleAutoPlacement: () => void;
};

export type DBCustomSelectState = DBCustomSelectDefaultState &
	GlobalState &
	FormState &
	FromValidState &
	CloseEventState<InteractionEvent<HTMLDetailsElement>> &
	DocumentScrollState;
