/* eslint-disable @typescript-eslint/no-explicit-any */

import { Assign, IconTypes, LooseAutocomplete } from '@db-ux/core-foundations';

export interface GlobalProps {
	/**
	 * default slot
	 */

	children?: any;

	/**
	 * React specific for adding className to the component.
	 */
	className?: string;

	/**
	 * Workaround for TypeScript using class for all components.
	 */
	class?: string | any;

	/**
	 * [ID](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id) of the component, generated automatically for some components as a fallback if unset.
	 */
	id?: string;

	/**
	 * Before using please check for the [accessibility concerns](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus#accessibility_concerns)
	 */
	autofocus?: boolean | string;

	/**
	 * Allows overriding specific props on nested elements or internal component structure. Currently only supports propOverrides.id
	 */
	propOverrides?: PropOverridesType;
}

export type StartSlotProps = {
	/**
	 * Slot for start content, for example add a custom component between an icon and a label.
	 */
	startSlot?: any;
};

export type EndSlotProps = {
	/**
	 * Slot for end content, for example add a custom component between an icon and a label.
	 */
	endSlot?: any;
};

// We just use id for now, maybe we extend this in the future to provide overrides for inner HTML Tags
export type PropOverridesType = Pick<GlobalProps, 'id'>;

export const ContrastList = ['max', 'min'] as const;
export type ContrastType = (typeof ContrastList)[number];

export const MaterialList = [
	'filled-1',
	'filled-2',
	'filled-3',
	'vibrant',
	'origin',
	'inverted',
	'outlined',
	'semi-transparent',
	'transparent',
	'auto'
] as const;
export type MaterialType = (typeof MaterialList)[number];

/**
 * `auto`: the component sets no value of its own and takes it from the
 * surrounding element (the attribute is not rendered).
 */
export type AutoType = 'auto';

/** The concrete (palette) colors of the adaptive theme. */
export const BaseColorList = [
	'grey',
	'red',
	'green',
	'yellow',
	'orange',
	'burgundy',
	'pink',
	'violet',
	'blue',
	'cyan',
	'turquoise'
] as const;

/**
 * Semantic colors every theme maps onto one of the base colors (e.g.
 * `primary` -> `red`). There is no `brand` color: a theme picks its brand
 * color by mapping `primary`.
 */
export const SemanticColorList = [
	'neutral',
	'primary',
	'informational',
	'successful',
	'warning',
	'critical'
] as const;

export const ColorList = [...BaseColorList, ...SemanticColorList] as const;

/** The built-in adaptive color names. */
export type BaseColorType = (typeof ColorList)[number];

/**
 * Empty by design: a theme or consuming app augments this interface with its
 * own custom color names so they autocomplete on the `color` prop. Mirrors
 * `OverwriteIcons` in `@db-ux/core-foundations`.
 */
export interface OverwriteColors {}

type InternalColors = Assign<
	{
		types: BaseColorType | LooseAutocomplete;
	},
	OverwriteColors
>;

/**
 * Adaptive color for the `color` prop. The built-in `BaseColorType` names
 * autocomplete, while any custom color string (from a consumer's theme) is
 * still accepted via `LooseAutocomplete`. Uses the same pattern as `IconTypes`.
 */
export type ColorType = InternalColors['types'] | AutoType;

/**
 * Content emphasis of the adaptive coloring (`data-emphasis`): `low` uses the
 * low-emphasis text color, `high` a bold font weight, `auto` inherits.
 */
export const ContentEmphasisList = ['low', 'high', 'auto'] as const;
export type ContentEmphasisType = (typeof ContentEmphasisList)[number];

/** `true` / `false` or `auto` (inherit) for the vibrant-content mode. */
export type VibrantContentType = boolean | AutoType | string;

export type GlobalState = {
	_id?: string;
};

export type MaterialState = {
	_getMaterial: () => MaterialType | undefined;
};
export type ColorState = {
	_getColor: () => ColorType | undefined;
};
/**
 * For components whose `data-vibrant-content` has a default (derived from
 * other props or states); returns the attribute value.
 */
