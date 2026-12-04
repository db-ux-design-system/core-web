import {
	For,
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
	DEFAULT_DATALIST_ID_SUFFIX,
	DEFAULT_INVALID_MESSAGE,
	DEFAULT_INVALID_MESSAGE_ID_SUFFIX,
	DEFAULT_LABEL,
	DEFAULT_MESSAGE_ID_SUFFIX,
	DEFAULT_PLACEHOLDER,
	DEFAULT_VALID_MESSAGE,
	DEFAULT_VALID_MESSAGE_ID_SUFFIX
} from '../../shared/constants';
import {
	ChangeEvent,
	ColorType,
	InputEvent,
	InteractionEvent,
	MaterialType,
	ValueLabelType
} from '../../shared/model';
import {
	cls,
	delay,
	getAltStateMaterial,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	getHideProp,
	getInputValue,
	getNumber,
	getStep,
	hasVoiceOver,
	isArrayOfStrings,
	isIOSSafari,
	stringPropVisible,
	uuid
} from '../../utils';
import {
	addValueResetEventListener,
	getValidationState,
	handleFrameworkEventAngular,
	handleFrameworkEventVue,
	shouldKeepDisplayValue
} from '../../utils/form-components';
import DBInfotext from '../infotext/infotext.lite';
import { DBInputProps, DBInputState } from './model';

useMetadata({
	angular: {
		nativeAttributes: ['disabled', 'required', 'value'],
		signals: {
			writeable: ['disabled', 'value']
		}
	}
});

useDefaultProps<DBInputProps>({});

