/* eslint-disable @typescript-eslint/no-explicit-any */
import { delay } from './index';

const specialNumberCharacters = ['.', ',', 'e', 'E', '+', '-'];

export const handleFrameworkEventAngular = (
	component: any,
	event: any,
	modelValue: string = 'value',
	lastValue?: any,
	reset?: boolean
): void => {
	const value = event.target[modelValue];
	const type = event.target?.type;

	if (reset) {
		// A form reset is a programmatic write, not user input. Route it through
		// `writeValue` so it also writes the value into the element via
		// `renderer.setProperty`. The model alone is not enough: the reset value
		// often equals the value the model already holds (e.g. `[value]="plain"`
		// bound to the last typed value), so the bound expression would not
		// change and nothing would reach the DOM -- the field would stay empty
		// after a native reset cleared it
		// (https://github.com/db-ux-design-system/core-web/issues/6147).
		component.propagateChange(value);
		component.writeValue(value);
		return;
	}

	if (
		!value &&
		value !== '' &&
		['date', 'time', 'week', 'month', 'datetime-local'].includes(type)
	) {
		// If value is empty and type date we skip `writingValue` function
		return;
	}

	if (type === 'number') {
		if (event.type === 'input') {
			if (
				specialNumberCharacters.includes(event.data) ||
				(specialNumberCharacters.some((specialCharacter) =>
					lastValue?.toString().includes(specialCharacter)
				) &&
					event.inputType === 'deleteContentBackward')
			) {
				// Skip `writingValue` function if number type and input event
				// and `.` or `,` or 'e', 'E', '+', '-' was typed
				// or content was deleted but last number had a `.`
				return;
			}
		} else if (event.type === 'change') {
			// Skip `writingValue` function if number type and change event
			return;
		}
	}
	component.propagateChange(value);
	// Model only. `writeValue` would write the value back into the element,
	// which clears the native date editor while `validity.badInput` is set.
	component._setModelValue(value);
};

/**
 * Angular renders the element from `state._value` instead of `props.value`.
 * While the browser cannot parse the current entry (`validity.badInput`, e.g.
 * `29.02.0202` on the way to `29.02.2028`) it reports `value` as an empty
 * string. Mirroring that empty value into the bound expression would write it
 * to the element and clear the native editor with everything the user typed
 * (https://github.com/db-ux-design-system/core-web/issues/7748).
 *
 * The gap is deliberately narrow: it applies only while the element itself
 * reports `badInput` **and** the incoming value is empty. Every other write
 * reaches the display value, which is what keeps a programmatic reset to
 * `undefined` working
 * (https://github.com/db-ux-design-system/core-web/issues/6147).
 *
 * @internal
 */
export const shouldKeepDisplayValue = (element: any, value: any): boolean =>
	Boolean(element?.validity?.badInput) && !value;

/**
 * Runs `callback` once the framework has patched the DOM after a prop change.
 * Stencil (`@Watch`) and Angular (`effect()`) run dependency-based updates
 * before the DOM is patched, so a synchronous read of e.g. `validationMessage`
 * would still see the previous constraints. Two animation frames are needed
 * because Stencil flushes its own render in an animation frame that is queued
 * after the watcher.
 *
 * @returns `false` without scheduling anything during server rendering
 * (e.g. Vue `watch` with `immediate` in Nuxt), where there is neither a DOM nor
 * `requestAnimationFrame`. The caller has to fall back to a synchronous value.
 * @internal
 */
export const scheduleAfterRender = (callback: () => void): boolean => {
	if (
		typeof window === 'undefined' ||
		typeof requestAnimationFrame !== 'function'
	) {
		return false;
	}

	requestAnimationFrame(() => {
		requestAnimationFrame(callback);
	});
	return true;
};

/**
 * Emits `update:<modelValue>` for `v-model:<modelValue>`.
 *
 * @param emitDefaultModel - also emit `update:modelValue` for a plain
 * `v-model`. Injected by `configs/plugins/vue/default-v-model.cjs` for the
 * components listed there, not set by hand in the component sources.
 */
export const handleFrameworkEventVue = (
	emit: (event: string, ...args: any[]) => void,
	event: any,
	modelValue: string = 'value',
	emitDefaultModel?: boolean
): void => {
	// TODO: Replace this with the solution out of https://github.com/BuilderIO/mitosis/issues/833 after this has been "solved"
	emit(`update:${modelValue}`, event.target[modelValue]);
	if (emitDefaultModel) {
		// Plain `v-model` without argument (https://github.com/db-ux-design-system/core-web/issues/2449)
		emit('update:modelValue', event.target[modelValue]);
	}
};

export const addResetEventListener = (
	element: any, // we need any here for the _dbFormResetListenerAdded property
	resetFunction: (event: Event) => void,
	signal: AbortSignal
): void => {
	if (element.form && !element._dbFormResetListenerAdded) {
		(element.form as HTMLFormElement).addEventListener(
			'reset',
			(event: Event) => {
				resetFunction(event);
			},
			{ signal }
		);
		// Mark as added to avoid duplicate listeners
		element._dbFormResetListenerAdded = true;
	}
};

export const addCheckedResetEventListener = (
	element: any,
	props: { checked?: boolean | string; defaultChecked?: boolean },
	resetFunction: (event: any) => void,
	signal: AbortSignal
): void => {
	addResetEventListener(
		element,
		(event: any) => {
			void delay(() => {
				const resetValue = props.checked
					? props.checked
					: props.defaultChecked
						? props.defaultChecked
						: element.checked;
				const valueEvent: any = {
					...event,
					target: { ...event.target, checked: resetValue }
				};
				resetFunction(valueEvent);
			}, 1);
		},
		signal
	);
};

export const addValueResetEventListener = (
	element: any,
	props: { value?: string; defaultValue?: string },
	resetFunction: (event: any) => void,
	signal: AbortSignal
): void => {
	addResetEventListener(
		element,
		(event: any) => {
			void delay(() => {
				const resetValue = props.value
					? props.value
					: props.defaultValue
						? props.defaultValue
						: element.value;
				const valueEvent: any = {
					...event,
					target: { ...event.target, value: resetValue }
				};
				resetFunction(valueEvent);
			}, 1);
		},
		signal
	);
};