export type VibrantContentState = {
	_getVibrantContent: () => string | undefined;
};
export type AltStateMaterialState = {
	_getAltStateMaterial: () => MaterialType | undefined;
};
export type AltStateColorState = {
	_getAltStateColor: () => ColorType | undefined;
};
/**
 * Adaptive color/material for a form component's `<label>`. The "above" label
 * is a standalone block pinned to `grey`/`filled-1`; the "floating" label
 * takes the field's color/material (so it sits correctly on the field surface).
 */
export type LabelAdaptiveState = {
	_getLabelColor: () => ColorType | undefined;
	_getLabelMaterial: () => MaterialType | undefined;
};
export type AltStateMaterialProps = {
	/**
	 * The material of the alternative state. A component triggers it either
	 * with the hover (e.g. a button) or with the checked / active state (e.g.
	 * the active tab or a checked checkbox). Without an alt-state material the
	 * alt-state tokens use `filled-1`, so components default it to their own
	 * material where needed; `auto` renders none.
	 */
	altStateMaterial?: MaterialType;
	/**
	 * The color of the alternative state (hover or checked / active, depending
	 * on the component).
	 */
	altStateColor?: ColorType;
	/**
	 * The content emphasis of the checked / active state, e.g. `high` for a
	 * bold active tab. The hover keeps the font weight.
	 */
	altStateEmphasis?: ContentEmphasisType;
	/**
	 * The vibrant-content mode of the alternative state (hover and checked /
	 * active).
	 */
	altStateVibrantContent?: VibrantContentType;
};

export type AltStateEmphasisState = {
	_getAltStateEmphasis: () => ContentEmphasisType | undefined;
};

export type ShowIndicatorProps = {
	/**
	 * Shows the indicator of the active item. Set it to `false` to mark the
	 * active item by its colors only.
	 */
	showIndicator?: boolean | string;
};

export const SemanticList = [
	'adaptive',
	'neutral',
	'critical',
	'informational',
	'warning',
	'successful'
] as const;
export type SemanticType = (typeof SemanticList)[number];
export type SemanticProps = {
	/**
	 * The semantic defines the default variants for most components.
	 */
	semantic?: SemanticType;
};

export type IconProps = {
	/**
	 * Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.
	 */
	icon?: IconTypes;
};

export type ShowIconProps = {
	/**
	 * Enables or disables the visibility of the icon. The default value depends on the component.
	 * For many components this property is optional to reflect Figma properties.
	 */
	showIcon?: boolean | string;
};

export type ShowIconLeadingProps = {
	/**
	 * Enables or disables the visibility of the leading icon.
	 * For many components this property is optional to reflect Figma properties.
	 */
	showIconLeading?: boolean | string;
};

export type ShowIconTrailingProps = {
	/**
	 * Enables or disables the visibility of the trailing icon.
	 * For many components this property is optional to reflect Figma properties.
	 */
	showIconTrailing?: boolean | string;
};

export type IconLeadingProps = {
	/**
	 * Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.
	 */
	iconLeading?: IconTypes;
};

export type IconTrailingProps = {
	/**
	 * Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.
	 */
	iconTrailing?: IconTypes;
};

export const SpacingList = ['medium', 'small', 'large', 'none'] as const;
export type SpacingType = (typeof SpacingList)[number];

export type SpacingProps = {
	/**
	 * The spacing attribute changes the padding of the component.
	 */
	spacing?: SpacingType | string;
};
export const MarginList = ['medium', 'small', 'large', 'none'] as const;
export type MarginType = (typeof MarginList)[number];

export type MarginProps = {
	/**
	 * The margin attribute changes the margin of the component.
	 */
	margin?: MarginType;
};

export const ShellControlPanelDesktopPosition = ['top', 'left'] as const;
export type ShellControlPanelDesktopPositionType =
	(typeof ShellControlPanelDesktopPosition)[number];

export const ShellControlPanelMobilePosition = ['top', 'bottom'] as const;
export type ShellControlPanelMobilePositionType =
	(typeof ShellControlPanelMobilePosition)[number];

export const PlacementHorizontalList = [
	'left',
	'right',
	'left-start',
	'left-end',
	'right-start',
	'right-end'
] as const;
export type PlacementHorizontalType = (typeof PlacementHorizontalList)[number];

