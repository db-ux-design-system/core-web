import {
	onMount,
	onUnMount,
	onUpdate,
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import {
	DEFAULT_ID,
	DEFAULT_LABEL_ID_SUFFIX,
	DEFAULT_LOADING_TIMEOUT,
	DEFAULT_LOADING_TIMEOUT_ACTIVE,
	DEFAULT_PROGRESS_ID_SUFFIX
} from '../../shared/constants';
import { ColorType, MaterialType } from '../../shared/model';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	getHideProp,
	getNotificationRole,
	uuid
} from '../../utils';
import { DBLoadingIndicatorProps, DBLoadingIndicatorState } from './model';

useMetadata({});

useDefaultProps<DBLoadingIndicatorProps>({
	indeterminate: true,
	variant: 'circular',
	orientation: 'horizontal',
	size: 'medium',
	autoDisable: true
});

export default function DBLoadingIndicator(props: DBLoadingIndicatorProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(undefined);
	// jscpd:ignore-start
	const state = useStore<DBLoadingIndicatorState>({
		_id: DEFAULT_ID,
		_labelId: undefined,
		_progressId: undefined,
		_loadingState: 'inactive',
		_previousLoadingState: undefined,
		_timeoutId: undefined,
		_didDisableParent: false,
		// Whether THIS instance set aria-busy on the parent, so unmount only
		// clears it when we set it (a parent may carry aria-busy for unrelated
		// concurrent work that must not be cleared).
		_didSetAriaBusy: false,
		_hasMounted: false,
		_getMaterial: (): MaterialType | undefined => {
			return props.material;
		},
		_getVibrantContent: () => {
			// The indicator segment, its label and the state icon are tinted by default.
			return getAutoBooleanAsString(
				props.vibrantContent ?? true,
				'vibrantContent'
			);
		},
		_getColor: (): ColorType | undefined => {
			if (props.color) {
				return props.color;
			}

			if (state._loadingState === 'successful') {
				return 'successful';
			}

			if (state._loadingState === 'critical') {
				return 'critical';
			}

			return undefined;
		},
		resetIds: () => {
			const mId =
				props.id ||
				props.propOverrides?.id ||
				'loading-indicator-' + uuid();
			state._id = mId;
			state._labelId = mId + DEFAULT_LABEL_ID_SUFFIX;
			state._progressId = mId + DEFAULT_PROGRESS_ID_SUFFIX;
		},
		getPercentage: () => {
			if (
				getBoolean(props.indeterminate) ||
				props.value === undefined ||
				props.value === null
			) {
				return;
			}

			const value = Number(props.value);
			// max defaults to 100 (matching the native <progress> and the
			// documented default) so a determinate value without an explicit
			// max still produces a percentage instead of nothing.
			const max =
				props.max === undefined || props.max === null
					? 100
					: Number(props.max);

			// Guard against non-numeric props (e.g. Number("abc") -> NaN) and a
			// zero/negative max, which would otherwise produce "NaN" and render
			// as an invalid calc() that falls back to a full bar.
			if (Number.isNaN(value) || Number.isNaN(max) || max <= 0) {
				return;
			}

			return `${Math.min(Math.max(value / max, 0), 1).toFixed(2)}`;
		},
		getRole: (): string | undefined => {
			if (props.role) {
				return props.role;
			}

			// Map the live-region role from the state so a critical result is
			// announced assertively (alert) instead of politely (status),
			// reusing the same semantic->role mapping as DBNotification.
			// active/inactive/successful stay a polite "status" region.
			return getNotificationRole({
				semantic:
					state._loadingState === 'critical'
						? 'critical'
						: 'successful'
			});
		},
		handleParentDisabled: (forceEnable?: boolean) => {
			// Note: do not gate the whole method on props.autoDisable. When
			// autoDisable is turned off after this indicator already disabled
			// the parent, we still need to run so the parent can be re-enabled.
			if (_ref && state._hasMounted) {
				const autoDisable = getBoolean(props.autoDisable);
				let parent = (_ref as HTMLDivElement).parentElement;
				if (parent && parent.localName === 'db-loading-indicator') {
					parent = parent.parentElement;
				}

				if (parent && 'disabled' in parent) {
					if (
						autoDisable &&
						!forceEnable &&
						state._loadingState !== 'inactive' &&
						!parent.disabled
					) {
						state._didDisableParent = true;
						// Mirror the flag onto the DOM so the unmount cleanup
						// can read it from the live _ref (state is stale in the
						// React unmount closure).
						(_ref as HTMLDivElement).dataset['didDisableParent'] =
							'true';
						parent.disabled = true;
					}

					// Re-enable when we forced it, when the load finished, or
					// when autoDisable itself was turned off -- but only if this
					// instance was the one that disabled the parent.
					if (
						(forceEnable ||
							!autoDisable ||
							state._loadingState === 'inactive') &&
						state._didDisableParent
					) {
						state._didDisableParent = false;
						// Delete the marker rather than setting it to "false" so
						// it does not linger in the consumer DOM forever
						// (consistent with delete dataset.timeoutId).
						delete (_ref as HTMLDivElement).dataset[
							'didDisableParent'
						];
						parent.disabled = false;
					}
				}
			}
		},
		handleParentAria: (remove: boolean) => {
			if (_ref && state._id && state._hasMounted) {
				let parent = (_ref as HTMLDivElement).parentElement;
				if (parent && parent.localName === 'db-loading-indicator') {
					parent = parent.parentElement;
				}

				if (!parent) return;

				const isButton = parent?.localName === 'button';

				// When this is neither a button nor an overlay we never add the
				// relationship -- but if overlay was just turned off we must
				// still remove a relationship added earlier, so force removal
				// instead of bailing out.
				const shouldRemove =
					remove || !(isButton || getBoolean(props.overlay));

				// Always use aria-describedby (never aria-labelledby): on a
				// button aria-labelledby would replace the accessible name, so
				// the button would announce "Loading" instead of its own label
				// (WCAG 4.1.2 / 2.5.3). As a description the loading state is
				// added to, not substituted for, the visible label.
				const ariaAttribute = 'aria-describedby';

				const ariaDescribedBy = parent.getAttribute(ariaAttribute);
				let describedByElements = ariaDescribedBy
					? ariaDescribedBy.split(' ')
					: [];
				if (shouldRemove || state._loadingState === 'inactive') {
					if (describedByElements.includes(state._id!)) {
						describedByElements = describedByElements.filter(
							(elementId) => elementId !== state._id
						);

						// Only clear aria-busy if this instance set it; the
						// parent may carry aria-busy for unrelated work.
						if (state._didSetAriaBusy) {
							parent.ariaBusy = null;
							state._didSetAriaBusy = false;
							delete (_ref as HTMLDivElement).dataset[
								'didSetAriaBusy'
							];
						}
					} else {
						return;
					}
				} else {
					if (!describedByElements.includes(state._id!)) {
						describedByElements.push(state._id!);
					}

					if (state._loadingState === 'active') {
						parent.ariaBusy = 'true';
						state._didSetAriaBusy = true;
						// Mirror onto the DOM so the unmount cleanup can read it
						// from the live node (state is stale in the React
						// unmount closure).
						(_ref as HTMLDivElement).dataset['didSetAriaBusy'] =
							'true';
					} else if (state._didSetAriaBusy) {
						parent.ariaBusy = null;
						state._didSetAriaBusy = false;
						delete (_ref as HTMLDivElement).dataset[
							'didSetAriaBusy'
						];
					}
				}

				if (describedByElements.length) {
					parent.setAttribute(
						ariaAttribute,
						describedByElements.join(' ')
					);
				} else {
					parent.removeAttribute(ariaAttribute);
				}
			}
		},
		// Runs on unmount. Mitosis compiles onUnMount to a React
		// useEffect(() => cleanup, []) whose closure captures the first-render
		// state (_hasMounted: false, _timeoutId/_didDisableParent unset), so
		// the normal handlers would all bail out and never restore the parent.
		// This cleanup therefore reads everything from the live _ref/DOM
		// instead of from captured state.
		handleUnmount: () => {
			const root = _ref as HTMLDivElement;
			if (!root) return;

			// Read the timer handle from the DOM (state._timeoutId is stale in
			// the React unmount closure) so a pending onTimeout never fires
			// after the component is gone.
			const pendingTimeoutId = root.dataset['timeoutId'];
			if (pendingTimeoutId) {
				clearTimeout(Number(pendingTimeoutId));
				delete root.dataset['timeoutId'];
			}

			const rootId = root.id;

			let parent = root.parentElement;
			if (parent && parent.localName === 'db-loading-indicator') {
				parent = parent.parentElement;
			}

			if (!parent) return;

			// Restore aria-describedby on the parent.
			if (rootId) {
				const ariaDescribedBy = parent.getAttribute('aria-describedby');
				const describedByElements = ariaDescribedBy
					? ariaDescribedBy
							.split(' ')
							.filter((elementId) => elementId !== rootId)
					: [];

				if (describedByElements.length) {
					parent.setAttribute(
						'aria-describedby',
						describedByElements.join(' ')
					);
				} else {
					parent.removeAttribute('aria-describedby');
				}
			}

			// Only clear aria-busy if this indicator set it. The flag is
			// mirrored onto the DOM so it survives the stale React unmount
			// closure; a parent carrying aria-busy for unrelated concurrent
			// work must not be announced as ready by our unmount.
			if (root.dataset['didSetAriaBusy'] === 'true') {
				parent.ariaBusy = null;
			}

			// Re-enable the parent if this indicator disabled it. The marker
			// is read from the DOM so it survives the stale unmount closure.
			if (
				root.dataset['didDisableParent'] === 'true' &&
				'disabled' in parent
			) {
				parent.disabled = false;
			}
		}
	});

	// jscpd:ignore-end

	onMount(() => {
		state.resetIds();
		// Seed the loading state here rather than in the useStore initializer
		// (props are not reliably in scope there across all targets, and we do
		// not reference props.state inside useStore). Tradeoff: onMount compiles
		// to a post-render effect, so the SSR / first-paint markup carries the
		// initial data-state="inactive" until this runs. That is intentional and
		// not visually wrong: "inactive" paints the bare track (bar) / empty
		// circle (circular), then this promotes it to the real state within a
		// frame, so it reads as the indicator "starting" instead of flashing a
		// wrong segment. Keeping _loadingState as the template binding is
		// required because it also carries the internal transitions driven by
		// onTimeout and state changes.
		state._loadingState = props.state ?? 'active';
		state._hasMounted = true;
	});

	onUpdate(() => {
		if (props.id) {
			// Remove the parent relationship that still references the current
			// (old) _id before resetIds swaps in the new one, otherwise the
			// parent keeps a dangling aria-describedby token that the later
			// add/remove for the new id can never clean up.
			state.handleParentAria(true);
			state.resetIds();
		}
	}, [props.id]);

	onUpdate(() => {
		state.handleParentDisabled();
	}, [_ref, state._hasMounted, props.autoDisable, state._loadingState]);

	onUpdate(() => {
		state.handleParentAria(false);
	}, [
		_ref,
		state._hasMounted,
		state._loadingState,
		props.overlay,
		state._id
	]);

	onUpdate(() => {
		if (props.onTimeout) {
			if (state._loadingState === 'inactive') {
				// A cancelled load (active -> inactive) must not still fire the
				// timeout for a state the consumer already left, so clear any
				// running timer here as well.
				if (state._timeoutId) {
					clearTimeout(state._timeoutId);
					state._timeoutId = undefined;
				}

				state._previousLoadingState = 'inactive';
			}

			if (
				state._loadingState !== 'inactive' &&
				state._loadingState !== state._previousLoadingState
			) {
				state._previousLoadingState = state._loadingState;

				if (state._timeoutId) {
					clearTimeout(state._timeoutId);
				}

				// Cast the handle to the DOM number type (see model.ts / #7792).
				const timeoutId = setTimeout(
					() => {
						state._timeoutId = undefined;
						if (_ref) {
							delete (_ref as HTMLDivElement).dataset[
								'timeoutId'
							];
						}

						if (props.onTimeout) {
							props.onTimeout(state._loadingState);
						}
					},
					state._loadingState === 'active'
						? Number(
								props.timeoutActiveDuration ??
									DEFAULT_LOADING_TIMEOUT_ACTIVE
							)
						: Number(
								props.timeoutDuration ?? DEFAULT_LOADING_TIMEOUT
							)
				);
				state._timeoutId = timeoutId as unknown as number;

				// Mirror the timer handle onto the DOM so the unmount cleanup
				// can clear it even though the React unmount closure captures a
				// stale (undefined) state._timeoutId.
				if (_ref) {
					(_ref as HTMLDivElement).dataset['timeoutId'] =
						`${Number(timeoutId)}`;
				}
			}
		} else if (state._timeoutId) {
			// onTimeout was removed while a timer was still pending: this effect
			// reruns (onTimeout is a dependency) but would otherwise leave the
			// old timer and its captured callback alive, so clear it here.
			clearTimeout(state._timeoutId);
			state._timeoutId = undefined;
			if (_ref) {
				delete (_ref as HTMLDivElement).dataset['timeoutId'];
			}

			state._previousLoadingState = undefined;
		}
	}, [state._loadingState, props.onTimeout]);

	onUpdate(() => {
		if (state._loadingState === props.state) return;

		if (props.state) {
			state._loadingState = props.state;
		} else {
			// Without an explicit state both indeterminate and determinate
			// (indeterminate={false} with value/max) modes are an ongoing load,
			// so they default to "active". Determinate defaulting to "inactive"
			// would hide the circular segment / force the bar to zero and make
			// the documented value/max API render no progress.
			state._loadingState = 'active';
		}
	}, [props.state, props.indeterminate]);

	onUpdate(() => {
		if (_ref) {
			const loadingIndicator = _ref as HTMLElement;
			const percentage = state.getPercentage();
			if (percentage === undefined) {
				loadingIndicator.style.removeProperty(
					'--db-loading-indicator-percentage'
				);
			} else {
				loadingIndicator.style.setProperty(
					'--db-loading-indicator-percentage',
					percentage
				);
			}
		}
	}, [props.indeterminate, props.value, props.max, _ref]);

	onUnMount(() => {
		state.handleUnmount();
	});

	return (
		<div
			ref={_ref}
			id={state._id}
			class={cls('db-loading-indicator', props.className)}
			role={state.getRole()}
			data-material={getAutoValue(state._getMaterial())}
			data-adaptive-color={getAutoValue(state._getColor())}
			data-vibrant-content={state._getVibrantContent()}
			data-emphasis={getAutoValue(props.emphasis)}
			data-indeterminate={getBooleanAsString(props.indeterminate)}
			data-size={props.size}
			data-variant={props.variant}
			data-orientation={props.orientation}
			data-delay={props.delay}
			data-state={state._loadingState}
			data-hide-label={getHideProp(props.showLabel)}
			data-overlay={getBooleanAsString(props.overlay)}>
			<Show when={props.variant === 'circular'}>
				<svg
					class="db-loading-indicator-circle"
					viewBox={
						props.orientation === 'vertical'
							? '32 32 64 64'
							: '10 10 20 20'
					}
					aria-hidden="true">
					<circle class="db-loading-indicator-circle-track" />
					<circle class="db-loading-indicator-circle-segment" />
				</svg>
			</Show>

			<div class="db-loading-indicator-content">
				<label id={state._labelId} htmlFor={state._progressId}>
					<Show when={props.label} else={props.children}>
						{props.label}
					</Show>
				</label>
				<progress
					id={state._progressId}
					aria-label={props.propOverrides?.progress?.ariaLabel}
					value={
						getBoolean(props.indeterminate)
							? undefined
							: (props.value ?? 0)
					}
					max={
						getBoolean(props.indeterminate)
							? undefined
							: (props.max ?? 100)
					}>
					<Show when={!getBoolean(props.indeterminate)}>
						{props.progressText}
					</Show>
				</progress>
				<Show when={!getBoolean(props.indeterminate)}>
					<span
						class="db-loading-indicator-progress-text"
						aria-hidden="true"
						data-show-progress-text={getBooleanAsString(
							props.showProgressText
						)}>
						{props.progressText}
					</span>
				</Show>
			</div>
		</div>
	);
}
