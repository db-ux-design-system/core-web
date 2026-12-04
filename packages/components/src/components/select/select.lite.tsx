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
	DEFAULT_INVALID_MESSAGE,
	DEFAULT_INVALID_MESSAGE_ID_SUFFIX,
	DEFAULT_LABEL,
	DEFAULT_MESSAGE_ID_SUFFIX,
	DEFAULT_PLACEHOLDER_ID_SUFFIX,
	DEFAULT_VALID_MESSAGE,
	DEFAULT_VALID_MESSAGE_ID_SUFFIX
} from '../../shared/constants';
import {
	ChangeEvent,
	ClickEvent,
	ColorType,
	InputEvent,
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
	getOptionKey,
	hasVoiceOver,
	stringPropVisible,
	uuid
} from '../../utils';
import {
	addValueResetEventListener,
	getValidationState,
	handleFrameworkEventAngular,
	handleFrameworkEventVue
} from '../../utils/form-components';
import DBInfotext from '../infotext/infotext.lite';
import { DBSelectOptionType, DBSelectProps, DBSelectState } from './model';

useMetadata({
	angular: {
		// `hidden` needs the native property binding: [attr.hidden]="false"
		// would still hide the empty option.
		nativeAttributes: ['disabled', 'required', 'value', 'hidden'],
		signals: {
			writeable: ['disabled', 'value']
		}
	}
});
useDefaultProps<DBSelectProps>({});