export const PlacementVerticalList = [
	'top',
	'bottom',
	'top-start',
	'top-end',
	'bottom-start',
	'bottom-end'
] as const;
export type PlacementVerticalType = (typeof PlacementVerticalList)[number];

export const PlacementList = [
	...PlacementHorizontalList,
	...PlacementVerticalList
] as const;
export type PlacementType = (typeof PlacementList)[number];
export type PlacementProps = {
	/**
	 * The `placement` attributes values change the position to absolute and adds a transform based on the placement.
	 */
	placement?: PlacementType;
};

export type NavigationBehaviorState = {
	handleNavigationItemClick: (event: any) => void;
};

export type GapProps = {
	/**
	 * If the absolute element should have a gap between the parent element.
	 */
	gap?: boolean | string;
};

export const GapSpacingList = [
	'none',
	'3x-large',
	'2x-large',
	'x-large',
	'large',
	'medium',
	'small',
	'x-small',
	'2x-small',
	'3x-small'
] as const;
export type GapSpacingType = (typeof GapSpacingList)[number];
export type GapSpacingProps = {
	/**
	 * Set the gap/spacing between elements
	 */
	gap?: GapSpacingType;
};

export type OverflowProps = {
	/**
	 * The overflow attribute sets a max-width and longer text will be dotted.
	 */
	overflow?: boolean | string;
};

export type WrapProps = {
	/**
	 * Determines whether the text should wrap when its parent container is too small, preventing overflow.
	 */
	wrap?: boolean | string;
};

export const OrientationList = ['horizontal', 'vertical'] as const;
export type OrientationType = (typeof OrientationList)[number];
export type OrientationProps = {
	/**
	 * Change the orientation. Defaults to horizontal.
	 */
	orientation?: OrientationType;
};

export const WidthList = ['full', 'auto'] as const;
export type WidthType = (typeof WidthList)[number];
export type WidthProps = {
	/**
	 * Width of the component. Auto width based on children size, full width based on parent elements width.
	 */
	width?: WidthType | string;
};

export const HeightList = ['full', 'auto'] as const;
export type HeightType = (typeof HeightList)[number];
export type HeightProps = {
	/**
	 * Height of the component. Auto height based on children size, full height based on parent elements height.
	 */
	height?: HeightType;
};

export const MaxWidthList = ['full', 'medium', 'large', 'small'] as const;
export type MaxWidthType = (typeof MaxWidthList)[number];

export type ContainerWidthProps = {
	/**
	 * Set max width for the component
	 */
	width?: MaxWidthType;
};

export const PopoverDelayList = ['none', 'slow', 'fast'] as const;
export type PopoverDelayType = (typeof PopoverDelayList)[number];
export const PopoverWidthList = ['auto', 'fixed'] as const;
export type PopoverWidthType = (typeof PopoverWidthList)[number];
export type PopoverProps = {
	/**
	 * Disable animation
	 */
	animation?: boolean | string;
	/**
	 * Use fixed with for default max-width
	 */
	width?: PopoverWidthType;

	/**
	 * If the floating element is inside a fixed container we might need to force absolute position
	 */
	forceAbsolute?: boolean | string;
} & DelayProps;

export type DelayProps = {
	/**
	 * Add a delay before showing the component
	 */
	delay?: PopoverDelayType;
};

export type NameProps = {
	/**
	 * The name attribute gives the name of the element to group it.
	 */
	name?: string;
};

export type NameState = {
	_name?: string;
	handleNameAttribute: () => void;
};

export type ContentSlotProps = {
	/**
	 * Default slot which is used to pass in additional content.
	 */
	content?: any;
};

export const SizeList = ['small', 'medium'] as const;
export type SizeType = (typeof SizeList)[number];

export type SizeProps = {
	/**
	 * The size attribute changes the font-size and other related sizes of the component.
	 */
	size?: SizeType;
};

/**
 * Next-gen appearance props: the `material` and adaptive `color` that drive the
 * generated role variables (`--db-bg-*`, `--db-on-bg-*`, `--db-border*`, ...).
 *
 * Use this on its own for components whose `size` is not the adaptive scale
 * (e.g. the form fields `input`/`select`, whose `size` is the native numeric
 * attribute). Components on the adaptive `size` scale use `AdaptiveDefaultProps`,
 * which bundles `size` with these props.
 */
