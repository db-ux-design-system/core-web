import { ClickEvent, GeneralKeyboardEvent } from '../shared/model';

export const uuid = () => {
	if (typeof window !== 'undefined') {
		if (window.crypto?.randomUUID) {
			return window.crypto.randomUUID();
		} else if (window.crypto?.getRandomValues) {
			return window.crypto.getRandomValues(new Uint32Array(3)).join('-');
		}
	}

	return Math.random().toString().substring(2);
};

export const addAttributeToChildren = (
	element: Element,
	attribute: { key: string; value: string }
) => {
	const children = element.children;
	Object.values(children).forEach((child: Element) => {
		child.setAttribute(attribute.key, attribute.value);
		if (child.children.length > 0) {
			addAttributeToChildren(child, attribute);
		}
	});
};

export type ClassNameArg =
	string | { [key: string]: boolean | undefined } | undefined;
export const cls = (...args: ClassNameArg[]) => {
	let result = '';

	for (const arg of args) {
		if (arg) {
			if (typeof arg === 'string') {
				result += `${arg} `;
			} else {
				for (const key in arg) {
					if (arg[key]) {
						result += `${key} `;
					}
				}
			}
		}
	}

	return result.trim();
};

export const isArrayOfStrings = (value: unknown): value is string[] =>
	Array.isArray(value) && value.every((item) => typeof item === 'string');

