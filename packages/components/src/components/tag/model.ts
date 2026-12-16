import type {
	ClickEvent,
	ContentSlotProps,
	EmphasisProps,
	GlobalProps,
	GlobalState,
	IconProps,
	NoTextProps,
	OverflowProps,
	PropOverridesType,
	SemanticProps,
	ShowIconProps
} from '../../shared/model';
import type { DBTooltipProps } from '../tooltip/model';

export const TagBehaviorList = ['static', 'removable'] as const;
export type TagBehaviorType = (typeof TagBehaviorList)[number];

export type DBTagEventsProps = {
	/**
	 * If "removeButton" attribute is set this function will be called when user clicks cancel button inside the tag.
	 */
	onRemove?: (event?: ClickEvent<HTMLButtonElement> | void) => void;
	/**
	 * If "removeButton" attribute is set this function will be called when user clicks cancel button inside the tag.
	 */
	remove?: (event?: ClickEvent<HTMLButtonElement> | void) => void;
};

export type DBTagDefaultProps = {
	/**
	 *	Defines the behavior of the component:
	 *	- static: default behavior without remove button
	 *  - removable: add a remove button at the end of the tag
	 */
	behavior?: TagBehaviorType | string;

	/**
	 * Text of the remove button, shown with `behavior="removable"`.
	 * Used as its accessible name and as the text of its tooltip. Default: `Remove`.
	 */
	removeButton?: string;
	/**
	 * Enable/Disable icon for checkbox/radio inside tag.
	 */
	showCheckState?: boolean | string;
	/**
	 * Alternative for children to set content as property.
	 */
	text?: string;

	/**
	 * If "interactive" is set to true, you can pass a value to the underlying checkbox or radio input.
	 */
	value?: string;
};

/**
 * Mirrors the DOM tree of the remove button: `propOverrides.removeButton` targets the `<button>`,
 * `propOverrides.removeButton.tooltip` targets the `DBTooltip` inside of it.
 * The tooltip `variant` is not overridable: its text is the same as the button label, so `description` would announce it twice.
 */
export type DBTagPropOverridesType = PropOverridesType & {
	removeButton?: PropOverridesType & {
		tooltip?: Pick<
			DBTooltipProps,
			| 'id'
			| 'className'
			| 'emphasis'
			| 'placement'
			| 'showArrow'
			| 'wrap'
			| 'animation'
			| 'delay'
			| 'width'
		>;
	};
};

export type DBTagPropOverridesProps = {
	/**
	 * Allows overriding props of nested elements: `id`, `removeButton` (the remove `<button>`) and `removeButton.tooltip` (its `DBTooltip`, e.g. `emphasis`, `placement`). The text of the tooltip is taken from `removeButton`.
	 */
	propOverrides?: DBTagPropOverridesType;
};

export type DBTagProps = DBTagDefaultProps &
	GlobalProps &
	DBTagPropOverridesProps &
	IconProps &
	SemanticProps &
	OverflowProps &
	EmphasisProps &
	ShowIconProps &
	ContentSlotProps &
	DBTagEventsProps &
	NoTextProps;

export type DBTagDefaultState = {
	getRemoveButtonText: () => string;
	handleRemove: (event?: ClickEvent<HTMLButtonElement> | void) => void;
};

export type DBTagState = DBTagDefaultState & GlobalState;