export type MaterialProps = {
	/** The adaptive material; `auto` (or unset) takes it from the surrounding element. */
	material?: MaterialType;
	/** The adaptive color; `auto` (or unset) takes it from the surrounding element. */
	color?: ColorType;
	/**
	 * Switches the text, icon and border colors to the tinted (vibrant) colors
	 * of the current `color`, bound as `data-vibrant-content`. Has no effect on
	 * neutral colors and in high contrast mode. The default depends on the
	 * component (e.g. `true` for an infotext or a field with a validation
	 * state); `auto` takes it from the surrounding element.
	 */
	vibrantContent?: VibrantContentType;
	/**
	 * The content emphasis (`data-emphasis`): `low` for the low-emphasis text
	 * color (wins over `vibrantContent`), `high` for a bold font weight, `auto`
	 * (or unset) takes it from the surrounding element. `DBBadge`, `DBTag`,
	 * `DBDivider` and `DBTooltip` keep their own `emphasis` prop; wrap them in
	 * an element with `data-emphasis` instead.
	 */
	emphasis?: ContentEmphasisType;
};

export const EmphasisList = ['weak', 'strong'] as const;
export type EmphasisType = (typeof EmphasisList)[number];
export type EmphasisProps = {
	/**
	 * The emphasis attribute divides in between a weak or strong importance.
	 */
	emphasis?: EmphasisType;
};

export const ValidationList = ['invalid', 'valid', 'no-validation'] as const;
export type ValidationType = (typeof ValidationList)[number];

/**
 * Properties to control the required state and its visual annotation for input components.
 */
export type RequiredProps = {
	/**
	 * When the required attribute specified, the user will be required to fill the form element before submitting the form.
	 * The form element will be marked semantically as required and by default also visually with an asterisk '*' next to the label (unless the property `showRequiredAsterisk` is also set with the value `false`).
	 */
	required?: boolean | string;
	/**
	 * This attribute allows to specify whether a form field which is marked as required will show a visual indicator (an asterisk '*').
	 * It allows to prevent adding the visual indicator but still keep the field semantically required by setting its value to `false`.
	 * By default, its value is `true`, so the asterisk is shown when `required` is set.
	 */
	showRequiredAsterisk?: boolean | string;
};
export type ShowLabelProps = {
	/**
	 * Enables/disables the visibility of the label
	 */
	showLabel?: boolean | string;
};

export type ValueProps = {
	/**
	 * The value property is to receive results from the native form element.
	 */
	value?: any;
};

export type DisabledProps = {
	/**
	 * The disabled attribute can be set to keep a user from clicking on the item.
	 */
	disabled?: boolean | string;
};

export type BaseFormProps = {
	/**
	 * The label attribute specifies the caption of the form element.
	 */
	label?: string;

	/**
	 * The name attribute gives the name of the form control, as used in form submission and in the form element's elements object.
	 */
	name?: string;
} & DisabledProps;

export type CustomFormProps = {
	/**
	 * Overwrites auto handling for aria-describedby.
	 */
	ariaDescribedBy?: string;
	/**
	 * 	Associates the control with a form element
	 */
	form?: string;

	/**
	 * Marks an input element as invalid (red) / valid (green) / no-validation (grey). Overwrites the :user-valid selector.
	 */
	validation?: ValidationType;
};

export type FormProps = CustomFormProps &
	BaseFormProps &
	RequiredProps &
	ShowLabelProps &
	ValueProps;

export const FieldSizingList = ['fixed', 'content'] as const;
export type FieldSizingType = (typeof FieldSizingList)[number];

export type FormTextProps = {
	/**
	 * Maximum length (number of characters) of value
	 */
	maxLength?: number | string;
	/**
	 * Minimum length (number of characters) of value
	 */
	minLength?: number | string;
	/**
	 * Maximum length (number of characters) of value
	 */
	maxlength?: number | string;
	/**
	 * Minimum length (number of characters) of value
	 */
	minlength?: number | string;
	/**
	 * The disabled attribute can be set to keep a user from edit on the form element
	 */
	readOnly?: boolean | string;
	/**
	 * The disabled attribute can be set to keep a user from edit on the form element
	 */
	readonly?: boolean | string;

	/**
	 * Adds shrinkwrap for input and textarea: https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing
	 */
	fieldSizing?: FieldSizingType;
};