export default function DBInput(props: DBInputProps) {
	const _ref = useRef<HTMLInputElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBInputState>({
		_id: undefined,
		_messageId: undefined,
		_validMessageId: undefined,
		_invalidMessageId: undefined,
		_invalidMessage: undefined,
		_dataListId: undefined,
		_descByIds: undefined,
		_value: undefined,
		_voiceOverFallback: '',
		abortController: undefined,
		_getVibrantContent: () => {
			if (props.vibrantContent !== undefined) {
				return getAutoBooleanAsString(
					props.vibrantContent,
					'vibrantContent'
				);
			}
			/* A validation state tints the field: label, border and message. */
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: _ref
			});
			return validationState === 'valid' || validationState === 'invalid'
				? 'true'
				: undefined;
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
		_getLabelColor: (): ColorType | undefined => {
			return props.variant === 'floating' ? state._getColor() : 'neutral';
		},
		/*
		 * The field material: `filled-1` with a validation state (like the
		 * vibrant alt state of the check elements; it wins over `material`),
		 * otherwise `material` or `outlined`.
		 */
		_getMaterial: (): MaterialType | undefined => {
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: _ref
			});

			if (validationState === 'valid' || validationState === 'invalid') {
				return 'filled-1';
			}

			return props.material ?? 'outlined';
		},
		_getLabelMaterial: (): MaterialType | undefined => {
			return props.variant === 'floating'
				? state._getMaterial()
				: 'filled-1';
		},
		hasValidState: () => {
			return !!(props.validMessage ?? props.validation === 'valid');
		},
		handleValidation: () => {
			/* For a11y reasons we need to map the correct message with the input */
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
				(props.required ||
					props.minLength ||
					props.maxLength ||
					props.pattern)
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
		handleInput: (event: InputEvent<HTMLInputElement>, reset?: boolean) => {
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
				angular: () =>
					handleFrameworkEventAngular(
						state,
						event,
						'value',
						state._value,
						reset
					),
				vue: () => handleFrameworkEventVue(() => {}, event)
			});
			state.handleValidation();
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
					handleFrameworkEventAngular(
						state,
						event,
						'value',
						state._value,
						reset
					),
				vue: () => handleFrameworkEventVue(() => {}, event)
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
		getDataList: (): ValueLabelType[] => {
			const _list = props.dataList;
			return Array.from(
				(isArrayOfStrings(_list)
					? _list?.map((val: string) => ({
							value: val,
							label: undefined
						}))
					: _list) || []
			);
		},
		resetIds: () => {
			const mId =
				props.id ?? props.propOverrides?.id ?? `input-${uuid()}`;
			state._id = mId;
			state._messageId = mId + DEFAULT_MESSAGE_ID_SUFFIX;
			state._validMessageId = mId + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId = mId + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;
			state._dataListId = mId + DEFAULT_DATALIST_ID_SUFFIX;
		}
	});

	onMount(() => {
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
			state._dataListId =
				props.dataListId ?? state._id + DEFAULT_DATALIST_ID_SUFFIX;

			if (stringPropVisible(props.message, props.showMessage)) {
				state._descByIds = messageId;
			}

			state.handleValidation();
		}
	}, [state._id]);

	onUpdate(() => {
		// Angular renders from state._value. Keep the last parsable value while
		// the entry is unparsable, otherwise the empty model value would clear
		// the native date editor. See "shouldKeepDisplayValue".
		const keepDisplayValue = useTarget({
			angular: shouldKeepDisplayValue(_ref, props.value),
			default: false
		});

		if (!keepDisplayValue) {
			state._value = props.value;
		}
	}, [props.value]);

	onUpdate(() => {
		// If angular uses ngModel value and _value are null
		// then the value will be set afterward and the _ref will be refreshed
		const addResetListener = useTarget({
			angular: !(props.value === null && state._value === null),
			default: true
		});

		if (_ref && addResetListener) {
			const defaultValue = useTarget({
				react: (props as any).defaultValue,
				default: undefined
			});

			let controller = state.abortController;
			if (!controller) {
				controller = new AbortController();
				state.abortController = controller;
			}

			addValueResetEventListener(
				_ref,
				{ value: props.value, defaultValue },
				(event) => {
					state.handleChange(event, true);
					state.handleInput(event, true);
				},
				controller.signal
			);
		}
	}, [_ref]);

	onUnMount(() => {
		state.abortController?.abort();
	});

	return (
		<div
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-input', props.className)}
			data-variant={props.variant}
			data-hide-label={getHideProp(props.showLabel)}
			data-show-icon={
				getBooleanAsString(props.showIconLeading, 'showIconLeading') ||
				getBooleanAsString(props.showIcon, 'showIcon')
			}
			data-icon={props.iconLeading ?? props.icon}
			data-icon-trailing={props.iconTrailing}
			data-hide-asterisk={getHideProp(props.showRequiredAsterisk)}
			data-show-icon-trailing={getBooleanAsString(
				props.showIconTrailing,
				'showIconTrailing'
			)}>
			<label
				data-material={getAutoValue(state._getLabelMaterial())}
				data-adaptive-color={getAutoValue(state._getLabelColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
				htmlFor={state._id}>
				{props.label ?? DEFAULT_LABEL}
			</label>
			<input
				data-material={getAutoValue(state._getMaterial())}
				data-adaptive-color={getAutoValue(state._getColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
				data-alt-state-material={getAltStateMaterial(
					props.altStateMaterial,
					state._getMaterial(),
					props.altStateColor,
					props.altStateVibrantContent
				)}
				data-alt-state-adaptive-color={getAutoValue(
					props.altStateColor
				)}
				data-alt-state-vibrant-content={getAutoBooleanAsString(
					props.altStateVibrantContent,
					'altStateVibrantContent'
				)}
				data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
				aria-invalid={props.validation === 'invalid'}
				data-custom-validity={props.validation}
				data-field-sizing={props.fieldSizing}
				ref={_ref}
				id={state._id}
				name={props.name}
				type={props.type || 'text'}
				multiple={getBoolean(props.multiple, 'multiple')}
				accept={props.accept}
				placeholder={props.placeholder ?? DEFAULT_PLACEHOLDER}
				disabled={getBoolean(props.disabled, 'disabled')}
				required={getBoolean(props.required, 'required')}
				step={getStep(props.step)}
				value={useTarget({
					// state._value starts out undefined, so the first
					// render still uses props.value.
					angular: state._value ?? props.value ?? '',
					// React needs the raw prop so the element stays a
					// controlled component; falling back to state._value would
					// pin it because state._value is never updated from user
					// input in React.
					react: props.value,
					default: props.value ?? state._value ?? ''
				})}
				maxLength={getNumber(props.maxLength, props.maxlength)}
				minLength={getNumber(props.minLength, props.minlength)}
				max={getInputValue(props.max, props.type)}
				min={getInputValue(props.min, props.type)}
				readOnly={
					getBoolean(props.readOnly, 'readOnly') ||
					getBoolean(props.readonly, 'readonly') ||
					undefined
				}
				form={props.form}
				pattern={props.pattern}
				size={props.size}
				// @ts-expect-error input has a property autoComplete
				autoComplete={props.autoComplete ?? props.autocomplete}
				autoFocus={getBoolean(props.autofocus, 'autofocus')}
				enterKeyHint={props.enterkeyhint}
				inputMode={props.inputmode}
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
				list={props.dataList && state._dataListId}
				aria-describedby={props.ariaDescribedBy ?? state._descByIds}
				// iOS Safari VoiceOver input:is([type="date"], [type="datetime-local"], [type="time"], [type="week"], [type="month"], [type="color"]) hack
				// TODO: We could remove this one again, after https://bugs.webkit.org/show_bug.cgi?id=294649 (mentioned in https://github.com/facebook/react/issues/33541) has been resolved.
				role={
					[
						'datetime-local',
						'date',
						'time',
						'week',
						'month',
						'color'
					].includes(props.type ?? '') && isIOSSafari()
						? 'textbox'
						: undefined
				}
			/>
			<Show when={props.dataList}>
				<datalist id={state._dataListId}>
					<For each={state.getDataList()}>
						{(option: ValueLabelType) => (
							<option
								key={
									state._dataListId +
									'-option-' +
									option.value
								}
								value={option.value}>
								{option.label}
							</option>
						)}
					</For>
				</datalist>
			</Show>
			{props.children}
			<Show when={stringPropVisible(props.message, props.showMessage)}>
				<DBInfotext
					size={props.messageSize || 'small'}
					icon={props.messageIcon}
					id={state._messageId}>
					{props.message}
				</DBInfotext>
			</Show>

			<Show when={state.hasValidState()}>
				<DBInfotext
					id={state._validMessageId}
					size={props.validMessageSize || 'small'}
					semantic="successful">
					{props.validMessage || DEFAULT_VALID_MESSAGE}
				</DBInfotext>
			</Show>

			<DBInfotext
				id={state._invalidMessageId}
				size={props.invalidMessageSize || 'small'}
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
	// jscpd:ignore-end
}
