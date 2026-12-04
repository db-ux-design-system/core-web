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
	GeneralKeyboardEvent,
	InteractionEvent,
	MaterialType
} from '../../shared/model';
import {
	cls,
	delay,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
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
import { DBSwitchProps, DBSwitchState } from './model';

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
useDefaultProps<DBSwitchProps>({});

export default function DBSwitch(props: DBSwitchProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLInputElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBSwitchState>({
		_id: undefined,
		_messageId: undefined as string | undefined,
		_validMessageId: undefined as string | undefined,
		_invalidMessageId: undefined as string | undefined,
		_invalidMessage: undefined as string | undefined,
		_descByIds: undefined,
		_voiceOverFallback: '' as string,
		abortController: undefined,
		/*
		 * The label is always `outlined` (there is no floating variant); the
		 * input carries `material` and the alt state.
		 */
		_getLabelMaterial: (): MaterialType | undefined => {
			return 'outlined';
		},
		/*
		 * A validation state tints the label and the unchecked track (the
		 * regular border of a color is its max-contrast color, the tinted one
		 * is red / green). The checked track uses the vibrant alt state.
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

			/* The checked track on the vibrant material is never tinted. */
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
			/* A validation state shows the checked track in the vibrant material. */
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
			if (!_ref?.validity?.valid || props.validation === 'invalid') {
				state._descByIds = state._invalidMessageId!;
				state._invalidMessage =
					props.invalidMessage ||
					_ref?.validationMessage ||
					DEFAULT_INVALID_MESSAGE;
				if (hasVoiceOver()) {
					state._voiceOverFallback =
						state._invalidMessage || DEFAULT_INVALID_MESSAGE;
					void delay(() => {
						state._voiceOverFallback = '';
					}, 1000);
				}
				return;
			}
			if (
				state.hasValidState() &&
				_ref?.validity?.valid &&
				props.required
			) {
				state._descByIds = state._validMessageId!;
				if (hasVoiceOver()) {
					state._voiceOverFallback =
						props.validMessage ?? DEFAULT_VALID_MESSAGE;
					void delay(() => {
						state._voiceOverFallback = '';
					}, 1000);
				}
				return;
			}

			if (stringPropVisible(props.message, props.showMessage)) {
				state._descByIds = state._messageId!;
				return;
			}

			state._descByIds = undefined;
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
			state.handleValidation();

			useTarget({
				angular: () => {
					handleFrameworkEventAngular(state, event, 'checked');
				},
				vue: () => handleFrameworkEventVue(() => {}, event, 'checked')
			});
		},
		handleBlur: (event: InteractionEvent<HTMLInputElement>) => {
			if (props.onBlur) {
				props.onBlur(event);
			}
		},
		handleFocus: (event: InteractionEvent<HTMLInputElement>) => {
			if (props.onFocus) {
				props.onFocus(event);
			}
		},
		handleKeyDown: (event: GeneralKeyboardEvent<HTMLInputElement>) => {
			// Support ENTER key for toggling the switch (a11y requirement)
			if (event.key === 'Enter') {
				event.preventDefault();
				// Toggle the switch by clicking it programmatically
				if (!props.disabled) {
					(_ref as HTMLInputElement)?.click();
				}
			}
		},
		resetIds: () => {
			const mId =
				props.id ?? props.propOverrides?.id ?? `switch-${uuid()}`;
			state._id = mId;
			state._messageId = `${mId}${DEFAULT_MESSAGE_ID_SUFFIX}`;
			state._validMessageId = `${mId}${DEFAULT_VALID_MESSAGE_ID_SUFFIX}`;
			state._invalidMessageId = `${mId}${DEFAULT_INVALID_MESSAGE_ID_SUFFIX}`;
		}
	});

	onMount(() => {
		state.resetIds();
		state.handleValidation();
		state._invalidMessage = props.invalidMessage || DEFAULT_INVALID_MESSAGE;
	});

	onUpdate(() => {
		if (props.id ?? props.propOverrides?.id) {
			state.resetIds();
		}
	}, [props.id, props.propOverrides?.id]);

	onUpdate(() => {
		state.handleValidation();
	}, [
		props.validation,
		props.required,
		props.message,
		props.showMessage,
		props.validMessage,
		props.invalidMessage,
		props.checked
	]);

	onUpdate(() => {
		state._invalidMessage =
			props.invalidMessage ||
			_ref?.validationMessage ||
			DEFAULT_INVALID_MESSAGE;
	}, [_ref, props.invalidMessage]);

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
			data-visual-aid={getBooleanAsString(props.visualAid, 'visualAid')}
			data-size={props.size}
			data-hide-label={getHideProp(props.showLabel)}
			data-variant={props.variant}
			data-hide-asterisk={getHideProp(props.showRequiredAsterisk)}
			data-custom-validity={props.validation}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-switch', props.className)}>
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
					id={state._id}
					type="checkbox"
					role="switch"
					ref={_ref}
					checked={getBoolean(props.checked, 'checked')}
					value={props.value}
					disabled={getBoolean(props.disabled, 'disabled')}
					aria-invalid={
						props.validation === 'invalid' ? 'true' : undefined
					}
					aria-describedby={state._descByIds}
					name={props.name}
					required={getBoolean(props.required, 'required')}
					data-aid-icon={props.iconLeading ?? props.icon}
					data-aid-icon-trailing={props.iconTrailing}
					onChange={(event: ChangeEvent<HTMLInputElement>) =>
						state.handleChange(event)
					}
					onBlur={(event: InteractionEvent<HTMLInputElement>) =>
						state.handleBlur(event)
					}
					onFocus={(event: InteractionEvent<HTMLInputElement>) =>
						state.handleFocus(event)
					}
					onKeyDown={(
						event: GeneralKeyboardEvent<HTMLInputElement>
					) => state.handleKeyDown(event)}
				/>
				<Show when={props.label}>{props.label}</Show>
				{props.children}
			</label>

			<Show when={stringPropVisible(props.message, props.showMessage)}>
				<DBInfotext
					id={state._messageId}
					size="small"
					icon={props.messageIcon}
					semantic="adaptive">
					{props.message}
				</DBInfotext>
			</Show>
			<Show when={state.hasValidState()}>
				<DBInfotext
					id={state._validMessageId}
					size="small"
					semantic="successful">
					{props.validMessage ?? DEFAULT_VALID_MESSAGE}
				</DBInfotext>
			</Show>
			<DBInfotext
				id={state._invalidMessageId}
				size="small"
				semantic="critical">
				{state._invalidMessage}
			</DBInfotext>
			<span data-visually-hidden="true" role="status">
				{state._voiceOverFallback}
			</span>
		</div>
	);
}