export type FormSizeProps = {
	/**
	 * Size of the control
	 */
	size?: number;
};

export type FormCheckProps = {
	/**
	 * Define the radio or checkbox elements checked state
	 */
	checked?: boolean | string;
};

export const LabelVariantList = ['above', 'floating'] as const;
export type LabelVariantType = (typeof LabelVariantList)[number];

export const LabelVariantHorizontalList = ['leading', 'trailing'] as const;
export type LabelVariantHorizontalType =
	(typeof LabelVariantHorizontalList)[number];

export const AutoCompleteList = [
	'off',
	'on',
	'name',
	'honorific-prefix',
	'given-name',
	'additional-name',
	'family-name',
	'honorific-suffix',
	'nickname',
	'email',
	'username',
	'new-password',
	'current-password',
	'one-time-code',
	'organization-title',
	'organization',
	'street-address',
	'shipping',
	'billing',
	'address-line1',
	'address-line2',
	'address-line3',
	'address-level4',
	'address-level3',
	'address-level2',
	'address-level1',
	'country',
	'country-name',
	'postal-code',
	'cc-name',
	'cc-given-name',
	'cc-additional-name',
	'cc-family-name',
	'cc-number',
	'cc-exp',
	'cc-exp-month',
	'cc-exp-year',
	'cc-csc',
	'cc-type',
	'transaction-currency',
	'transaction-amount',
	'language',
	'bday',
	'bday-day',
	'bday-month',
	'bday-year',
	'sex',
	'tel',
	'tel-country-code',
	'tel-national',
	'tel-area-code',
	'tel-local',
	'tel-extension',
	'impp',
	'url',
	'photo',
	'webauthn'
] as const;
export type AutoCompleteType = (typeof AutoCompleteList)[number];
export type FormMessageProps = {
	/**
	 * Change the variant of the label to float or hidden
	 */
	variant?: LabelVariantType;
	/**
	 * Text that appears in the form control when it has no value set
	 */
	placeholder?: string;
	/**
	 * Optional helper message for form components
	 */
	message?: string;

	/**
	 * Helper message for valid form components
	 */
	validMessage?: string;

	/**
	 * Helper message for invalid form components
	 */
	invalidMessage?: string;

	/**
	 * Set/overwrite icon for helper message for form components
	 */
	messageIcon?: IconTypes;

	/**
	 * See https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete
	 */
	autocomplete?: string | AutoCompleteType;
	/**
	 * See https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete
	 */
	autoComplete?: string | AutoCompleteType;

	/**
	 * Enables or disables the visibility of the message.
	 */
	showMessage?: boolean | string;
};

export type FromValidState = {
	hasValidState: () => boolean;
	handleValidation: () => void;
	_invalidMessage?: string;
};

export type ResetIdState = {
	resetIds: () => void;
};

export type FormState = {
	_messageId?: string;
	_validMessageId?: string;
	_invalidMessageId?: string;
	_descByIds?: string;
	_value?: string;
	_invalidMessage?: string;
	/**
	 * https://www.davidmacd.com/blog/test-aria-describedby-errormessage-aria-live.html
	 * Currently VoiceOver isn't supporting changes from aria-describedby.
	 * This is an internal Fallback
	 */
	_voiceOverFallback?: string;

	/**
	 * We use this to remove form event listener
	 */
	abortController?: AbortController;
} & ResetIdState;

export type InitializedState = {
	/**
	 * Internal flag, set in `onMount`. Logic that needs the mounted component (e.g. the ref) checks it.
	 */
	_hasMounted: boolean;
};

