/* eslint-disable @typescript-eslint/no-explicit-any */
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
	DEFAULT_CLOSE_BUTTON,
	DEFAULT_INVALID_MESSAGE,
	DEFAULT_INVALID_MESSAGE_ID_SUFFIX,
	DEFAULT_LABEL,
	DEFAULT_LABEL_ID_SUFFIX,
	DEFAULT_MESSAGE,
	DEFAULT_MESSAGE_ID_SUFFIX,
	DEFAULT_PLACEHOLDER_ID_SUFFIX,
	DEFAULT_REMOVE,
	DEFAULT_SELECT_ID_SUFFIX,
	DEFAULT_SELECTED,
	DEFAULT_VALID_MESSAGE,
	DEFAULT_VALID_MESSAGE_ID_SUFFIX
} from '../../shared/constants';
import {
	ColorType,
	GeneralEvent,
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
	getSearchInput,
	hasVoiceOver,
	stringPropVisible,
	uuid
} from '../../utils';
import { DocumentClickListener } from '../../utils/document-click-listener';
import { DocumentScrollListener } from '../../utils/document-scroll-listener';
import {
	handleFixedDropdown,
	hideFloating,
	showFloating
} from '../../utils/floating-components';
import {
	addResetEventListener,
	getValidationState,
	handleFrameworkEventAngular,
	handleFrameworkEventVue
} from '../../utils/form-components';
import { IntersectionObserverListener } from '../../utils/intersection-observer-listener';
import { ResizeObserverListener } from '../../utils/resize-observer-listener';
import DBButton from '../button/button.lite';
import DBCustomSelectDropdown from '../custom-select-dropdown/custom-select-dropdown.lite';
import DBCustomSelectFormField from '../custom-select-form-field/custom-select-form-field.lite';
import DBCustomSelectListItem from '../custom-select-list-item/custom-select-list-item.lite';
import DBCustomSelectList from '../custom-select-list/custom-select-list.lite';
import DBInfotext from '../infotext/infotext.lite';
import DBInput from '../input/input.lite';
import DBLoadingIndicator from '../loading-indicator/loading-indicator.lite';
import DBTooltip from '../tooltip/tooltip.lite';
import {
	CustomSelectOptionType,
	DBCustomSelectProps,
	DBCustomSelectState
} from './model';

useMetadata({
	angular: {
		nativeAttributes: ['disabled', 'required', 'multiple'],
		signals: {
			writeable: ['disabled', 'values']
		}
	}
});

useDefaultProps<DBCustomSelectProps>({
	clearSelectionText: 'Clear selection',
	showClearSelection: true
});

// TODO: Test composition instead of config
// TODO: Test with screenreader

