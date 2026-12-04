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
	DEFAULT_INVALID_MESSAGE,
	DEFAULT_INVALID_MESSAGE_ID_SUFFIX,
	DEFAULT_MESSAGE_ID_SUFFIX,
	DEFAULT_VALID_MESSAGE,
	DEFAULT_VALID_MESSAGE_ID_SUFFIX
} from '../../shared/constants';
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
	hasVoiceOver,
	stringPropVisible,
	uuid
} from '../../utils';
import {
	addCheckedResetEventListener,
	getValidationState,
	handleFrameworkEventAngular,
	handleFrameworkEventVue
} from '../../utils/form-components';
import DBInfotext from '../infotext/infotext.lite';
import { DBCheckboxProps, DBCheckboxState } from './model';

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
			writeable: ['disabled', 'checked']
		}
	}
});

useDefaultProps<DBCheckboxProps>({});

export default function DBCheckbox(props: DBCheckboxProps) {
	const _ref = useRef<HTMLInputElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBCheckboxState>({
		initialized: false,
		_id: undefined,
		_messageId: undefined,
		_validMessageId: undefined,
		_invalidMessageId: undefined,
		_invalidMessage: undefined,
		_descByIds: undefined,
		_voiceOverFallback: '',
		abortController: undefined,
		/*
		 * The label is always `outlined` (there is no floating variant); the
		 * input carries `material` and the alt state.
		 */
		_getLabelMaterial: (): MaterialType | undefined => {
			return 'outlined';
		},
		/*
		 * A validation state tints the label and the unchecked box (the
		 * regular border of a color is its max-contrast color, the tinted one
		 * is red / green). The checked box uses the vibrant alt state.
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
				validMessage: props.validMessage,
				element: _ref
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

			/* The checked box on the vibrant material is never tinted. */
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: _ref
			});
			return validationState === 'valid' || validationState === 'invalid'
				? 'false'
				: undefined;
		},
		_getAltStateMaterial: () => {
			/* A validation state shows the checked box in the vibrant material. */
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: _ref
			});

			if (validationState === 'valid' || validationState === 'invalid') {
				return 'vibrant';
			}

			return props.altStateMaterial ?? 'inverted';
		},
		_getColor: () => {
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: _ref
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
				validMessage: props.validMessage,
				element: _ref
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
		hasValidState: () => {
			return !!(props.validMessage ?? props.validation === 'valid');
		},
		handleValidation: () => {
			/* For a11y reasons we need to map the correct message with the checkbox */
			if (!_ref?.validity.valid || props.validation === 'invalid') {
				state._descByIds = state._invalidMessageId;
				state._invalidMessage =
					props.invalidMessage ||
					_ref?.validationMessage ||
					DEFAULT_INVALID_MESSAGE;
				if (hasVoiceOver()) {
					state._voiceOverFallback = state._invalidMessage;
					void delay(() => (state._voiceOverFallback = ''), 1000);
				}
			} else if (
				state.hasValidState() &&
				_ref?.validity.valid &&
				props.required
			) {
				state._descByIds = state._validMessageId;
				if (hasVoiceOver()) {
					state._voiceOverFallback =
						props.validMessage ?? DEFAULT_VALID_MESSAGE;
					void delay(() => (state._voiceOverFallback = ''), 1000);
				}
			} else if (stringPropVisible(props.message, props.showMessage)) {
				state._descByIds = state._messageId;
			} else {
				state._descByIds = undefined;
			}
		},
		handleChange: (
			event: ChangeEvent<HTMLInputElement>,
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
				angular: () =>
					handleFrameworkEventAngular(state, event, 'checked'),
				vue: () => handleFrameworkEventVue(() => {}, event, 'checked')
			});
			state.handleValidation();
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
			const mId =
				props.id ?? props.propOverrides?.id ?? `checkbox-${uuid()}`;
			state._id = mId;
			state._messageId = mId + DEFAULT_MESSAGE_ID_SUFFIX;
			state._validMessageId = mId + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId = mId + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;
		}
	});

	onMount(() => {
		state.initialized = true;
		state.resetIds();
		state._invalidMessage = props.invalidMessage || DEFAULT_INVALID_MESSAGE;
	});

	onUpdate(() => {
		if (props.id ?? props.propOverrides?.id) {
			state.resetIds();
		}
	}, [props.id, props.propOverrides?.id]);

	onUpdate(() => {
		state._invalidMessage =
			props.invalidMessage ||
			_ref?.validationMessage ||
			DEFAULT_INVALID_MESSAGE;
	}, [_ref, props.invalidMessage]);

	onUpdate(() => {
		if (state._id) {
			const messageId = state._id + DEFAULT_MESSAGE_ID_SUFFIX;
			state._messageId = messageId;
			state._validMessageId = state._id + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId =
				state._id + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;

			if (stringPropVisible(props.message, props.showMessage)) {
				state._descByIds = messageId;
			}
			state.handleValidation();
		}
	}, [state._id]);

	onUpdate(() => {
		if (_ref) {
			if (props.indeterminate !== undefined) {
				// When indeterminate is set, the value of the checked prop only impacts the form submitted values.
				// It has no accessibility or UX implications. (https://mui.com/material-ui/react-checkbox/)
				_ref.indeterminate = !!getBoolean(props.indeterminate);
			}
		}
	}, [_ref, props.indeterminate]);

	onUpdate(() => {
		if (state.initialized && _ref) {
			// in angular this must be set via native element
			if (props.checked != undefined) {
				_ref.checked = !!getBoolean(props.checked);
			}

			state.initialized = false;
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

			addCheckedResetEventListener(
				_ref,
				{ checked: props.checked, defaultChecked },
				(event) => {
					state.handleChange(event, true);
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
		<div
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-checkbox', props.className)}
			data-size={props.size}
			data-hide-asterisk={getHideProp(props.showRequiredAsterisk)}
			data-hide-label={getHideProp(props.showLabel)}>
			<label
				data-material={getAutoValue(state._getLabelMaterial())}
				data-adaptive-color={getAutoValue(state._getColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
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
					data-alt-state-emphasis={getAutoValue(
						props.altStateEmphasis
					)}
					aria-invalid={props.validation === 'invalid'}
					data-custom-validity={props.validation}
					ref={_ref}
					type="checkbox"
					id={state._id}
					name={props.name}
					checked={getBoolean(props.checked, 'checked')}
					disabled={getBoolean(props.disabled, 'disabled')}
					value={props.value}
					required={getBoolean(props.required, 'required')}
					onChange={(event: ChangeEvent<HTMLInputElement>) =>
						state.handleChange(event)
					}
					onBlur={(event: InteractionEvent<HTMLInputElement>) =>
						state.handleBlur(event)
					}
					onFocus={(event: InteractionEvent<HTMLInputElement>) =>
						state.handleFocus(event)
					}
					aria-describedby={props.ariaDescribedBy ?? state._descByIds}
				/>
				<Show when={props.label}>{props.label}</Show>
				{props.children}
			</label>

			<Show when={stringPropVisible(props.message, props.showMessage)}>
				<DBInfotext
					size="small"
					icon={props.messageIcon}
					id={state._messageId}>
					{props.message}
				</DBInfotext>
			</Show>
			<Show when={state.hasValidState()}>
				<DBInfotext
					id={state._validMessageId}
					size="small"
					semantic="successful">
					{props.validMessage || DEFAULT_VALID_MESSAGE}
				</DBInfotext>
			</Show>

			<DBInfotext
				id={state._invalidMessageId}
				size="small"
				semantic="critical">
				{state._invalidMessage}
			</DBInfotext>

			{/* * https://www.davidmacd.com/blog/test-aria-describedby-errormessage-aria-live.html
			 * Currently VoiceOver isn't supporting changes from aria-describedby.
			 * This is an internal Fallback */}
			<span data-visually-hidden="true" role="status">
				{state._voiceOverFallback}
			</span>
		</div>
	);
}