export const LinkTargetList = ['_self', '_blank', '_parent', '_top'] as const;
export type LinkTargetType = (typeof LinkTargetList)[number];
export const LinkReferrerPolicyList = [
	'no-referrer',
	'no-referrer-when-downgrade',
	'origin',
	'origin-when-cross-origin',
	'same-origin',
	'strict-origin',
	'strict-origin-when-cross-origin',
	'unsafe-url'
] as const;
export type LinkReferrerPolicyType = (typeof LinkReferrerPolicyList)[number];
export type LinkProps = {
	/**
	 * Disables the link.
	 */
	disabled?: boolean | string;
	/**
	 * The [URL that the hyperlink points to](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href).
	 */
	href?: string;
	/**
	 * Hints for the human [language of the linked page or document](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang).
	 */
	hreflang?: string;
	/**
	 * Where to open the linked URL, as the name for a [browsing context](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target).
	 */
	target?: LinkTargetType;
	/**
	 * The relationship of the linked URL as space-separated link types.
	 */
	rel?: string;
	/**
	 * How much of the referrer to send when following the link.
	 * @deprecated use `referrerPolicy` instead
	 */
	referrerpolicy?: LinkReferrerPolicyType;
	/**
	 * How much of the referrer to send when following the link.
	 */
	referrerPolicy?: LinkReferrerPolicyType;
};

export type RoleProps = {
	/**
	 * Sets aria role based on [`aria-role`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles).
	 */
	role?: string;
};