export default function DBSelect(props: DBSelectProps) {
	const _ref = useRef<HTMLSelectElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBSelectState>({
		_id: undefined,
		_messageId: undefined,
		_validMessageId: undefined,
		_invalidMessageId: undefined,
		_invalidMessage: undefined,
		_placeholderId: '',
		_descByIds: undefined,
		_value: '',
		_hasMounted: false,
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
			/* For a11y reasons we need to map the correct message with the select */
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
			} else if (props.placeholder) {
				state._descByIds = state._placeholderId;
			} else {
				state._descByIds = undefined;
			}
		},
		handleClick: (event: ClickEvent<HTMLSelectElement> | any) => {
			if (props.onClick) {
				props.onClick(event);
			}
		},
		handleInput: (
			event: InputEvent<HTMLSelectElement> | any,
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
			/* `handleValidation` must not run synchronously here: it changes
			 * internal state (`_descByIds` flips as soon as the value became
			 * valid). React re-applies the controlled `value` to the `select` on
			 * every commit, and while the `input` event is being handled that
			 * prop is still the previous value - so the re-render would discard
			 * the selection the user just made, before `change` is even
			 * dispatched. Deferring keeps the DOM authoritative until the value
			 * has been propagated; `handleChange` validates the settled value.
			 * https://github.com/db-ux-design-system/core-web/issues/7554 */
			void delay(() => state.handleValidation(), 0);
		},
		handleChange: (
			event: ChangeEvent<HTMLSelectElement> | any,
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
		handleBlur: (event: InteractionEvent<HTMLSelectElement> | any) => {
			if (props.onBlur) {
				props.onBlur(event);
			}
		},
		handleFocus: (event: InteractionEvent<HTMLSelectElement> | any) => {
			if (props.onFocus) {
				props.onFocus(event);
			}
		},
		getOptionLabel: (option: DBSelectOptionType) => {
			return option.label ?? option.value?.toString();
		},
		shouldShowEmptyOption: () => {
			const hasPlaceholderOrFloating =
				props.variant === 'floating' || !!props.placeholder;
			if (!hasPlaceholderOrFloating) {
				return false;
			}
			if (props.showEmptyOption !== undefined) {
				return props.showEmptyOption;
			}
			// Default: show empty option for non-required selects
			return !props.required;
		},
		resetIds: () => {
			const mId =
				props.id ?? props.propOverrides?.id ?? `select-${uuid()}`;
			state._id = mId;
			state._messageId = mId + DEFAULT_MESSAGE_ID_SUFFIX;
			state._validMessageId = mId + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId = mId + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;
			state._placeholderId = mId + DEFAULT_PLACEHOLDER_ID_SUFFIX;
		}
	});

	onMount(() => {
		state._hasMounted = true;
		state.resetIds();
		state._invalidMessage = props.invalidMessage || DEFAULT_INVALID_MESSAGE;

		useTarget({
			angular: () => {
				// @ts-ignore
				this.writeValue?.(this.value?.() ?? '');
			}
		});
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
		if (state._id && state._hasMounted) {
			const messageId = state._id + DEFAULT_MESSAGE_ID_SUFFIX;
			const placeholderId = state._id + DEFAULT_PLACEHOLDER_ID_SUFFIX;
			state._messageId = messageId;
			state._validMessageId = state._id + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId =
				state._id + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;
			state._placeholderId = placeholderId;

			if (stringPropVisible(props.message, props.showMessage)) {
				state._descByIds = messageId;
			} else if (props.placeholder) {
				state._descByIds = placeholderId;
			} else {
				state._descByIds = undefined;
			}

			state.handleValidation();
			state._hasMounted = false;
		}
	}, [state._id, state._hasMounted]);

	onUpdate(() => {
		state._value = props.value;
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
			class={cls('db-select', props.className)}
			data-variant={props.variant}
			data-hide-label={getHideProp(props.showLabel)}
			data-hide-asterisk={getHideProp(props.showRequiredAsterisk)}
			data-icon={props.icon}
			data-show-icon={getBooleanAsString(props.showIcon, 'showIcon')}>
			<label
				data-material={getAutoValue(state._getLabelMaterial())}
				data-adaptive-color={getAutoValue(state._getLabelColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
				htmlFor={state._id}>
				{props.label ?? DEFAULT_LABEL}
			</label>
			<select
				data-material={getAutoValue(state._getMaterial())}
				data-adaptive-color={getAutoValue(state._getColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
				aria-invalid={props.validation === 'invalid'}
				data-custom-validity={props.validation}
				ref={_ref}
				required={getBoolean(props.required, 'required')}
				disabled={getBoolean(props.disabled, 'disabled')}
				id={state._id}
				name={props.name}
				size={props.size}
				value={useTarget({
					// React needs the raw prop so the element stays a
					// controlled component; falling back to state._value would
					// pin it because state._value is never updated from user
					// input in React.
					react: props.value,
					default: props.value ?? state._value ?? ''
				})}
				autocomplete={props.autoComplete ?? props.autocomplete}
				multiple={props.multiple}
				onInput={(event: ChangeEvent<HTMLSelectElement>) =>
					state.handleInput(event)
				}
				onClick={(event: ClickEvent<HTMLSelectElement>) =>
					state.handleClick(event)
				}
				onChange={(event: ChangeEvent<HTMLSelectElement>) =>
					state.handleChange(event)
				}
				onBlur={(event: InteractionEvent<HTMLSelectElement>) =>
					state.handleBlur(event)
				}
				onFocus={(event: InteractionEvent<HTMLSelectElement>) =>
					state.handleFocus(event)
				}
				aria-describedby={props.ariaDescribedBy ?? state._descByIds}>
				{/* Empty option for floating label and placeholder */}
				<Show
					when={props.variant === 'floating' || !!props.placeholder}>
					<option
						class="placeholder"
						value=""
						hidden={!state.shouldShowEmptyOption()}></option>
				</Show>
				<Show when={props.options?.length} else={props.children}>
					<For each={props.options}>
						{(option: DBSelectOptionType) => (
							<>
								<Show
									when={option.options}
									else={
										<option
											key={useTarget({
												vue: undefined,
												stencil: undefined,
												default: getOptionKey(
													option,
													'select-option-'
												)
											})}
											value={option.value}
											disabled={option.disabled}
											selected={option.selected}>
											{state.getOptionLabel(option)}
										</option>
									}>
									<optgroup
										label={state.getOptionLabel(option)}
										key={useTarget({
											vue: undefined,
											stencil: undefined,
											default: getOptionKey(
												option,
												'select-optgroup-'
											)
										})}>
										<For each={option.options}>
											{(
												optgroupOption: DBSelectOptionType
											) => (
												<option
													key={useTarget({
														vue: undefined,
														stencil: undefined,
														default: getOptionKey(
															optgroupOption,
															'select-optgroup-option-'
														)
													})}
													value={optgroupOption.value}
													selected={
														optgroupOption.selected
													}
													disabled={
														optgroupOption.disabled
													}>
													{state.getOptionLabel(
														optgroupOption
													)}
												</option>
											)}
										</For>
									</optgroup>
								</Show>
							</>
						)}
					</For>
				</Show>
			</select>
			<Show when={props.placeholder}>
				<span
					class="db-select-placeholder"
					data-placeholder={props.placeholder}
					id={state._placeholderId}></span>
			</Show>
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
	// jscpd:ignore-end
}
