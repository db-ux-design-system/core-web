import {
	onMount,
	onUnMount,
	onUpdate,
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore,
	useTarget
} from '@builder.io/mitosis';
import {
	ChangeEvent,
	InteractionEvent,
	MaterialType
} from '../../shared/model';
import {
	cls,
	delay,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getHideProp,
	uuid
} from '../../utils';
import {
	addResetEventListener,
	getValidationState,
	handleFrameworkEventAngular,
	handleFrameworkEventVue
} from '../../utils/form-components';
import { DBRadioProps, DBRadioState } from './model';

useMetadata({
	angular: {
		nativeAttributes: [
			'disabled',
			'required',
			'checked',
			'indeterminate',
			'value'
		],
		signals: {
			writeable: ['disabled', 'value']
		}
	}
});
useDefaultProps<DBRadioProps>({});

export default function DBRadio(props: DBRadioProps) {
	const _ref = useRef<HTMLInputElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBRadioState>({
		initialized: false,
		_id: undefined,
		abortController: undefined,
		/*
		 * The label is always `outlined` (there is no floating variant); the
		 * input carries `material` and the alt state.
		 */
		_getLabelMaterial: (): MaterialType | undefined => {
			return 'outlined';
		},
		/*
		 * A validation state tints the label and the unchecked radio (the
		 * regular border of a color is its max-contrast color, the tinted one
		 * is red / green). The checked radio uses the vibrant alt state.
		 */
		_getVibrantContent: () => {
			if (props.vibrantContent !== undefined) {
				return getAutoBooleanAsString(
					props.vibrantContent,
					'vibrantContent'
				);
			}

			const validationState = getValidationState({
				validation: props.validation,
				element: _ref,
				isRadio: true
			});
			return validationState === 'valid' || validationState === 'invalid'
				? 'true'
				: undefined;
		},
		_getAltStateVibrantContent: () => {
			if (props.altStateVibrantContent !== undefined) {
				return getAutoBooleanAsString(
					props.altStateVibrantContent,
					'altStateVibrantContent'
				);
			}

			/* The checked radio on the vibrant material is never tinted. */
			const validationState = getValidationState({
				validation: props.validation,
				element: _ref,
				isRadio: true
			});
			return validationState === 'valid' || validationState === 'invalid'
				? 'false'
				: undefined;
		},
		_getAltStateMaterial: () => {
			/* A validation state shows the checked radio in the vibrant material. */
			const validationState = getValidationState({
				validation: props.validation,
				element: _ref,
				isRadio: true
			});

			if (validationState === 'valid' || validationState === 'invalid') {
				return 'vibrant';
			}

			return props.altStateMaterial ?? 'inverted';
		},
		_getColor: () => {
			const validationState = getValidationState({
				validation: props.validation,
				element: _ref,
				isRadio: true
			});

			if (validationState === 'valid') {
				return 'successful';
			}

			if (validationState === 'invalid') {
				return 'critical';
			}

			if (props.color) {
				return props.color;
			}

			return undefined;
		},
		_getAltStateColor: () => {
			const validationState = getValidationState({
				validation: props.validation,
				element: _ref,
				isRadio: true
			});

			if (validationState === 'valid') {
				return 'successful';
			}

			if (validationState === 'invalid') {
				return 'critical';
			}

			if (props.altStateColor) {
				return props.altStateColor;
			}

			return undefined;
		},
		handleInput: (
			event: ChangeEvent<HTMLInputElement> | any,
			reset?: boolean
		) => {
			useTarget({
				angular: () => {
					if (props.onInput) {
						if (reset) {
							props.onInput(event);
						}
					}
				},
				vue: () => {
					if (props.input) {
						props.input(event);
					}
					if (props.onInput) {
						props.onInput(event);
					}
				},
				default: () => {
					if (props.onInput) {
						props.onInput(event);
					}
				}
			});

			useTarget({
				angular: () => handleFrameworkEventAngular(state, event),
				vue: () => handleFrameworkEventVue(() => {}, event)
			});
		},
		handleChange: (
			event: ChangeEvent<HTMLInputElement> | any,
			reset?: boolean
		) => {
			useTarget({
				angular: () => {
					if (props.onChange) {
						// We need to split the if statements for generation
						if (reset) {
							props.onChange(event);
						}
					}
				},
				default: () => {
					if (props.onChange) {
						props.onChange(event);
					}
				}
			});

			useTarget({
				angular: () => handleFrameworkEventAngular(state, event),
				vue: () => handleFrameworkEventVue(() => {}, event)
			});
		},
		handleBlur: (event: InteractionEvent<HTMLInputElement> | any) => {
			if (props.onBlur) {
				props.onBlur(event);
			}
		},
		handleFocus: (event: InteractionEvent<HTMLInputElement> | any) => {
			if (props.onFocus) {
				props.onFocus(event);
			}
		},
		resetIds: () => {
			state._id =
				props.id ?? props.propOverrides?.id ?? `radio-${uuid()}`;
		}
	});

	onMount(() => {
		state.initialized = true;
		state.resetIds();
	});

	onUpdate(() => {
		if (props.id ?? props.propOverrides?.id) {
			state.resetIds();
		}
	}, [props.id, props.propOverrides?.id]);

	onUpdate(() => {
		if (props.checked && state.initialized && _ref) {
			_ref.checked = true;
		}
	}, [state.initialized, _ref, props.checked]);

	onUpdate(() => {
		if (_ref) {
			const defaultChecked = useTarget({
				react: (props as any).defaultChecked,
				default: undefined
			});

			let controller = state.abortController;
			if (!controller) {
				controller = new AbortController();
				state.abortController = controller;
			}

			addResetEventListener(
				_ref,
				(event: Event) => {
					void delay(() => {
						const resetChecked = props.checked
							? props.checked
							: defaultChecked
								? defaultChecked
								: _ref.checked;
						const valueEvent: any = {
							...event,
							target: {
								...event.target,
								value: '',
								checked: resetChecked
							}
						};
						state.handleChange(valueEvent, true);
						state.handleInput(valueEvent, true);
					}, 1);
				},
				controller.signal
			);
		}
	}, [_ref]);

	onUnMount(() => {
		state.abortController?.abort();
	});
	// jscpd:ignore-end

	return (
		<label
			data-material={getAutoValue(state._getLabelMaterial())}
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={getAutoValue(props.emphasis)}
			data-size={props.size}
			data-hide-label={getHideProp(props.showLabel)}
			data-hide-asterisk={getHideProp(props.showRequiredAsterisk)}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-radio', props.className)}
			htmlFor={state._id}>
			<input
				data-material={getAutoValue(props.material ?? 'outlined')}
				data-adaptive-color={getAutoValue(state._getColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
				data-alt-state-material={getAutoValue(
					state._getAltStateMaterial()
				)}
				data-alt-state-adaptive-color={getAutoValue(
					state._getAltStateColor()
				)}
				data-alt-state-vibrant-content={state._getAltStateVibrantContent()}
				data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
				aria-invalid={props.validation === 'invalid'}
				data-custom-validity={props.validation}
				ref={_ref}
				type="radio"
				id={state._id}
				name={props.name}
				checked={getBoolean(props.checked, 'checked')}
				disabled={getBoolean(props.disabled, 'disabled')}
				value={props.value}
				required={getBoolean(props.required, 'required')}
				onInput={(event: ChangeEvent<HTMLInputElement>) =>
					state.handleInput(event)
				}
				onChange={(event: ChangeEvent<HTMLInputElement>) =>
					state.handleChange(event)
				}
				onBlur={(event: InteractionEvent<HTMLInputElement>) =>
					state.handleBlur(event)
				}
				onFocus={(event: InteractionEvent<HTMLInputElement>) =>
					state.handleFocus(event)
				}
			/>
			<Show when={props.label}>{props.label}</Show>
			{props.children}
		</label>
	);
}
