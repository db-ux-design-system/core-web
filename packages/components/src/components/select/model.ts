import type {
	ChangeEventProps,
	ChangeEventState,
	ClickEventProps,
	ClickEventState,
	FocusEventProps,
	FocusEventState,
	FormMessageProps,
	FormProps,
	FormSizeProps,
	FormState,
	FromValidState,
	GlobalProps,
	GlobalState,
	IconProps,
	InitializedState,
	InputEventProps,
	InputEventState,
	ShowIconProps
} from '../../shared/model';

export type DBSelectDefaultProps = {
	/**
	 * Enables multiple select.
	 * If no `size` is set, `size="1"` is rendered so that browsers supporting it show a drop-down instead of a list box.
	 * Browsers without that support (currently Firefox, Safari support is in development) show a single-row list box, set `size` explicitly (e.g. `size={4}`) to get a multi-row list box.
	 */
	multiple?: boolean;

	/**
	 * If you don't/can't use children/slots you can pass in the options as an array.
	 */
	options?: DBSelectOptionType[];

	/**
	 * Controls whether the empty placeholder option is shown in the dropdown after the user's selection of another option.
	 * By default, it is shown for non-required selects and hidden for required selects.
	 * Set to `true` to always show or `false` to always hide the empty option.
	 *
	 * Note: The empty option is only rendered when `variant === 'floating'` or a `placeholder` is set.
	 * Setting `showEmptyOption` alone has no effect if neither of these conditions is met.
	 */
	showEmptyOption?: boolean;
};

export type DBSelectOptionType = {
	/**
	 * Identifier for option
	 */
	id?: string;

	/**
	 * Disables this option
	 */
	disabled?: boolean;

	/**
	 * Selects this option
	 */
	selected?: boolean;

	/**
	 * If the value is different from the label you want to show to the user.
	 */
	label?: string;

	/**
	 * If you want to use optgroup you can nest options here.
	 */
	options?: DBSelectOptionType[];

	/**
	 * The main value you select, will be shown as default label if no label is set.
	 */
	value: string | string[] | number;
};

export type DBSelectProps = GlobalProps &
	ClickEventProps<HTMLSelectElement> &
	ChangeEventProps<HTMLSelectElement> &
	FocusEventProps<HTMLSelectElement> &
	InputEventProps<HTMLSelectElement> &
	FormProps &
	IconProps &
	FormMessageProps &
	DBSelectDefaultProps &
	ShowIconProps &
	FormSizeProps;

export type DBSelectDefaultState = {
	_placeholderId: string;
	getOptionLabel: (option: DBSelectOptionType) => string;
	shouldShowEmptyOption: () => boolean;
};

export type DBSelectState = DBSelectDefaultState &
	GlobalState &
	ClickEventState<HTMLSelectElement> &
	ChangeEventState<HTMLSelectElement> &
	FocusEventState<HTMLSelectElement> &
	InputEventState<HTMLSelectElement> &
	FormState &
	InitializedState &
	FromValidState;