export const parseItems = <T>(items?: T[] | string): T[] => {
	if (!items) {
		return [];
	}

	if (Array.isArray(items)) {
		return items;
	}

	try {
		const parsed = JSON.parse(items);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
};

const appleOs = ['Mac', 'iPhone', 'iPad', 'iPod'];
export const hasVoiceOver = (): boolean =>
	typeof window !== 'undefined' &&
	appleOs.some((os) => window.navigator.userAgent.includes(os));

/**
 * Determines if the current browser is Safari running on an iOS device.
 *
 * This function checks the user agent string to verify both iOS platform
 * (iPad, iPhone, or iPod) and Safari browser, excluding other browsers
 * such as Chrome, Firefox, Opera, and Edge on iOS.
 *
 * @returns {boolean} `true` if the browser is Safari on iOS, otherwise `false`.
 */
export const isIOSSafari = (): boolean => {
	if (typeof window === 'undefined' || typeof navigator === 'undefined')
		return false;
	const ua = navigator.userAgent;
	// iOS detection
	const isIOS = /iP(ad|hone|od)/.test(ua);
	// Safari detection (not Chrome or Firefox on iOS)
	const isSafari =
		!!ua.match(/Safari/) && !ua.match(/CriOS|FxiOS|OPiOS|EdgiOS/);
	return isIOS && isSafari;
};

export const delay = (fn: () => void, ms: number) =>
	new Promise(() => setTimeout(fn, ms));

/**
 * Checks whether a CSS custom property on an element equals '1'.
 * Useful for detecting CSS-driven boolean state (e.g. responsive breakpoints)
 * without coupling JS to hardcoded breakpoint values.
 *
 * @param element - The element to read computed styles from
 * @param property - The CSS custom property name (e.g. '--db-my-flag')
 * @returns `true` if the trimmed property value is '1'
 */
export const hasCssFlag = (element: Element, property: string): boolean =>
	typeof window !== 'undefined' &&
	element instanceof Element &&
	getComputedStyle(element).getPropertyValue(property).trim() === '1';

/**
 * Converts boolean-like inputs to "true" or "false" strings.
 * Handles HTML-style boolean attributes where an empty string or the
 * attribute's own name as value (e.g. noText="noText") should be treated as true.
 * Some frameworks like Stencil do not add "true" as value for a prop
 * if it is used in a framework like Angular e.g.: [disabled]="myDisabledProp"
 * @param originBool Boolean or string value to convert
 * @param propertyName The prop/attribute name — when originBool is a string equal
 *   to this name (case-insensitive), it is treated as true
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getBooleanAsString = (
	originBool?: boolean | string,
	propertyName?: string
): any => {
	if (originBool === undefined || originBool === null) return;

	if (typeof originBool === 'string') {
		return String(
			originBool === '' ||
				originBool === 'true' ||
				propertyName?.toLowerCase() === originBool.toLowerCase()
		);
	}

	return String(originBool);
};

/**
 * The attribute value of an adaptive prop: `auto` renders no attribute, so the
 * value is taken from the surrounding element.
 */
export const getAutoValue = <T>(value?: T | 'auto' | null): T | undefined =>
	value === 'auto' || value === null ? undefined : value;

/**
 * `getBooleanAsString` for an adaptive boolean prop: `auto` renders no
 * attribute, so the value is taken from the surrounding element.
 */
export const getAutoBooleanAsString = (
	originBool?: boolean | string,
	propertyName?: string
): any =>
	originBool === 'auto'
		? undefined
		: getBooleanAsString(originBool, propertyName);

/**
 * The alt-state material of a component: the explicit `altStateMaterial`, or
 * the own material as soon as another alt-state prop (`altStateColor`,
 * `altStateVibrantContent`) is set. The generated theme resolves the
 * alt-state tokens against `data-alt-state-material` only, so without it an
 * alt-state color would use the default material (`filled-1`). Without any
 * alt-state prop it returns `undefined`: the component renders no alt state.
 */
export const getAltStateMaterial = <T>(
	altStateMaterial?: T | 'auto' | null,
	ownMaterial?: T | 'auto' | null,
	altStateColor?: unknown,
	altStateVibrantContent?: boolean | string
): T | undefined => {
	const explicit = getAutoValue(altStateMaterial);
	if (explicit !== undefined) {
		return explicit;
	}

	const hasAltState =
		getAutoValue(altStateColor) !== undefined ||
		getAutoBooleanAsString(altStateVibrantContent) !== undefined;

	return hasAltState ? getAutoValue(ownMaterial) : undefined;
};

export const getBoolean = (
	originBool?: boolean | string,
	propertyName?: string
): boolean | undefined => {
	if (originBool === undefined || originBool === null) return;

	if (typeof originBool === 'string') {
		return Boolean(
			originBool === '' ||
			originBool === 'true' ||
			propertyName?.toLowerCase() === originBool.toLowerCase()
		);
	}

	return Boolean(originBool);
};

export const getNumber = (
	originNumber?: number | string,
	alternativeNumber?: number | string
): number | undefined => {
	if (
		(originNumber === undefined || originNumber === null) &&
		(alternativeNumber === undefined || alternativeNumber === null)
	) {
		return;
	}

	return Number(originNumber ?? alternativeNumber);
};

/**
 * Retrieves the step value for an input element.
 *
 * The step attribute can be a number or the special string "any".
 * https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/step
 *
 * @param step - The step value, which can be a number, string, or undefined.
 * @returns The step value as a number or the string "any", or undefined.
 */
export const getStep = (step?: number | string): number | 'any' | undefined => {
	if (step === undefined || step === null) {
		return;
	}

	if (step === 'any') {
		return 'any';
	}

	return Number(step);
};

/**
 * Retrieves the input value based on the provided value and input type.
 *
 * If the input type is "number" or "range", the value is processed as a number.
 * Otherwise, the value is returned as-is.
 *
 * @param value - The input value, which can be a number, string, or undefined.
 * @param inputType - The type of the input, such as "number", "range", or other string types.
 * @returns The processed input value as a string, number, or undefined.
 */
export const getInputValue = (
	value?: number | string,
	inputType?: string
): string | number | undefined => {
	return inputType && ['number', 'range'].includes(inputType)
		? getNumber(value)
		: value;
};

const toBool = (value: boolean | string): boolean =>
	typeof value === 'string' ? value !== 'false' : value;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getHideProp = (show?: boolean | string): any => {
	if (show === undefined || show === null) {
		return undefined;
	}

	return getBooleanAsString(!toBool(show), 'show');
};

export const stringPropVisible = (
	givenString?: string,
	showString?: boolean | string
) => {
	if (showString === undefined) {
		return !!givenString;
	}

	return toBool(showString) && Boolean(givenString);
};

export const getSearchInput = (element: HTMLElement): HTMLInputElement | null =>
	element.querySelector<HTMLInputElement>(`input[type="search"]`);

// WeakMap to store generated keys for option objects without mutating them.
// Used only as a last resort for options that have neither id, value, nor label.
const optionKeyMap = new WeakMap<object, string>();

export const getOptionKey = (
	option: {
		id?: string;
		label?: string;
		value?: string | number | string[] | undefined;
	},
	prefix: string
) => {
	// 1. Consumer-provided id — stable and unique (best case).
	if (option.id) {
		return `${prefix}${option.id}`;
	}

	// 2. Data-based key from value and/or label — stable across object
	//    recreations (e.g. inline options={[...]} on every render).
	//    Combining both fields maximizes uniqueness: two options may share
	//    a value but users couldn't distinguish identical labels, so in
	//    practice the combination is unique.
	//    We prefix each segment with its length to avoid ambiguous
	//    concatenations (e.g. 'a-b'+'c' vs 'a'+'b-c').
	const value =
		option.value !== undefined && option.value !== ''
			? String(option.value)
			: '';
	const label = option.label ?? '';

	if (value || label) {
		return `${prefix}${value.length}:${value}.${label}`;
	}

	// 3. Last resort for truly anonymous options (no id, no value, no label).
	//    WeakMap ties a generated uuid to the object reference so the key
	//    persists as long as the same object is reused. If the consumer
	//    recreates these objects every render, keys will be unstable — but
	//    that's an unsolvable edge case without any data to anchor to.
	let key = optionKeyMap.get(option);
	if (!key) {
		key = uuid();
		optionKeyMap.set(option, key);
	}

	return `${prefix}${key}`;
};

export const isKeyboardEvent = <T>(
	event?: ClickEvent<T> | GeneralKeyboardEvent<T>
): event is GeneralKeyboardEvent<T> =>
	(event as GeneralKeyboardEvent<T>).key !== undefined;

/**
 * Maps semantic values to appropriate ARIA roles for notifications
 * @param semantic - The semantic type of the notification
 * @param role - The aria role of the notification
 * @param ariaLive - The aria-live of the notification
 * @returns The appropriate ARIA role or undefined for default behavior
 */
export const getNotificationRole = ({
	semantic,
	role,
	ariaLive
}: {
	semantic?: string;
	role?: string;
	ariaLive?: string;
}): string | undefined => {
	if (role) {
		return role;
	}

	if (ariaLive) {
		return 'article';
	}

	switch (semantic) {
		case 'critical':
		case 'warning':
			return 'alert';
		case 'informational':
		case 'successful':
			return 'status';
		default:
			return 'article';
	}
};

export const NAVIGATION_KEYS = [
	'ArrowRight',
	'ArrowDown',
	'ArrowLeft',
	'ArrowUp',
	'Home',
	'End',
	'Enter',
	' '
] as const;

/**
 * Checks whether the browser natively supports the `focusgroup` HTML attribute.
 * When supported, the browser handles arrow-key navigation and roving tabindex
 * for composite widgets (tablists, toolbars, etc.), so our JS fallback can be skipped.
 *
 * @public
 */
export const hasFocusgroupSupport = (): boolean => {
	if (typeof HTMLElement === 'undefined') return false;
	return (
		'focusGroup' in HTMLElement.prototype ||
		'focusgroup' in HTMLElement.prototype
	);
};