export type TextProps = {
	/**
	 * Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.
	 */
	text?: string;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export type GeneralEvent<T> = Event;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export type GeneralKeyboardEvent<T> = KeyboardEvent;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export type ClickEvent<T> = MouseEvent;
export type ClickEventProps<T> = {
	/**
	 * React specific onClick to pass to forward ref.
	 */
	onClick?: (event: ClickEvent<T>) => void;
	click?: (event: ClickEvent<T>) => void;
};

export type ClickEventState<T> = {
	handleClick: (event: ClickEvent<T> | any) => void;
};

export type ToggleEventProps = {
	toggle?: (open: boolean) => void;
	onToggle?: (open: boolean) => void;
};

export type ToggleEventState<T> = {
	handleToggle: (event?: ClickEvent<T> | any) => void;
};

export type CloseEventProps<T> = {
	/**
	 * Function to handle button click (close).
	 */
	onClose?: (event?: T) => void;
	/**
	 * Function to handle button click (close).
	 */
	close?: (event?: T) => void;
};

export type CloseEventState<T> = {
	handleClose: (event?: T | void, forceClose?: boolean) => void;
};

export type CancelEventProps<T> = {
	/**
	 * Called when the native cancel event fires (e.g. Escape key on a dialog).
	 * Call event.preventDefault() to veto the native close.
	 */
	onCancel?: (event: GeneralEvent<T>) => void;
	/**
	 * Called when the native cancel event fires (e.g. Escape key on a dialog).
	 * Call event.preventDefault() to veto the native close.
	 */
	cancel?: (event: GeneralEvent<T>) => void;
};

/**
 * Shared internal state for the native `<dialog>`-based components (DBDialog and
 * DBDrawer). Both drive the same open/click/cancel handlers and the id fallback,
 * so they extend this instead of duplicating the shape. The Escape-close fallback
 * is registered at document scope (id held in `_documentKeydownListenerCallbackId`)
 * rather than via an element `keydown` handler, so a non-modal dialog (which does
 * not trap focus) still dismisses on Escape from an element outside it.
 */
export type DialogDrawerDefaultState = {
	resetId: () => void;
	/**
	 * Syncs the native `<dialog>` open state to `props.open` via
	 * `syncDialogOpenState`, opening modally (`showModal()`) or non-modally
	 * (`show()`) per `isNotModal()`. Runs from an effect that observes `open`
	 * only: modality is an open-time decision of the native `<dialog>` and cannot
	 * be switched while open without a close()+reopen (which flickers, resets
	 * focus and fires an extra close/cancel), so a `backdrop` change on an open
	 * dialog updates only its appearance until the consumer closes and reopens.
	 */
	handleDialogOpen: () => void;
	handleClick: (event: ClickEvent<HTMLDialogElement> | any) => void;
	handleCancel: (event: GeneralEvent<HTMLDialogElement> | any) => void;
	isNotModal: () => boolean;
	_documentKeydownListenerCallbackId?: string;
};

export const AlignmentList = ['start', 'center', 'end'] as const;
export type AlignmentType = (typeof AlignmentList)[number];
export type AlignmentProps = {
	/**
	 * Define the content alignment
	 */
	alignment?: AlignmentType | string;
};

export type ActiveProps = {
	/**
	 * If the tab is checked/active.
	 */
	active?: boolean | string;
};

export type InputEvent<T> = Event;
export type InputEventProps<T> = {
	input?: (event: InputEvent<T>) => void;
	onInput?: (event: InputEvent<T>) => void;
};

export type InputEventState<T> = {
	handleInput: (event: InputEvent<T> | any, reset?: boolean) => void;
};

export type ChangeEvent<T> = Event;
export type ChangeEventProps<T> = {
	change?: (event: ChangeEvent<T>) => void;
	onChange?: (event: ChangeEvent<T>) => void;
};

export type ChangeEventState<T> = {
	handleChange: (event: ChangeEvent<T> | any, reset?: boolean) => void;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export type InteractionEvent<T> = FocusEvent;

export type FocusEventProps<T> = {
	blur?: (event: InteractionEvent<T>) => void;
	onBlur?: (event: InteractionEvent<T>) => void;
	focus?: (event: InteractionEvent<T>) => void;
	onFocus?: (event: InteractionEvent<T>) => void;
};

export type FocusEventState<T> = {
	handleBlur: (event: InteractionEvent<T> | any) => void;
	handleFocus: (event: InteractionEvent<T> | any) => void;
};

export type InnerCloseButtonProps = {
	/**
	 * The closeButtonId attribute changes the id inside the close button.
	 */
	closeButtonId?: string;
	/**
	 * The closeButtonText attribute changes the text inside the close button.
	 */
	closeButtonText?: string;
};

export type DrawerHeaderSlotProps = {
	/**
	 * Text to pass in a headline for the drawer header.
	 */
	drawerHeaderText?: string;

	/**
	 * Slot to fully replace the drawer header, e.g. to add action elements or a
	 * subtitle next to the close button. Used as a fallback when `drawerHeaderText`
	 * is not set. When this slot is used, you must provide the close button
	 * yourself (e.g. via `DBDrawerHeader`), and `closeButtonId` / `closeButtonText`
	 * have no effect.
	 *
	 * Named `header` so it matches the `DBDrawer` `header` slot it forwards into:
	 * the Stencil runtime cannot forward slotted content to a differently named
	 * slot (`<slot name="a" slot="b">`), so the names are kept consistent across
	 * the forwarding chain.
	 */
	header?: any;

	/**
	 * Disables the default drawer header and enables you to pass in a custom DBDrawerHeader
	 */
	showDrawerHeaderSlot?: string | boolean;
};

export type NavigationBackButtonProps = {
	/**
	 * The backButtonId attribute changes the id inside the back button.
	 */
	backButtonId?: string;
	/**
	 * The backButtonText attribute changes the text inside the back button.
	 */
	backButtonText?: string;
};

export type ControlPanelProps = {
	/**
	 * Slot to pass in the DBControlPanelBrand component
	 */
	brand?: any;
	/**
	 * Slot to pass in a meta navigation.
	 * Desktop: Above the regular control-panel-desktop
	 * Mobile: Inside the drawer
	 */
	meta?: any;
	/**
	 * Slot to pass one or more elements like DBButton (e.g. search) as actions-1.
	 * Desktop: Shown next to the main-navigation
	 * Mobile: Shown next to the control-panel-brand
	 */
	actions1?: any;
	/**
	 * Slot to pass one or more elements like DBButton (e.g. profile, language, etc.) as actions-2.
	 * Desktop: Shown separated by divider at the end of the control-panel-desktop
	 * Mobile: Shown inside the drawer at the bottom.
	 */
	actions2?: any;
	/**
	 * Slot to pass an anchor or link to skip the navigation and jump to main content.
	 */
	skipNavigation?: any;
};

export type NoTextProps = {
	/**
	 * Define the text next to the icon specified via the icon Property to get hidden.
	 */
	noText?: boolean | string;
};

export type ValueLabelType = {
	value: string;
	label?: string;
};

export type OverflowScrollButtonProps = {
	/**
	 * Change amount of scroll distance when clicking on an overflow scroll arrow button.
	 */
	arrowScrollDistance?: number | string;

	/**
	 * Set the text for the scroll left button
	 */
	scrollLeftText?: string;

	/**
	 * Set the text for the scroll right button
	 */
	scrollRightText?: string;
};

export type OverflowScrollButtonState = {
	scroll: (left?: boolean) => void;
	showScrollLeft?: boolean;
	showScrollRight?: boolean;
	evaluateScrollButtons: (tabList: Element) => void;
};

export type SidebarProps = {
	/**
	 * Set the expanded/collapsed state initially for the left sidebar
	 */
	expanded?: boolean | string;

	/**
	 * Set the tooltip for the expand/collapse button
	 */
	expandButtonTooltip?: string;

	/**
	 * Set the tooltip for the expand/collapse button based on the state. (only react|vue)
	 */
	expandButtonTooltipFn?: (open: boolean) => string;

	/**
	 * Set the tooltip for the expand/collapse button based on the state. (only react|vue)
	 */
	onExpandButtonTooltipFn?: (open: boolean) => string;
};

export type SidebarState = {
	_open: boolean;
	getToggleButtonText: () => string;
};

export const NavigationItemGroupVariantList = [
	'popover',
	'tree',
	'drilldown'
] as const;
export type NavigationItemGroupVariantType =
	(typeof NavigationItemGroupVariantList)[number];

export type NavigationItemGroupVariant = {
	/**
	 * Selects the navigation interaction model: `popover` shows sub-items
	 * in a flyout menu, `tree` shows a collapsible tree structure.
	 * Note: This selects an interaction model, not just a visual variant.
	 */
	variant?: NavigationItemGroupVariantType;
};

export const CollapsibleBehaviorList = ['single', 'multiple'] as const;
export type CollapsibleBehaviorType = (typeof CollapsibleBehaviorList)[number];

export type CollapsibleBehaviorProps = {
	/**
	 * To allow multiple items open at the same time or only 1 item
	 * @default 'multiple'
	 */
	behavior?: CollapsibleBehaviorType;
};

export type DocumentScrollState = {
	_documentScrollListenerCallbackId?: string;
	handleDocumentScroll: (event: any, parent?: HTMLElement) => void;
	_intersectionObserverCallbackId?: string;
	_resizeObserverCallbackId?: string;
};

export type PopoverState = {
	handleEscape: (event: any) => void;
	handleAutoPlacement: (parent?: HTMLElement) => void;
	handleEnter: (parent?: HTMLElement, manualOpen?: boolean) => void;
	handleLeave: (event?: any, manualOpen?: boolean) => void;
} & DocumentScrollState;

/**
 * @deprecated The Patternhub has been removed and no component reads this
 * property anymore. Will be removed with the next major version.
 */
export interface PatternhubProps {
	/**
	 * @deprecated Has no effect anymore.
	 */
	isPatternhub?: boolean;
}

export type DBTableCellProps = {
	/**
	 * The **`colSpan`** read-only property of the HTMLTableCellElement interface represents the number of columns this cell must span; this lets the cell occupy space across multiple columns of the table.
	 *
	 * [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/colSpan)
	 */
	colSpan?: number | string;

	/**
	 * Lowercase HTML attribute alternative to `colSpan`. Use this in template languages that require lowercase attributes (e.g. Angular, Vue).
	 * If both `colSpan` and `colspan` are provided, `colSpan` takes precedence.
	 *
	 * [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/colSpan)
	 */
	colspan?: number | string;

	/**
	 * The **`headers`** property of the HTMLTableCellElement interface contains a list of IDs of th elements that are _headers_ for this specific cell.
	 *
	 * [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/headers)
	 */
	headers?: string;

	/**
	 * The **`rowSpan`** read-only property of the HTMLTableCellElement interface represents the number of rows this cell must span; this lets the cell occupy space across multiple rows of the table.
	 *
	 * [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/rowSpan)
	 */
	rowSpan?: number | string;
	/**
	 * Lowercase HTML attribute alternative to `rowSpan`. Use this in template languages that require lowercase attributes (e.g. Angular, Vue).
	 * If both `rowSpan` and `rowspan` are provided, `rowSpan` takes precedence.
	 *
	 * [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/rowSpan)
	 */
	rowspan?: number | string;

	/**
	 * Set the horizontal alignment of the cell content.
	 */
	horizontalAlignment?: AlignmentType;
	/**
	 * Set the vertical alignment of the cell content.
	 */
	verticalAlignment?: AlignmentType;
};
