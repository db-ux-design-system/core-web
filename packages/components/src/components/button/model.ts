import { LooseAutocomplete } from '@db-ux/core-foundations';
import type {
	AltStateColorState,
	AltStateMaterialProps,
	AltStateMaterialState,
	ClickEventProps,
	ColorState,
	EndSlotProps,
	GlobalProps,
	GlobalState,
	IconLeadingProps,
	IconProps,
	IconTrailingProps,
	LinkTargetType,
	MaterialProps,
	MaterialState,
	NoTextProps,
	ShowIconLeadingProps,
	ShowIconProps,
	ShowIconTrailingProps,
	SizeProps,
	StartSlotProps,
	TextProps,
	WidthProps,
	WrapProps
} from '../../shared/model';

export const ButtonVariantList = [
	'outlined',
	'brand',
	'filled',
	'ghost',
	'auto'
] as const;
export type ButtonVariantType = (typeof ButtonVariantList)[number];

export const ButtonTypeList = ['button', 'reset', 'submit'] as const;
export type ButtonTypeType = (typeof ButtonTypeList)[number];

export type DBButtonSharedProps = {
	/**
	 * Variant of the button. Only use one primary button as a CTA on a page; otherwise, use one of the adaptive buttons. `auto` sets no material and takes the one of the surrounding element.
	 */
	variant?: ButtonVariantType | string;
};

export const ButtonFormMethodList = ['post', 'get', 'dialog'] as const;
export type ButtonFormMethodType = (typeof ButtonFormMethodList)[number];

export const ButtonFormEncTypeList = [
	'application/x-www-form-urlencoded',
	'multipart/form-data',
	'text/plain'
] as const;
export type ButtonFormEncTypeType = (typeof ButtonFormEncTypeList)[number];

export type DBButtonDefaultProps = {
	/**
	 * The [command](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command) attribute specifies the action to perform on the element controlled by a `<button>` element.
	 */
	command?: string;

	/**
	 * The [commandfor](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor) attribute turns a `<button>` into a command button that controls the given interactive element referenced by `id`.
	 */
	commandfor?: string;

	/**
	 * The disabled attribute can be set to [keep a user from clicking on the button](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#disabled).
	 */
	disabled?: boolean | string;
	/**
	 * 	Associates the control with a form element
	 */
	form?: string;

	/**
	 * The name attribute specifies a [name attributes value](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#name) for the button.
	 */
	name?: string;

	/**
	 * The type attribute specifies the [type of button](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type).
	 */
	type?: ButtonTypeType;

	/**
	 * The value attribute specifies an initial [value for the button](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#value).
	 */
	value?: string;

	/**
	 * The [formaction](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formaction) attribute overrides the form's `action` for this button. Typed as `any` to also accept a React 19 form action function without breaking the native string attribute on the other framework outputs.
	 */
	formAction?: any;

	/**
	 * The [formaction](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formaction) attribute overrides the form's `action` for this button.
	 */
	formaction?: any;

	/**
	 * The [formenctype](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formenctype) attribute overrides the form's `enctype` for this button.
	 */
	formEncType?: ButtonFormEncTypeType | LooseAutocomplete;

	/**
	 * The [formenctype](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formenctype) attribute overrides the form's `enctype` for this button.
	 */
	formenctype?: ButtonFormEncTypeType | LooseAutocomplete;

	/**
	 * The [formmethod](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formmethod) attribute overrides the form's `method` for this button (e.g. `"dialog"` to close a dialog).
	 */
	formMethod?: ButtonFormMethodType | LooseAutocomplete;

	/**
	 * The [formmethod](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formmethod) attribute overrides the form's `method` for this button (e.g. `"dialog"` to close a dialog).
	 */
	formmethod?: ButtonFormMethodType | LooseAutocomplete;

	/**
	 * The [formnovalidate](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formnovalidate) attribute overrides the form's `novalidate` for this button.
	 */
	formNoValidate?: boolean | string;

	/**
	 * The [formnovalidate](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formnovalidate) attribute overrides the form's `novalidate` for this button.
	 */
	formnovalidate?: boolean | string;

	/**
	 * The [formtarget](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formtarget) attribute overrides the form's `target` for this button.
	 */
	formTarget?: LinkTargetType | LooseAutocomplete;

	/**
	 * The [formtarget](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#formtarget) attribute overrides the form's `target` for this button.
	 */
	formtarget?: LinkTargetType | LooseAutocomplete;
};

export type DBButtonProps = DBButtonDefaultProps &
	DBButtonSharedProps &
	GlobalProps &
	MaterialProps &
	AltStateMaterialProps &
	ClickEventProps<HTMLButtonElement> &
	IconProps &
	WidthProps &
	SizeProps &
	ShowIconProps &
	TextProps &
	ShowIconLeadingProps &
	ShowIconTrailingProps &
	IconLeadingProps &
	IconTrailingProps &
	WrapProps &
	NoTextProps &
	EndSlotProps &
	StartSlotProps;

export type DBButtonDefaultState = {
	getButtonType: () => ButtonTypeType;
};

export type DBButtonState = DBButtonDefaultState &
	GlobalState &
	MaterialState &
	ColorState &
	AltStateMaterialState &
	AltStateColorState;