export default function DBCustomSelect(props: DBCustomSelectProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(null);
	const detailsRef = useRef<HTMLDetailsElement | any>(null);
	const selectRef = useRef<HTMLSelectElement | any>(null);
	const selectAllRef = useRef<HTMLInputElement | any>(null);
	const searchInputRef = useRef<HTMLInputElement | any>(null);
	// jscpd:ignore-start
	const state: DBCustomSelectState = useStore<DBCustomSelectState>({
		_id: undefined,
		_messageId: undefined,
		_validMessageId: undefined,
		_invalidMessageId: undefined,
		_invalidMessage: undefined,
		_selectId: undefined,
		_labelId: undefined,
		_summaryId: undefined,
		_placeholderId: undefined,
		_infoTextId: undefined,
		_validity: 'no-validation',
		_userInteraction: false,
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
				element: selectRef
			});
			return validationState === 'valid' || validationState === 'invalid'
				? 'true'
				: undefined;
		},
		_getColor: (): ColorType | undefined => {
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: selectRef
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
		 * The field material (on the root, the dropdown sets its own
		 * `filled-1`): `filled-1` with a validation state (like the vibrant
		 * alt state of the check elements; it wins over `material`),
		 * otherwise `material` or `outlined`.
		 */
		_getMaterial: (): MaterialType | undefined => {
			const validationState = getValidationState({
				validation: props.validation,
				validMessage: props.validMessage,
				element: selectRef
			});

			if (validationState === 'valid' || validationState === 'invalid') {
				return 'filled-1';
			}

			return props.material ?? 'outlined';
		},
		_getLabelMaterial: (): MaterialType | undefined => {
			return props.variant === 'floating' ? undefined : 'filled-1';
		},
		// Workaround for Vue output: TS for Vue would think that it could be a function, and by this we clarify that it's a string
		_descByIds: undefined,
		_selectedLabels: '',
		_selectedLabelsId: undefined,
		_voiceOverFallback: '',
		_selectedOptions: [],
		selectAllEnabled: false,
		searchEnabled: false,
		amountOptions: 0,
		_values: [],
		_options: [],
		_hasNoOptions: false,
		_documentClickListenerCallbackId: undefined,
		_internalChangeTimestamp: 0,
		_documentScrollListenerCallbackId: undefined,
		_intersectionObserverCallbackId: undefined,
		_resizeObserverCallbackId: undefined,
		handleDocumentScroll: (event: any) => {
			if (
				event?.target?.contains &&
				event?.target?.contains(detailsRef)
			) {
				state.handleAutoPlacement();
			}
		},
		_searchValue: '',
		hasValidState: () => {
			return !!(props.validMessage ?? props.validation === 'valid');
		},
		handleValidation: () => {
			state.syncNativeSelect();
			/* For a11y reasons we need to map the correct message with the select */
			if (!selectRef?.validity.valid || props.validation === 'invalid') {
				state.setDescById(state._invalidMessageId);
				state._invalidMessage =
					props.invalidMessage ||
					selectRef?.validationMessage ||
					DEFAULT_INVALID_MESSAGE;
				if (hasVoiceOver()) {
					state._voiceOverFallback = state._invalidMessage;
					void delay(() => (state._voiceOverFallback = ''), 1000);
				}
				if (state._userInteraction) {
					state._validity = props.validation ?? 'invalid';
				}
			} else if (
				state.hasValidState() &&
				selectRef?.validity.valid &&
				props.required
			) {
				state.setDescById(state._validMessageId);
				if (hasVoiceOver()) {
					state._voiceOverFallback =
						props.validMessage ?? DEFAULT_VALID_MESSAGE;
					void delay(() => (state._voiceOverFallback = ''), 1000);
				}
				state._validity = props.validation ?? 'valid';
			} else if (stringPropVisible(props.message, props.showMessage)) {
				state.setDescById(state._messageId);
				state._validity = props.validation ?? 'no-validation';
			} else {
				state.setDescById(
					state._values?.length || state._selectedLabels?.length
						? undefined
						: state._placeholderId
				);
				state._validity = props.validation ?? 'no-validation';
			}
		},
		handleDropdownToggle: (event: GeneralEvent<HTMLDetailsElement>) => {
			if (props.onDropdownToggle) {
				event.stopPropagation();
				props.onDropdownToggle(event);
			}
			if (
				event.target instanceof HTMLDetailsElement &&
				event.target.open
			) {
				state._documentClickListenerCallbackId =
					new DocumentClickListener().addCallback((event) =>
						state.handleDocumentClose(event)
					);

				state._documentScrollListenerCallbackId =
					new DocumentScrollListener().addCallback((event) =>
						state.handleDocumentScroll(event)
					);

				// Top layer via Popover API, avoids clipping by overflow of ancestors
				if (detailsRef) {
					showFloating(detailsRef.querySelector('article'));
				}

				state.handleAutoPlacement();
				/*
				 * Snapshot testing force-opens many dropdowns at once (data-test).
				 * The ResizeObserver on document.documentElement repositions the
				 * dropdown, which can resize the document, which refires the
				 * observer - a feedback loop that, with many open dropdowns on a
				 * heavy page, never settles and blocks the screenshot (webkit
				 * times out). The one-time handleAutoPlacement above already
				 * positions it; the live observer is only needed for real runtime
				 * viewport resizes, so skip it (and the keyboard-focus workaround)
				 * under data-test.
				 */
				if (!event.target.dataset['test']) {
					state._resizeObserverCallbackId =
						new ResizeObserverListener().observe(
							document.documentElement,
							() => state.handleAutoPlacement()
						);
				}
				state._intersectionObserverCallbackId =
					new IntersectionObserverListener().observe(
						detailsRef,
						(entry) => {
							if (!entry.isIntersecting && detailsRef?.open) {
								detailsRef.open = false;
							}
						}
					);
				if (!event.target.dataset['test']) {
					state.handleOpenByKeyboardFocus();
				}
			} else {
				if (detailsRef) {
					hideFloating(detailsRef.querySelector('article'));
				}
				if (state._documentClickListenerCallbackId) {
					new DocumentClickListener().removeCallback(
						state._documentClickListenerCallbackId!
					);
				}
				if (state._documentScrollListenerCallbackId) {
					new DocumentScrollListener().removeCallback(
						state._documentScrollListenerCallbackId!
					);
				}
				if (state._resizeObserverCallbackId) {
					new ResizeObserverListener().unobserve(
						state._resizeObserverCallbackId!
					);
				}
				if (state._intersectionObserverCallbackId) {
					new IntersectionObserverListener().unobserve(
						state._intersectionObserverCallbackId!
					);
				}
			}
		},
		getNativeSelectValue: () => {
			if (state._values?.length) {
				return state._values!.at(0) ?? '';
			}

			return '';
		},
		syncNativeSelect: () => {
			if (!selectRef) {
				return;
			}

			if (getBoolean(props.multiple, 'multiple')) {
				// `select.value` selects only one option, so mark each one
				for (const option of Array.from(
					selectRef.options as HTMLOptionsCollection
				)) {
					option.selected = Boolean(
						state.getOptionChecked(option.value)
					);
				}
			} else {
				// `option.selected = false` would reselect the first option here
				selectRef.value = state.getNativeSelectValue();
			}
		},
		setDescById: (descId?: string) => {
			const descByIds: string[] = [];
			if (descId) {
				descByIds.push(descId);
			}

			if (state._selectedLabelsId && state._selectedLabels?.length) {
				descByIds.push(state._selectedLabelsId!);
			}

			state._descByIds = descByIds.join(' ');
		},
		getSelectAllLabel: () => {
			return props.selectAllLabel ?? DEFAULT_LABEL;
		},
		getOptionLabel: (option: CustomSelectOptionType) => {
			return option.label ?? option.value?.toString() ?? '';
		},
		getOptionChecked: (value?: string) => {
			if (value && state._values?.includes) {
				return state._values?.includes(value!);
			}

			return false;
		},
		getTagRemoveLabel: (option: CustomSelectOptionType) => {
			const removeTexts = props.removeTagsTexts;
			const options = props.options;
			if (removeTexts && options) {
				// Find the index of the option in the original options array
				const optionIndex = options.findIndex(
					(opt) => opt.value === option.value
				);
				if (optionIndex >= 0 && optionIndex < removeTexts.length) {
					return removeTexts[optionIndex];
				}
			}
			// Fallback to default behavior
			return `${DEFAULT_REMOVE} ${state.getOptionLabel(option)}`;
		},
		handleTagRemove: (option: CustomSelectOptionType, event?: any) => {
			/*
			 * Stop the click from reaching the DocumentClickListener. Removing
			 * the tag detaches event.target, so fieldContains returns false and
			 * an open dropdown would close. DBTag.handleRemove used to stop it;
			 * handleTagRemove has not since #8331. handleClearAll does the same
			 * for the same reason.
			 */
			if (event) {
				event.stopPropagation();
			}

			state.handleSelect(option.value);
			state.handleSummaryFocus();
		},
		handleAutoPlacement: () => {
			if (detailsRef) {
				const dropdown = detailsRef.querySelector('article');
				if (dropdown) {
					// This is a workaround for Angular
					void delay(() => {
						if (detailsRef) {
							handleFixedDropdown(
								dropdown,
								detailsRef,
								(props.placement as unknown as string) ??
									'bottom'
							);
						}
					}, 1);
				}
			}
		},
		handleArrowDownUp: (event: any) => {
			if (detailsRef?.open) {
				if (self.document) {
					const activeElement = self.document.activeElement;
					if (activeElement) {
						// 1. we check if we are currently focusing a checkbox in the dropdown
						const isCheckbox =
							activeElement.getAttribute('type') === 'checkbox' ||
							activeElement.getAttribute('type') === 'radio';

						if (isCheckbox) {
							// We navigate over the flat list of option inputs instead
							// of walking li siblings: in the Angular and Stencil output
							// every li is wrapped in a custom-element host
							// (db-custom-select-list-item), so an li has no sibling li
							// and sibling traversal would break. Group titles render no
							// input and are therefore skipped for free.
							const optionInputs: HTMLInputElement[] = Array.from(
								detailsRef.querySelectorAll(
									`input.db-custom-select-list-item-checkbox`
								)
							);
							const currentIndex = optionInputs.indexOf(
								activeElement as HTMLInputElement
							);
							if (
								event.key === 'ArrowDown' ||
								event.key === 'ArrowRight'
							) {
								const nextInput =
									currentIndex >= 0
										? optionInputs.at(currentIndex + 1)
										: undefined;
								if (nextInput) {
									nextInput.focus();
								} else {
									// We are on the last checkbox we move to the top checkbox
									state.handleFocusFirstDropdownCheckbox(
										activeElement
									);
								}
							} else {
								const prevInput =
									currentIndex > 0
										? optionInputs.at(currentIndex - 1)
										: undefined;
								if (prevInput) {
									prevInput.focus();
								} else {
									// Check if we have a "select all" checkbox (only relevant for multi-select)
									const selectAllCheckbox =
										detailsRef.querySelector(
											`input[type="checkbox"]`
										);
									if (
										selectAllCheckbox &&
										selectAllCheckbox !== activeElement
									) {
										// We are on the top list checkbox but there is a select all checkbox as well
										state.handleFocusFirstDropdownCheckbox(
											activeElement
										);
									} else {
										// We are on the top checkbox, we need to move to the search
										// or to the last checkbox
										const search =
											getSearchInput(detailsRef);
										if (search) {
											void delay(() => {
												search.focus();
											}, 100);
										} else {
											const checkboxList: HTMLInputElement[] =
												Array.from(
													detailsRef?.querySelectorAll(
														`input[type="checkbox"],input[type="radio"]`
													)
												);
											if (checkboxList.length) {
												checkboxList.at(-1)?.focus();
											}
										}
									}
								}
							}
						} else {
							// 2. If we are on the search, and press up we go back to summary and close
							if (
								activeElement.getAttribute('type') ===
									'search' &&
								(event.key === 'ArrowUp' ||
									event.key === 'ArrowLeft')
							) {
								state.handleClose(undefined, true);
								state.handleSummaryFocus();
							} else {
								// 3. Otherwise, we need to move to the first checkbox
								state.handleFocusFirstDropdownCheckbox(
									activeElement
								);
							}
						}
					}
				}
			} else if (
				event.key === 'ArrowDown' ||
				event.key === 'ArrowRight'
			) {
				// Open dropdown with arrows see https://www.w3.org/WAI/ARIA/apg/patterns/combobox/#keyboardinteraction
				state.handleAutoPlacement();
				if (detailsRef) {
					detailsRef.open = true;
				}
				state.handleOpenByKeyboardFocus();
			}

			event.stopPropagation();
			event.preventDefault();
		},
		handleKeyboardPress: (event: any) => {
			event.stopPropagation();
			if (event.key === 'Escape' && detailsRef?.open) {
				state.handleClose(undefined, true);
				state.handleSummaryFocus();
			} else if (event.key === 'Enter' && detailsRef?.open) {
				// Handle Enter key to select option like Space key
				if (self.document) {
					const activeElement = self.document
						.activeElement as HTMLInputElement;
					if (
						['checkbox', 'radio'].includes(
							activeElement.getAttribute('type') || ''
						)
					) {
						// Trigger click to simulate Space key behavior
						activeElement.click();

						event.preventDefault();
					} else if (
						activeElement.getAttribute('type') === 'search'
					) {
						// When Enter is pressed in search field, select the first available option
						const firstOption = state._options?.find(
							(opt) => !opt.isGroupTitle && !opt.disabled
						);
						if (firstOption?.value) {
							state.handleSelect(firstOption.value);
							event.preventDefault();
						}
					}
				}
			} else if (
				event.key === 'ArrowDown' ||
				event.key === 'ArrowUp' ||
				event.key === 'ArrowLeft' ||
				event.key === 'ArrowRight'
			) {
				state.handleArrowDownUp(event);
			}
		},
		handleFieldKeyboardPress: (event: any) => {
			/* Keydown originating inside <details> (summary + dropdown) is already
			   handled by the onKeyDown bound on <details> itself, which React
			   re-binds every render so it reads the current _options/_searchValue.
			   This wrapper-level listener only has to cover the tag remove buttons
			   and clear button, which render as siblings of <details> and would
			   otherwise never reach handleKeyboardPress (e.g. Escape on a tag). */
			if (detailsRef?.contains(event.target)) {
				return;
			}

			state.handleKeyboardPress(event);
		},
		handleClose: (
			event?: InteractionEvent<HTMLDetailsElement> | void,
			forceClose?: boolean
		) => {
			if (detailsRef) {
				if (forceClose) {
					detailsRef.open = false;
					state.handleSummaryFocus();
				} else if (detailsRef.open && event) {
					if (event.relatedTarget) {
						const relatedTarget =
							event.relatedTarget as HTMLElement;
						// We close if the focus moves to something like a <button> etc. which is not inside the field (<details> or the tags/clear beside it)
						// Inside a <dialog> there is some focus problem because of the top-layer
						// We do not want to focus <dialog> itself
						if (
							!state.fieldContains(relatedTarget) &&
							relatedTarget.localName !== 'dialog'
						) {
							// We need to use delay here because the combination of "contains"
							// and changing the DOM element causes a race condition inside browser
							void delay(() => {
								if (detailsRef) {
									detailsRef.open = false;
								}
							}, 1);
						}
					}
				}
			}
		},
		handleDocumentClose: (event: any) => {
			if (event) {
				// stencil is sending a custom event which wraps the pointer event into details
				const target = useTarget({
					stencil:
						typeof event.detail === 'number'
							? event.target
							: event.detail?.target,
					default: event.target
				});

				if (detailsRef?.open && !state.fieldContains(target)) {
					detailsRef.open = false;
				}
			}
		},
		fieldContains: (target?: EventTarget | null) => {
			if (!detailsRef) {
				return false;
			}
			if (detailsRef.contains(target)) {
				return true;
			}
			// The tags and clear button render as siblings of <details> inside the
			// wrapping .db-custom-select-form-field, so interacting with them must
			// not count as a click/focus outside the field (which would close the
			// dropdown or steal the summary focus).
			const field = detailsRef.closest('.db-custom-select-form-field');
			return Boolean(field && field.contains(target as Node));
		},
		handleOptionSelected: (values: string[], skipDebounce?: boolean) => {
			const skip =
				!skipDebounce &&
				new Date().getTime() - state._internalChangeTimestamp < 200;
			if (skip) return;

			state._values = values;
			state._userInteraction = true;
			if (props.onOptionSelected) {
				props.onOptionSelected(values ?? []);
			}

			useTarget({
				angular: () =>
					handleFrameworkEventAngular(
						state,
						{
							target: { values }
						},
						'values'
					),
				vue: () =>
					handleFrameworkEventVue(
						() => {},
						{
							target: { values }
						},
						'values'
					)
			});
			state._internalChangeTimestamp = new Date().getTime();
		},
		handleNativeSelectChange: (event: any) => {
			event.stopPropagation(); // Also satisfies React.

			const select = event.target as HTMLSelectElement;
			const values =
				select.selectedIndex < 0
					? []
					: Array.from(select.selectedOptions).map(
							(option: HTMLOptionElement) => option.value
						);

			const currentValues = state._values ?? [];
			const unchanged =
				values.length === currentValues.length &&
				values.every(
					(value: string, index: number) =>
						value === currentValues[index]
				);

			if (unchanged) {
				return;
			}

			// Autofill must bypass the internal-change debounce. Writing
			// selectRef.value fires no `change`, so this cannot loop back.
			state.handleOptionSelected(values, true);
		},
		handleSelect: (value?: string) => {
			if (value) {
				if (props.multiple) {
					if (state._values?.includes(value)) {
						state.handleOptionSelected(
							state._values!.filter((v: string) => v !== value)
						);
					} else {
						state.handleOptionSelected([
							...(state._values || []),
							value
						]);
					}
				} else {
					state.handleOptionSelected([value]);
					state.handleClose(undefined, true);
				}
			}
		},
		handleSelectAll: (event: any) => {
			event.stopPropagation();
			if (state._values?.length === state.amountOptions) {
				state.handleOptionSelected([]);
			} else {
				const searchValue: string | undefined =
					state.searchEnabled && searchInputRef
						? searchInputRef.value
						: undefined;

				state.handleOptionSelected(
					props.options
						? props
								.options!.filter(
									(option) =>
										!option.isGroupTitle &&
										(!searchValue ||
											option.value
												?.toLowerCase()
												.includes(
													searchValue.toLowerCase()
												))
								)
								.map((option) => option.value ?? '')
						: []
				);
			}
		},
		handleFocusFirstDropdownCheckbox: (activeElement?: Element) => {
			if (detailsRef) {
				const checkboxes: HTMLInputElement[] = Array.from(
					detailsRef.querySelectorAll(
						`input[type="checkbox"],input[type="radio"]`
					)
				);
				if (checkboxes.length) {
					const first = checkboxes.at(0);
					const checkbox =
						first === activeElement && checkboxes.length > 1
							? checkboxes.at(1)
							: first;

					if (checkbox) {
						void delay(() => {
							// Takes some time until element can be focused
							(checkbox as HTMLInputElement).focus();
						}, 1);
					}
				}
			}
		},
		handleOpenByKeyboardFocus: () => {
			if (detailsRef) {
				// Focus search if possible
				const search = getSearchInput(detailsRef);
				if (search) {
					void delay(() => {
						// Takes some time until element can be focused
						search.focus();
					}, 1);
				} else {
					// Focus first checkbox otherwise
					state.handleFocusFirstDropdownCheckbox();
				}
			}
		},
		// Don't trigger onOptionSelected event
		handleSearch: (
			valueOrEvent?: InputEvent<HTMLInputElement> | string | void
		) => {
			if (valueOrEvent === undefined) {
				return;
			}

			let filterText;

			if (typeof valueOrEvent === 'string') {
				filterText = valueOrEvent;
			} else {
				const event = valueOrEvent as InputEvent<HTMLInputElement>;
				event.stopPropagation();

				if (props.onSearch) {
					props.onSearch(event);
				}

				filterText = (event.target as HTMLInputElement).value;
				state._searchValue = filterText;
			}

			if (!props.options || !filterText || filterText.length === 0) {
				state._options = props.options;
			} else if (props.searchFilter) {
				state._options = props.options!.filter((option) =>
					props.searchFilter!(option, filterText)
				);
			} else {
				state._options = props.options!.filter(
					(option) =>
						!option.isGroupTitle &&
						state
							.getOptionLabel(option)
							.toLowerCase()
							.includes(filterText.toLowerCase())
				);
			}

			if (detailsRef?.open) {
				state.handleAutoPlacement();
			}
		},
		handleClearAll: (event: any) => {
			event.stopPropagation();

			state.handleOptionSelected([]);
			state.handleSummaryFocus();
		},
		syncDisabledButtons: () => {
			if (!_ref) {
				return;
			}
			requestAnimationFrame(() => {
				const disabled = getBoolean(props.disabled, 'disabled');
				const buttons: HTMLButtonElement[] = Array.from(
					_ref.querySelectorAll('.db-custom-select-form-field button')
				);
				for (const button of buttons) {
					if (disabled) {
						button.tabIndex = -1;
						button.disabled = true;
					} else {
						button.removeAttribute('tabindex');
						button.disabled = false;
					}
				}
			});
		},
		handleSummaryFocus: () => {
			if (detailsRef) {
				(detailsRef as HTMLDetailsElement)
					.querySelector('summary')
					?.focus();
			}
		},
		selectAllChecked: false,
		selectAllIndeterminate: false,
		resetIds: () => {
			const mId =
				props.id ??
				props.propOverrides?.id ??
				`custom-select-${uuid()}`;
			state._id = mId;
			state._messageId = mId + DEFAULT_MESSAGE_ID_SUFFIX;
			state._validMessageId = mId + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId = mId + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;
			state._selectId = mId + DEFAULT_SELECT_ID_SUFFIX;
			state._labelId = mId + DEFAULT_LABEL_ID_SUFFIX;
			state._summaryId = mId + '-summary';
			state._placeholderId = mId + DEFAULT_PLACEHOLDER_ID_SUFFIX;
			state._selectedLabelsId = mId + '-selected-labels';
			state._infoTextId = mId + '-info';
		}
	});
	// jscpd:ignore-end

	onMount(() => {
		state.resetIds();
		state._invalidMessage = props.invalidMessage || DEFAULT_INVALID_MESSAGE;
		state.syncDisabledButtons();
	});

	onUpdate(() => {
		if (props.id ?? props.propOverrides?.id) {
			state.resetIds();
		}
	}, [props.id, props.propOverrides?.id]);

	onUpdate(() => {
		if (detailsRef) {
			// The tags and clear button are siblings of <details> inside the
			// wrapping .db-custom-select-form-field, so keydown (Escape on a tag)
			// and focusout (focus leaving the component from a tag) must be
			// observed on the field wrapper - on <details> they would miss those
			// siblings. In-dropdown keyboard handling stays on <details> via its
			// onKeyDown prop, so React re-binds a fresh closure each render and
			// handleKeyboardPress reads the current _options/_searchValue instead
			// of a stale snapshot captured once when this listener was attached.
			const field =
				detailsRef.closest('.db-custom-select-form-field') ??
				detailsRef;
			field.addEventListener('keydown', (event: KeyboardEvent) =>
				state.handleFieldKeyboardPress(event)
			);
			field.addEventListener('focusout', (event: FocusEvent) =>
				state.handleClose(
					event as unknown as InteractionEvent<HTMLDetailsElement>
				)
			);
		}
	}, [detailsRef]);

	onUpdate(() => {
		if (state._id) {
			const messageId = state._id + DEFAULT_MESSAGE_ID_SUFFIX;
			state._labelId = state._id + DEFAULT_LABEL_ID_SUFFIX;
			state._selectId = state._id + DEFAULT_SELECT_ID_SUFFIX;
			state._validMessageId = state._id + DEFAULT_VALID_MESSAGE_ID_SUFFIX;
			state._invalidMessageId =
				state._id + DEFAULT_INVALID_MESSAGE_ID_SUFFIX;
			state._placeholderId = state._id + DEFAULT_PLACEHOLDER_ID_SUFFIX;

			if (stringPropVisible(props.message, props.showMessage)) {
				state.setDescById(messageId);
			} else {
				state.setDescById();
			}
		}
	}, [state._id]);

	onUpdate(() => {
		if (detailsRef) {
			const summary = detailsRef.querySelector('summary');
			if (summary) {
				summary.setAttribute(
					'aria-describedby',
					props.ariaDescribedBy ?? (state._descByIds || '')
				);
			}
		}
	}, [detailsRef, state._descByIds]);

	onUpdate(() => {
		if (props.showNoResults !== undefined) {
			state._hasNoOptions = props.showNoResults!;
		} else if (state._options) {
			state._hasNoOptions = state._options!.length === 0;
		}
	}, [props.showNoResults, props.showLoading, state._options]);

	onUpdate(() => {
		state.selectAllEnabled = Boolean(
			props.multiple && (props.showSelectAll ?? state.amountOptions > 5)
		);
	}, [props.showSelectAll, state.amountOptions, props.multiple]);

	onUpdate(() => {
		state.searchEnabled = props.showSearch ?? state.amountOptions > 9;
	}, [props.showSearch, state.amountOptions]);

	// If we inform the consumer we don't want to trigger the onOptionSelected event again
	onUpdate(() => {
		const v = props.values;

		if (Array.isArray(v)) {
			if (state._values !== v) {
				state._values = v;
			}
		} else if (v == null && state._values?.length !== 0) {
			state._values = [];
		}
	}, [props.values]);

	onUpdate(() => {
		if (selectRef) {
			state.handleValidation();
		}
	}, [state._values, selectRef, state._selectedLabels]);

	// Options may render after `values` was applied (e.g. Stencil)
	onUpdate(() => {
		state.syncNativeSelect();
	});

	onUpdate(() => {
		if (selectRef) {
			let controller = state.abortController;
			if (!controller) {
				controller = new AbortController();
				state.abortController = controller;
			}

			const initialValues = props.values;
			addResetEventListener(
				selectRef,
				() => {
					const resetValue = initialValues
						? initialValues
						: // `reset` fires before the controls are reset
							getBoolean(props.multiple, 'multiple')
							? []
							: selectRef.value
								? [selectRef.value]
								: [];
					state.handleOptionSelected(resetValue);
					state.handleValidation();
				},
				controller.signal
			);
		}
	}, [selectRef]);

	onUpdate(() => {
		state._validity = props.validation;
	}, [props.validation]);

	onUpdate(() => {
		if (state._values?.length === 0) {
			state.selectAllChecked = false;
			state.selectAllIndeterminate = false;
		} else if (state._values?.length === state.amountOptions) {
			state.selectAllIndeterminate = false;
			state.selectAllChecked = true;
		} else if (state._values) {
			state.selectAllIndeterminate = true;
		}
	}, [state._values, state.amountOptions]);

	onUpdate(() => {
		state._options = props.options;
		state.amountOptions =
			props.options?.filter((option) => !option.isGroupTitle).length ?? 0;

		// Reposition open auto-width dropdowns: replacing options can change their content width.
		if (detailsRef?.open) {
			state.handleAutoPlacement();
		}
	}, [props.options]);

	onUpdate(() => {
		state._searchValue = props.searchValue ?? '';
		if (props.searchValue) {
			const sValue = props.searchValue!; // <- workaround for Angular
			state.handleSearch(sValue);
		}
	}, [props.searchValue]);

	onUpdate(() => {
		state._selectedOptions =
			props.options?.filter((option: CustomSelectOptionType) => {
				if (!option.value || !state._values?.['includes']) {
					return false;
				}

				return (
					!option.isGroupTitle &&
					state._values?.includes(option.value)
				);
			}) ?? [];
	}, [props.options, state._values]);

	onUpdate(() => {
		if (props.selectedLabels) {
			state._selectedLabels = props.selectedLabels;
			return;
		}

		if (state._selectedOptions?.length) {
			if (props.transformSelectedLabels) {
				// We need to add this to another "const" for Angular generated output to work
				const selectedOptions = state._selectedOptions;
				const transformFn = props.transformSelectedLabels!;
				state._selectedLabels = transformFn!(selectedOptions);
				return;
			}

			if (props.selectedType === 'amount') {
				state._selectedLabels = props.amountText
					? props.amountText
					: `${state._selectedOptions?.length} ${DEFAULT_SELECTED}`;
			} else {
				state._selectedLabels = state._selectedOptions
					?.map((option: CustomSelectOptionType) =>
						state.getOptionLabel(option)
					)
					.join(', ');
			}
		} else {
			state._selectedLabels = '';
		}
	}, [
		state._selectedOptions,
		props.selectedType,
		props.amountText,
		props.selectedLabels,
		props.transformSelectedLabels
	]);

	onUpdate(() => {
		if (props.onAmountChange) {
			props.onAmountChange(state._selectedOptions?.length ?? 0);
		}
	}, [state._selectedOptions]);

	// Re-run when the disabled state flips or when the set of tags/clear button
	// changes (selection changes re-render them), see syncDisabledButtons.
	onUpdate(() => {
		state.syncDisabledButtons();
	}, [props.disabled, state._selectedOptions]);

	onUpdate(() => {
		if (selectAllRef) {
			selectAllRef.indeterminate = Boolean(state.selectAllIndeterminate);
		}
	}, [state.selectAllIndeterminate, selectAllRef]);

	onUpdate(() => {
		state._invalidMessage =
			props.invalidMessage ||
			selectRef?.validationMessage ||
			DEFAULT_INVALID_MESSAGE;
	}, [selectRef, props.invalidMessage]);

	onUnMount(() => {
		state.abortController?.abort();

		// Clean up singleton observers if dropdown was open when unmounting
		if (state._documentClickListenerCallbackId) {
			new DocumentClickListener().removeCallback(
				state._documentClickListenerCallbackId!
			);
		}
		if (state._documentScrollListenerCallbackId) {
			new DocumentScrollListener().removeCallback(
				state._documentScrollListenerCallbackId!
			);
		}
		if (state._resizeObserverCallbackId) {
			new ResizeObserverListener().unobserve(
				state._resizeObserverCallbackId!
			);
		}
		if (state._intersectionObserverCallbackId) {
			new IntersectionObserverListener().unobserve(
				state._intersectionObserverCallbackId!
			);
		}
	});

	return (
		<div
			id={state._id}
			ref={_ref}
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={getAutoValue(props.emphasis)}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-custom-select', props.className)}
			aria-invalid={state._validity === 'invalid'}
			data-custom-validity={state._validity}
			data-width={props.formFieldWidth}
			data-variant={
				props.variant === 'floating' &&
				props.selectedType === 'tag' &&
				props.multiple
					? 'above'
					: props.variant
			}
			data-required={getBooleanAsString(props.required, 'required')}
			data-hide-asterisk={getHideProp(props.showRequiredAsterisk)}
			data-placement={props.placement}
			data-selected-type={props.multiple ? props.selectedType : 'text'}
			data-hide-label={getHideProp(props.showLabel)}
			data-icon={props.icon}
			data-show-icon={getBooleanAsString(props.showIcon, 'showIcon')}>
			<label
				data-material={getAutoValue(state._getLabelMaterial())}
				data-adaptive-color={getAutoValue(state._getLabelColor())}
				data-vibrant-content={state._getVibrantContent()}
				data-emphasis={getAutoValue(props.emphasis)}
				id={state._labelId}>
				{props.label ?? DEFAULT_LABEL}
				{/* The form-submitted value. Hidden, but advertises
				    `autocomplete`, so autofill can write to it - see
				    state.handleNativeSelectChange. */}
				<select
					role="none"
					hidden
					id={state._selectId}
					tabIndex={-1}
					ref={selectRef}
					form={props.form}
					name={props.name}
					autocomplete={props.autoComplete ?? props.autocomplete}
					data-custom-validity={state._validity}
					multiple={getBoolean(props.multiple, 'multiple')}
					disabled={getBoolean(props.disabled, 'disabled')}
					required={getBoolean(props.required, 'required')}
					onChange={(event) => state.handleNativeSelectChange(event)}>
					<Show when={props.options?.length}>
						<For each={props.options}>
							{(option: CustomSelectOptionType) => (
								<option
									key={useTarget({
										vue: undefined,
										stencil: undefined,
										default: getOptionKey(
											option,
											'native-select-option-'
										)
									})}
									disabled={option.disabled}
									/* Angular effects run before render; attribute binding, so no `false` */
									selected={useTarget({
										angular:
											getBoolean(
												props.multiple,
												'multiple'
											) &&
											state.getOptionChecked(option.value)
												? true
												: undefined,
										default: undefined
									})}
									value={option.value}>
									{state.getOptionLabel(option)}
								</option>
							)}
						</For>
					</Show>
				</select>
			</label>
			<DBCustomSelectFormField>
				<Show
					when={
						state._values?.length || state._selectedLabels?.length
					}
					else={
						<span
							data-placeholder={props.placeholder ?? props.label}
							class="db-custom-select-placeholder"
							aria-hidden="true"
							id={state._placeholderId}></span>
					}>
					<Show
						when={props.selectedType === 'tag'}
						else={
							<span
								class="db-custom-select-label"
								id={state._selectedLabelsId}>
								<Show when={props.selectedPrefix}>
									<span data-visually-hidden="true">
										{props.selectedPrefix}
									</span>
								</Show>
								{state._selectedLabels}
							</span>
						}>
						<span
							class="db-custom-select-label"
							data-visually-hidden="true"
							id={state._selectedLabelsId}>
							<Show when={props.selectedPrefix}>
								{props.selectedPrefix}
							</Show>
							{state._selectedLabels}
						</span>
						<div class="db-custom-select-tags">
							{/*
							 * Render the selected tags as the CSS-only db-tag
							 * markup instead of the DBTag component. As a Stencil
							 * custom element, <db-tag> is a scoped-slot host;
							 * removing one from this shrinking list crashes
							 * Stencil's scoped-slot relocation ("elm.remove is
							 * not a function" / nodeType on null) (#8466). Plain
							 * DOM has no slot host to relocate.
							 */}
							<For each={state._selectedOptions}>
								{(option: CustomSelectOptionType) => (
									<div
										key={useTarget({
											vue: undefined,
											stencil: undefined,
											default: getOptionKey(
												option,
												'tag-'
											)
										})}
										class="db-tag"
										data-emphasis="strong">
										{state.getOptionLabel(option)}
										<button
											type="button"
											class="db-button db-tab-remove-button"
											data-icon="cross"
											data-size="small"
											data-no-text="true"
											data-variant="ghost"
											onClick={(event) =>
												state.handleTagRemove(
													option,
													event
												)
											}>
											{state.getTagRemoveLabel(option)}
											<DBTooltip variant="label">
												{state.getTagRemoveLabel(
													option
												)}
											</DBTooltip>
										</button>
									</div>
								)}
							</For>
						</div>
					</Show>
					<Show
						when={
							state._values?.length &&
							(props.showClearSelection ?? true)
						}>
						<button
							type="button"
							class="db-button db-custom-select-clear"
							data-icon="cross"
							data-material="transparent"
							data-variant="ghost"
							data-no-text="true"
							data-size="small"
							name={state._id}
							form={state._id}
							disabled={getBoolean(props.disabled, 'disabled')}
							onClick={(event) => state.handleClearAll(event)}>
							{props.clearSelectionText}
							<DBTooltip placement="top">
								{props.clearSelectionText}
							</DBTooltip>
						</button>
					</Show>
				</Show>
				<details
					ref={detailsRef}
					open={props.open}
					/* @ts-expect-error details as an event named onToggle */
					onToggle={(event) => state.handleDropdownToggle(event)}
					onKeyDown={(event) => state.handleKeyboardPress(event)}>
					<summary
						id={state._summaryId}
						class="db-custom-select-summary"
						aria-disabled={getBooleanAsString(
							props.disabled,
							'disabled'
						)}
						tabIndex={props.disabled ? -1 : undefined}
						aria-labelledby={state._labelId}></summary>
					<Show when={props.options} else={props.children}>
						<DBCustomSelectDropdown
							material="filled-1"
							width={props.dropdownWidth}>
							<Show when={state.searchEnabled}>
								<div>
									<DBInput
										ref={searchInputRef}
										name={state._id}
										form={state._id}
										type="search"
										showLabel={false}
										value={state._searchValue}
										label={
											props.searchLabel ?? DEFAULT_LABEL
										}
										placeholder={
											props.searchPlaceholder ??
											props.searchLabel
										}
										ariaDescribedBy={
											state._hasNoOptions ||
											props.showLoading
												? state._infoTextId
												: undefined
										}
										onInput={(
											event: InputEvent<HTMLInputElement>
										) => state.handleSearch(event)}
									/>
								</div>
							</Show>

							<Show
								when={state._hasNoOptions || props.showLoading}
								else={
									<>
										<Show when={state.selectAllEnabled}>
											<div>
												<div className="db-checkbox db-custom-select-list-item">
													<label>
														{/* We set a form name based on id for not sending checkboxes to a wrapping form */}
														<input
															ref={selectAllRef}
															form={state._id}
															type="checkbox"
															value="select-all"
															checked={
																state.selectAllChecked
															}
															onChange={(event) =>
																state.handleSelectAll(
																	event
																)
															}
														/>
														{state.getSelectAllLabel()}
													</label>
												</div>
											</div>
										</Show>
										<DBCustomSelectList
											multiple={getBoolean(
												props.multiple,
												'multiple'
											)}
											label={
												props.listLabel ??
												props.label ??
												DEFAULT_LABEL
											}>
											<For each={state._options}>
												{(
													option: CustomSelectOptionType
												) => (
													<DBCustomSelectListItem
														key={useTarget({
															vue: undefined,
															stencil: undefined,
															default:
																getOptionKey(
																	option,
																	'custom-select-list-item-'
																)
														})}
														type={
															props.multiple
																? 'checkbox'
																: 'radio'
														}
														showDivider={
															option.showDivider
														}
														icon={option.icon}
														isGroupTitle={
															option.isGroupTitle
														}
														groupTitle={state.getOptionLabel(
															option
														)}
														name={state._id}
														checked={state.getOptionChecked(
															option.value
														)}
														disabled={
															option.disabled
														}
														value={option.value}
														onChange={() =>
															state.handleSelect(
																option.value
															)
														}>
														{!option.isGroupTitle &&
															state.getOptionLabel(
																option
															)}
													</DBCustomSelectListItem>
												)}
											</For>
										</DBCustomSelectList>
									</>
								}>
								<Show
									when={props.showLoading}
									else={
										<DBInfotext
											id={state._infoTextId}
											semantic="warning">
											{props.noResultsText ??
												DEFAULT_MESSAGE}
										</DBInfotext>
									}>
									<DBLoadingIndicator id={state._infoTextId}>
										{props.loadingText ?? DEFAULT_MESSAGE}
									</DBLoadingIndicator>
								</Show>
							</Show>

							<div>
								<DBButton
									variant="ghost"
									width="full"
									icon="cross"
									size="small"
									name={state._id}
									form={state._id}
									onClick={() =>
										state.handleClose(undefined, true)
									}>
									{props.mobileCloseButtonText ??
										DEFAULT_CLOSE_BUTTON}
								</DBButton>
							</div>
						</DBCustomSelectDropdown>
					</Show>
				</details>
			</DBCustomSelectFormField>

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
