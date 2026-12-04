import {
	For,
	onMount,
	onUnMount,
	onUpdate,
	Show,
	useDefaultProps,
	useRef,
	useStore
} from '@builder.io/mitosis';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	hasFocusgroupSupport,
	NAVIGATION_KEYS,
	uuid
} from '../../utils';
import DBButton from '../button/button.lite';
import DBTabItem from '../tab-item/tab-item.lite';
import DBTabList from '../tab-list/tab-list.lite';
import DBTabPanel from '../tab-panel/tab-panel.lite';
import {
	DBSimpleTabProps,
	DBTabsHandles,
	DBTabsProps,
	DBTabsState
} from './model';

useDefaultProps<DBTabsProps>({
	tabItemWidth: 'auto',
	tabItemAlignment: 'start',
	scrollStartLabel: 'Scroll start',
	scrollEndLabel: 'Scroll end'
});

export default function DBTabs(props: DBTabsProps) {
	const _ref = useRef<HTMLDivElement | null>(null);

	const state: DBTabsState = useStore<DBTabsState>({
		_activeIndex: 0,
		_synced: false,
		_hasMounted: false,
		showScrollStart: false,
		showScrollEnd: false,
		// must stay in state: needs to persist across onUpdate and onUnMount lifecycle hooks (Mitosis does not support cross-lifecycle local variables)
		_handles: {
			resizeObserver: null,
			observer: null,
			pendingRafId: null,
			scrollListener: null
		},
		// Mutate in place: a reassignment would leave stale copies in React closures and retrigger Angular effects.
		_setHandles(patch: Partial<DBTabsHandles>) {
			Object.assign(state._handles, patch);
		},
		// True when the browser natively supports the focusgroup attribute –
		// in that case we skip JS-based roving tabindex and arrow-key navigation.
		_focusgroupSupported: false,
		// Cached DOM references – updated by initTabs, used by syncSelection for fast access
		_tabButtons: [] as HTMLElement[],
		_tabPanels: [] as HTMLElement[],

		_id: undefined,

		_appliedLabel: undefined as string | undefined,

		resetIds: () => {
			state._id = props.id ?? props.propOverrides?.id ?? `tabs-${uuid()}`;
		},

		// Avoid emitting "undefined-tab-x" ids during the first (pre-mount)
		// render when no explicit id was provided. initTabs() assigns the
		// generated ids after mount once state._id is set.
		getTabId(index: number | string) {
			const baseId = props.id ?? props.propOverrides?.id ?? state._id;
			return baseId ? `${baseId}-tab-${index}` : undefined;
		},

		// See getTabId: returns undefined until a base id is available so the
		// pre-mount render does not emit "undefined-tab-panel-x" ids.
		getPanelId(index: number | string) {
			const baseId: string | undefined =
				props.id ?? props.propOverrides?.id ?? state._id;
			return baseId ? `${baseId}-tab-panel-${index}` : undefined;
		},

		getBaseId() {
			return props.id ?? props.propOverrides?.id;
		},

		activateTab(index: number) {
			// Prevent activating a disabled tab using cached references
			const buttons = state._tabButtons;
			if (buttons.length > 0) {
				const tab = buttons[index] as HTMLButtonElement | undefined;
				if (
					tab?.disabled ||
					tab?.getAttribute('aria-disabled') === 'true'
				) {
					return;
				}
			}

			const value = (buttons[index] as HTMLElement | undefined)
				?.dataset?.['value'];

			// Controlled mode: never update state or the DOM optimistically.
			// Only emit the change and let the parent drive selection via
			// props.activeIndex, which flows through onUpdate -> syncSelection.
			if (props.activeIndex !== undefined) {
				if (index === Number(props.activeIndex)) {
					return;
				}
				if (props.onIndexChange) {
					props.onIndexChange(index);
				}
				if (props.onValueChange) {
					props.onValueChange(value);
				}
				return;
			}

			// Uncontrolled mode: own the state and sync the DOM directly.
			if (state._activeIndex !== index) {
				state._activeIndex = index;
				if (props.onIndexChange) {
					props.onIndexChange(index);
				}
				if (props.onValueChange) {
					props.onValueChange(value);
				}
				state.syncSelection(index);
			}
		},

		// Lightweight method that only toggles selection state on cached references.
		// Does NOT re-query the DOM or set up IDs/ARIA – that is the job of initTabs.
		syncSelection(activeIndex?: number) {
			const buttons = state._tabButtons;
			const panels = state._tabPanels;

			const requestedIndex =
				activeIndex !== undefined ? activeIndex : state._activeIndex;

			const isEnabled = (button?: HTMLElement) =>
				!!button &&
				!(button as HTMLButtonElement).disabled &&
				button.getAttribute('aria-disabled') !== 'true';

			let currentIndex = requestedIndex;
			if (currentIndex !== -1 && buttons.length > 0) {
				if (
					currentIndex < 0 ||
					currentIndex >= buttons.length ||
					!isEnabled(buttons[currentIndex])
				) {
					const fallback = buttons.findIndex((button: HTMLElement) =>
						isEnabled(button)
					);
					currentIndex = fallback;
				}
			}

			// Persist a resolved fallback so the render path
			// (getRenderIndex -> _activeIndex) stays consistent with the DOM.
			// Without this, an invalid/disabled requested index would keep
			// _activeIndex stale and a later render could show a disabled panel
			// or hide every panel while another tab is actually selected.
			// In controlled mode, do NOT persist the fallback: the parent owns
			// the index and a later change (e.g. tab becoming enabled) must
			// still be driven by props.activeIndex without stale state blocking it.
			if (
				currentIndex !== requestedIndex &&
				props.activeIndex === undefined
			) {
				state._activeIndex = currentIndex;
			}

			const rovingIndex =
				currentIndex === -1
					? buttons.findIndex((button: HTMLElement) =>
							isEnabled(button)
						)
					: currentIndex;

			buttons.forEach((button: HTMLElement, index: number) => {
				const isSelected = currentIndex === index;
				const tabIndex = rovingIndex === index ? 0 : -1;
				button.setAttribute('aria-selected', String(isSelected));
				if (!state._focusgroupSupported) {
					button.setAttribute('tabindex', String(tabIndex));
				}
			});

			panels.forEach((panel: HTMLElement, index: number) => {
				const isSelected = currentIndex === index;
				panel.hidden = !isSelected;
			});

			state._synced = true;
		},

		handleClick(event: any) {
			const target = event.target as HTMLElement;
			const button = target.closest('[role="tab"]');
			if (!button || !_ref) return;

			// Guard against nested tabs: only handle clicks for tabs belonging to this instance
			const parentTabs = button.closest('.db-tabs');
			if (parentTabs !== _ref) return;

			const buttons = state._tabButtons;
			const index = buttons.indexOf(button as HTMLElement);

			if (index !== -1) {
				event.preventDefault();
				state.activateTab(index);
			}
		},

		handleKeyDown(event: any) {
			if (!_ref) return;

			const key = event.key;

			if (!NAVIGATION_KEYS.includes(key)) {
				return;
			}

			const buttons = state._tabButtons;
			if (buttons.length === 0) return;

			// Only handle keys that originate from a tab owned by this instance.
			// Prevents events from panel content or nested tabs bubbling up and
			// being consumed by the wrong tablist.
			const target = event.target as HTMLElement;
			const focusedButton = target?.closest('[role="tab"]');
			if (!focusedButton || focusedButton.closest('.db-tabs') !== _ref) {
				return;
			}

			const currentIndex = buttons.indexOf(focusedButton as HTMLElement);
			if (currentIndex === -1) return;

			// handle activation (enter / space) -> change panel
			if (key === 'Enter' || key === ' ') {
				event.preventDefault();
				state.activateTab(currentIndex);
				return;
			}

			// When focusgroup is supported, the browser handles arrow-key
			// navigation natively – skip our JS-based roving tabindex logic.
			if (state._focusgroupSupported) {
				return;
			}

			// Navigation keys depend on orientation: horizontal uses Left/Right,
			// vertical uses Up/Down (per WAI-ARIA tabs pattern). Home/End apply to both.
			const isVertical = props.orientation === 'vertical';
			const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
			const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';

			// handle navigation (arrows) -> moves focus
			let nextIndex: number | undefined;
			const length = buttons.length;

			if (key === nextKey) {
				nextIndex = (currentIndex + 1) % length;
			} else if (key === prevKey) {
				nextIndex = (currentIndex - 1 + length) % length;
			} else if (key === 'Home') {
				nextIndex = 0;
			} else if (key === 'End') {
				nextIndex = length - 1;
			}

			if (nextIndex !== undefined) {
				event.preventDefault();

				// Skip disabled tabs; nextKey/Home search forward, prevKey/End search backward.
				const isForward = key === nextKey || key === 'Home';
				for (let i = 0; i < length; i++) {
					const candidate = buttons[nextIndex] as HTMLButtonElement;
					if (
						!candidate?.disabled &&
						candidate?.getAttribute('aria-disabled') !== 'true'
					) {
						break;
					}
					if (isForward) {
						nextIndex = (nextIndex + 1) % length;
					} else {
						nextIndex = (nextIndex - 1 + length) % length;
					}
				}

				// do not activateTab here for manual activation, just move the focus
				const nextButton = buttons[nextIndex] as HTMLElement;
				if (
					nextButton &&
					!(nextButton as HTMLButtonElement).disabled &&
					nextButton.getAttribute('aria-disabled') !== 'true'
				) {
					state.moveRovingTabindex(nextIndex);
					nextButton.focus();
				}
			}
		},

		// Moves the roving tabindex to the tab at focusIndex: that tab becomes
		// tabindex="0" and all others tabindex="-1". Selection (aria-selected) is
		// intentionally left untouched so manual-activation keyboard users can
		// arrow through tabs without changing the active panel, per the
		// WAI-ARIA roving tabindex pattern.
		// Skipped when focusgroup is natively supported (browser manages tab stops).
		moveRovingTabindex(focusIndex: number) {
			if (state._focusgroupSupported) return;
			const buttons = state._tabButtons;
			buttons.forEach((button: HTMLElement, index: number) => {
				button.setAttribute(
					'tabindex',
					focusIndex === index ? '0' : '-1'
				);
			});
		},

		// Parses the tabs prop into a usable array. Side-effect-free so it can be
		// called directly during render (SSR-safe): the server output then
		// contains the tablist + panels instead of an empty shell that only
		// appears after onMount on the client. Mitosis has no local JSX
		// variables, so this is called from the Show/For below.
		getTabs(): DBSimpleTabProps[] {
			try {
				if (typeof props.tabs === 'string') {
					const parsed = JSON.parse(props.tabs as string);
					// Normalize hyphenated aria-label to camelCase ariaLabel
					// so the render path can forward it consistently.
					return parsed.map((tab: DBSimpleTabProps) => {
						const entry = tab as Record<string, unknown>;
						if (!entry['ariaLabel'] && entry['aria-label']) {
							return {
								...entry,
								ariaLabel: entry['aria-label']
							} as DBSimpleTabProps;
						}
						return tab;
					});
				} else if (props.tabs) {
					// Normalize hyphenated aria-label to camelCase ariaLabel
					// for object arrays as well (users may pass aria-label keys).
					// Return a shallow copy to avoid mutating frozen input data.
					return (props.tabs as DBSimpleTabProps[]).map(
						(tab: DBSimpleTabProps) => {
							const entry = tab as Record<string, unknown>;
							if (!entry['ariaLabel'] && entry['aria-label']) {
								return {
									...entry,
									ariaLabel: entry['aria-label']
								} as DBSimpleTabProps;
							}
							return tab;
						}
					);
				}
			} catch (error) {
				console.error(error);
			}
			return [];
		},

		// Resolves which panel should be visible at render time. Before mount we
		// have no live state yet, so we fall back to the initial index for
		// correct SSR/no-JS output. After initialization we render from the
		// current _activeIndex so a parent re-render (e.g. arrows behavior
		// updating scroll buttons) can never reset a panel hidden state back
		// to the initially selected tab.
		getRenderIndex(): number {
			return state._hasMounted
				? state._activeIndex
				: state.getInitialIndex();
		},

		// Returns the index that should receive tabIndex={0} during render.
		// When no tab is selected (manual mode, getRenderIndex() === -1),
		// the first non-disabled tab should still be focusable to ensure
		// at least one tab is in the sequential tab order for SSR/no-JS.
		getRenderFocusIndex(): number {
			const activeIdx = state.getRenderIndex();
			if (activeIdx !== -1) {
				return activeIdx;
			}
			// In manual mode, find the first enabled tab from the data-driven list.
			const tabs = state.getTabs();
			const firstEnabled = tabs.findIndex(
				(tab: DBSimpleTabProps) => !getBoolean(tab.disabled, 'disabled')
			);
			return firstEnabled !== -1 ? firstEnabled : 0;
		},

		// Synchronously resolves the initially selected index from props/active entry. Used during render so SSR output hides inactive panels and at mount.
		getInitialIndex(): number {
			const tabs = state.getTabs();
			const isEnabled = (tab: DBSimpleTabProps) =>
				!getBoolean(tab.disabled, 'disabled');

			if (props.activeIndex !== undefined) {
				const parsedIndex = Number(props.activeIndex);
				const idx = isNaN(parsedIndex) ? 0 : parsedIndex;
				// Clamp out-of-range or disabled controlled index to the first
				// enabled tab so the initial render is never empty.
				if (
					tabs.length > 0 &&
					(idx < 0 ||
						idx >= tabs.length ||
						(tabs[idx] && !isEnabled(tabs[idx])))
				) {
					const firstEnabled = tabs.findIndex(isEnabled);
					return firstEnabled > -1 ? firstEnabled : 0;
				}
				return idx;
			}

			if (props.initialSelectedIndex !== undefined) {
				const parsedIndex = Number(props.initialSelectedIndex);
				if (isNaN(parsedIndex)) return 0;
				// Clamp out-of-range index to the first enabled tab.
				if (tabs.length > 0 && parsedIndex >= tabs.length) {
					const firstEnabled = tabs.findIndex(isEnabled);
					return firstEnabled > -1 ? firstEnabled : 0;
				}
				// Skip disabled tabs at the requested index.
				if (
					tabs.length > 0 &&
					tabs[parsedIndex] &&
					!isEnabled(tabs[parsedIndex])
				) {
					const firstEnabled = tabs.findIndex(isEnabled);
					return firstEnabled > -1 ? firstEnabled : 0;
				}
				return parsedIndex;
			}
			if (props.initialSelectedMode === 'manually') {
				return -1;
			}

			// Find the first tab marked active that is not disabled.
			const activeTabIndex = tabs.findIndex(
				(tab: DBSimpleTabProps) =>
					getBoolean(tab.active, 'active') && isEnabled(tab)
			);
			if (activeTabIndex > -1) {
				return activeTabIndex;
			}
			// Fallback: first enabled tab (or 0 if all are disabled).
			const firstEnabled = tabs.findIndex(isEnabled);
			return firstEnabled > -1 ? firstEnabled : 0;
		},

		// Composition-API fallback: when tabs are provided as DBTabItem children
		// (no "tabs" prop), getInitialIndex() cannot see their "active" prop.
		// After initTabs() has cached the buttons, a child marked "active" has
		// already reflected aria-selected="true" onto its button, so we read it
		// back here. Returns -1 when no child is active. Only consulted for the
		// composition path and when no explicit index/mode prop was set.
		getActiveChildIndex(): number {
			return state._tabButtons.findIndex(
				(button: HTMLElement) =>
					button.getAttribute('aria-selected') === 'true' &&
					!(button as HTMLButtonElement).disabled &&
					button.getAttribute('aria-disabled') !== 'true'
			);
		},

		// Whether the active-child fallback should be consulted: only for the
		// composition API (no "tabs" prop), when no explicit selection prop and
		// no URL hash determined the start index.
		shouldUseActiveChild(hashApplied: boolean): boolean {
			return (
				!hashApplied &&
				!props.tabs &&
				props.activeIndex === undefined &&
				props.initialSelectedIndex === undefined &&
				(props.initialSelectedMode === undefined ||
					props.initialSelectedMode === 'auto')
			);
		},

		// Returns the live tablist DOM element by querying _ref.
		// IMPORTANT: Do NOT store DOM elements in useStore and call native methods
		// like scrollBy() on them. Mitosis/React wraps state values in proxies that
		// strip native DOM prototypes, causing silent no-ops. Always query fresh.
		_getScrollContainer(): Element | null {
			return _ref?.querySelector('[role="tablist"]') ?? null;
		},

		// Detects RTL direction on the scroll container via computed style.
		_isRtl(): boolean {
			const container = state._getScrollContainer();
			return (
				!!container &&
				typeof getComputedStyle !== 'undefined' &&
				getComputedStyle(container).direction === 'rtl'
			);
		},

		// Determines the visibility of scroll buttons based on the scroll position of the container.
		evaluateScrollButtons(tList: Element) {
			const needsScroll = tList.scrollWidth > tList.clientWidth;
			if (!needsScroll) {
				state.showScrollStart = false;
				state.showScrollEnd = false;
				return;
			}

			const scrollPos = Math.abs(tList.scrollLeft);
			const maxScroll = tList.scrollWidth - tList.clientWidth;
			const tolerance = 2;

			state.showScrollStart = scrollPos > tolerance;
			state.showScrollEnd = scrollPos < maxScroll - tolerance;
		},

		// Scrolls the tab list container horizontally by a specified distance.
		scroll(toStart?: boolean) {
			const container = state._getScrollContainer();
			if (!container) {
				return;
			}

			let step = Number(props.arrowScrollDistance) || 120;
			const isLeft = !!toStart;
			const isRtl = state._isRtl();

			if (isLeft !== isRtl) {
				step *= -1;
			}

			container.scrollBy({ left: step, behavior: 'smooth' });
		},

		initTabList() {
			if (_ref) {
				const container =
					state._getScrollContainer() as HTMLElement | null;

				if (container) {
					// Set ARIA here (after paint, when tablist exists); onUpdate hooks only fire reliably for later prop changes.
					container.setAttribute(
						'aria-orientation',
						props.orientation ?? 'horizontal'
					);

					// Set the focusgroup attribute to match orientation.
					// The tablist value defaults to inline wrap (horizontal);
					// for vertical tabs we override with block.
					const focusgroupValue =
						props.orientation === 'vertical'
							? 'tablist block wrap'
							: 'tablist';
					container.setAttribute('focusgroup', focusgroupValue);

					const label = props.label;
					if (label) {
						container.setAttribute('aria-label', label);
						state._appliedLabel = label;
					}

					if (props.behavior === 'arrows') {
						state.evaluateScrollButtons(container);

						// Set up the scroll listener only once to avoid an Angular effect loop (initTabList reads + writes _handles.scrollListener).
						if (!state._handles.scrollListener) {
							const onScroll = () =>
								state.evaluateScrollButtons(container);
							state._setHandles({
								scrollListener: { fn: onScroll, container }
							});
							container.addEventListener('scroll', onScroll);
						}

						if (!state._handles.resizeObserver) {
							const observer = new ResizeObserver(() => {
								state.evaluateScrollButtons(container);
							});
							observer.observe(container);
							state._setHandles({ resizeObserver: observer });
						}
					}
				}
			}
		},

		// Removes the scroll listener + resize observer and hides the scroll buttons (arrows behavior teardown).
		_teardownScrollHandlers() {
			const _listener = state._handles.scrollListener;
			_listener?.container.removeEventListener('scroll', _listener.fn);
			state._handles.resizeObserver?.disconnect();
			state._setHandles({ scrollListener: null, resizeObserver: null });
			state.showScrollStart = false;
			state.showScrollEnd = false;
		},

		// True only for panels that belong directly to this DBTabs instance.
		// We look at the nearest ancestor that is either a ".db-tabs" root or
		// another [role="tabpanel"]: if it is this instance root (_ref) the
		// panel is a direct child; if an intervening tabpanel (foreign tabpanel
		// rendered inside a panel content) or a nested ".db-tabs" is hit
		// first, the panel is not ours and must not shift the index mapping.
		_isOwnedPanel(panel: HTMLElement): boolean {
			const owner = panel.parentElement?.closest(
				'.db-tabs, [role="tabpanel"]'
			);
			return owner === _ref;
		},

		// Resolves the initially selected index from the URL hash if it matches
		// this tabs instance. Returns { startIndex, hashApplied } so the caller
		// can decide whether to consult the active-child fallback.
		_resolveHashIndex(): { startIndex: number; hashApplied: boolean } {
			let startIndex = state.getInitialIndex();
			let hashApplied = false;

			const baseId = state.getBaseId();
			if (
				typeof window !== 'undefined' &&
				window.location.hash &&
				baseId
			) {
				const hashId = window.location.hash.substring(1);
				const prefix = `${baseId}-tab-`;

				if (hashId.startsWith(prefix)) {
					const indexStr = hashId.replace(prefix, '');
					const index = parseInt(indexStr, 10);

					if (!isNaN(index)) {
						startIndex = index;
						hashApplied = true;
					}
				}
			}

			return { startIndex, hashApplied };
		},

		// Sets up a MutationObserver on _ref that watches for structural
		// tab/panel changes and disabled attribute mutations. Re-runs
		// initTabList/initTabs/syncSelection as needed via RAF batching.
		_setupObserver() {
			if (!_ref) return;

			const observer = new MutationObserver((mutations) => {
				const isTabNode = (node: Node) => {
					const element = node as Element;
					return (
						!!element.matches &&
						(element.matches('[role="tab"], [role="tabpanel"]') ||
							!!element.querySelector?.(
								'[role="tab"], [role="tabpanel"]'
							))
					);
				};

				const hasTabChange = mutations.some(
					(mutation) =>
						Array.from(mutation.addedNodes).some(isTabNode) ||
						Array.from(mutation.removedNodes).some(isTabNode)
				);

				const hasContentChange = mutations.some(
					(mutation) => mutation.type === 'characterData'
				);

				// Detect disabled/aria-disabled attribute changes on tab buttons
				// so that selection falls back when the active tab becomes disabled.
				const hasDisabledChange = mutations.some(
					(mutation) =>
						mutation.type === 'attributes' &&
						(mutation.attributeName === 'disabled' ||
							mutation.attributeName === 'aria-disabled') &&
						(mutation.target as Element)?.getAttribute?.('role') ===
							'tab'
				);

				if (!hasTabChange && !hasContentChange && !hasDisabledChange)
					return;

				// Hide any just-inserted owned panel synchronously (before paint)
				// so it does not flash visible for a frame while the RAF-batched
				// re-init is still pending. A freshly added panel is never the
				// active one at insertion time, so hiding it is always safe here.
				if (hasTabChange) {
					for (const mutation of mutations) {
						for (const node of Array.from(mutation.addedNodes)) {
							const element = node as HTMLElement;
							if (!element.querySelectorAll) continue;
							const addedPanels =
								element.getAttribute?.('role') === 'tabpanel'
									? [element]
									: Array.from<HTMLElement>(
											element.querySelectorAll(
												'[role="tabpanel"]'
											)
										);
							for (const panel of addedPanels) {
								if (state._isOwnedPanel(panel)) {
									panel.hidden = true;
								}
							}
						}
					}
				}

				const rafId = state._handles.pendingRafId;
				if (rafId !== null) cancelAnimationFrame(rafId);
				const nextRafId = requestAnimationFrame(() => {
					state._setHandles({ pendingRafId: null });
					state.initTabList();
					if (hasTabChange) {
						/* initTabs preserves the selected index by element identity and returns it, so a structural change that shifts indices keeps the right tab selected even in React, where state._activeIndex is stale inside this observer closure. */
						const resolvedIndex = state.initTabs();
						state.syncSelection(resolvedIndex);
					}
					if (hasDisabledChange) {
						state.syncSelection(state._activeIndex);
					}
				});
				state._setHandles({ pendingRafId: nextRafId });
			});

			observer.observe(_ref, {
				childList: true,
				subtree: true,
				characterData: true,
				attributes: true,
				attributeFilter: ['disabled', 'aria-disabled']
			});

			state._setHandles({ observer });
		},

		// Re-queries the DOM for button/panel elements, caches them, and
		// (re-)applies IDs + ARIA wiring. Called on mount, when the
		// MutationObserver detects structural changes, and when props.tabs changes.
		// Selection state (aria-selected/tabindex/hidden) is handled by syncSelection.
		initTabs() {
			const baseId =
				props.id ?? props.propOverrides?.id ?? state._id ?? _ref?.id;
			if (!baseId || !_ref) return state._activeIndex;

			const tabListEl = state._getScrollContainer();
			const panels = Array.from<HTMLElement>(
				_ref?.querySelectorAll('[role="tabpanel"]') ?? []
			).filter((panel) => state._isOwnedPanel(panel));

			if (!tabListEl) return state._activeIndex;

			const buttons = Array.from<HTMLElement>(
				tabListEl.querySelectorAll('[role="tab"]')
			);

			const previousSelectedButton = buttons.find(
				(button: HTMLElement) =>
					button.getAttribute('aria-selected') === 'true'
			);

			state._tabButtons = buttons;
			state._tabPanels = panels;

			// Resolve the index the caller should sync to and return it, rather
			// than relying on state._activeIndex afterwards: in the React output
			// the MutationObserver callback is a mount-render closure, so a write
			// to state._activeIndex here is not visible to the syncSelection call
			// that follows in the same closure (it would re-apply the stale index
			// and drop the preserved selection). The caller passes this return
			// value straight into syncSelection instead.
			let resolvedIndex = state._activeIndex;

			// If the previously selected tab still exists, keep it selected at
			// its new index; only fall back to the numeric index when it was
			// actually removed (syncSelection then clamps to the first enabled).
			if (previousSelectedButton) {
				const preservedIndex = buttons.indexOf(previousSelectedButton);
				if (preservedIndex !== -1 && props.activeIndex === undefined) {
					state._activeIndex = preservedIndex;
					resolvedIndex = preservedIndex;
				}
			}

			buttons.forEach((button: HTMLElement, index: number) => {
				const panel = panels[index];

				const buttonId = `${baseId}-tab-${index}`;
				button.id = buttonId;

				if (panel) {
					const panelId = `${baseId}-tab-panel-${index}`;

					panel.id = panelId;
					button.setAttribute('aria-controls', panelId);
					panel.setAttribute('aria-labelledby', buttonId);

					/* Hide a freshly added panel on the same commit (no flash); syncSelection then resolves the authoritative state. Skipped while nothing is selected yet, otherwise every panel would be hidden until the first sync (#8654). */
					if (previousSelectedButton) {
						panel.hidden =
							button.getAttribute('aria-selected') !== 'true';
					}
				}
			});

			return resolvedIndex;
		}
	});

	// Re-initialize only when the declarative tabs prop is actually set and
	// changes. getTabs() renders directly, so no caching is needed; we just
	// re-wire ids/ARIA + selection for the freshly rendered DOM. Guarded by
	// props.tabs so composition-API usage (children only) relies on the
	// MutationObserver instead, avoiding a re-init feedback loop in Angular.
	onUpdate(() => {
		if (state._hasMounted && props.tabs) {
			state.initTabList();
			const resolvedIndex = state.initTabs();
			state.syncSelection(resolvedIndex);
		}
	}, [props.tabs, state._hasMounted]);

	// Reset IDs when the id prop changes
	onUpdate(() => {
		if (props.id ?? props.propOverrides?.id) {
			state.resetIds();
		}
	}, [props.id, props.propOverrides?.id]);

	// Re-initialize child IDs/ARIA whenever the base id is (re)assigned
	onUpdate(() => {
		if (state._id) {
			state.initTabs();
		}
	}, [state._id]);

	// Reflect orientation changes onto the tablist aria-orientation
	onUpdate(() => {
		if (_ref) {
			const container = state._getScrollContainer() as HTMLElement | null;
			container?.setAttribute(
				'aria-orientation',
				props.orientation ?? 'horizontal'
			);
			// Keep the focusgroup attribute in sync so browsers that support
			// it use the correct axis for arrow-key navigation.
			if (container) {
				const focusgroupValue =
					props.orientation === 'vertical'
						? 'tablist block wrap'
						: 'tablist';
				container.setAttribute('focusgroup', focusgroupValue);
			}
		}
	}, [_ref, props.orientation]);

	// Reflect label changes onto the tablist aria-label
	onUpdate(() => {
		if (_ref) {
			const label = props.label;
			const container = state._getScrollContainer() as HTMLElement | null;
			if (label) {
				container?.setAttribute('aria-label', label);
				state._appliedLabel = label;
			} else if (state._appliedLabel) {
				// Only remove aria-label if we previously set it;
				// preserve any consumer-provided label on DBTabList.
				const current = container?.getAttribute('aria-label');
				if (current === state._appliedLabel) {
					container?.removeAttribute('aria-label');
				}
				state._appliedLabel = undefined;
			}
		}
	}, [_ref, props.label]);

	// Re-init or tear down the arrows scroll handling when behavior changes.
	onUpdate(() => {
		if (_ref) {
			if (props.behavior === 'arrows') {
				state.initTabList();
			} else {
				state._teardownScrollHandlers();
			}
		}
	}, [_ref, props.behavior]);

	// Controlled mode: mirror external activeIndex into internal state.
	// The syncSelection onUpdate below then runs the same way as for internal changes.
	onUpdate(() => {
		if (props.activeIndex !== undefined) {
			const newIndex = Number(props.activeIndex);
			if (!isNaN(newIndex)) {
				state._activeIndex = newIndex;
			}
		}
	}, [props.activeIndex]);

	// Apply selection once the active index and the cached button references
	// are available. Keeps DOM mutations out of initTabs and ensures we never
	// sync against a not-yet-queried DOM. Panels are included as a dependency so
	// the selection re-runs when they change, but are not required (tabs may be
	// used without panels).
	onUpdate(() => {
		if (state._hasMounted && state._tabButtons.length > 0) {
			state.syncSelection(state._activeIndex);
		}
	}, [
		state._tabButtons,
		state._tabPanels,
		state._activeIndex,
		state._hasMounted
	]);

	onMount(() => {
		state._focusgroupSupported = hasFocusgroupSupport();
		state.resetIds();

		const { startIndex, hashApplied } = state._resolveHashIndex();

		state._activeIndex = startIndex;
		state._hasMounted = true;

		if (typeof window !== 'undefined' && _ref) {
			// Run initialization synchronously — DOM is ready at onMount,
			// children are already rendered in all target frameworks.
			// This eliminates the previous RAF deferral and the duplicate
			// pre-paint sync block, preventing any flash of unstyled panels.
			state.initTabList();
			state.initTabs();

			let resolvedIndex = startIndex;
			if (state.shouldUseActiveChild(hashApplied)) {
				const activeChildIndex = state.getActiveChildIndex();
				if (activeChildIndex > -1) {
					resolvedIndex = activeChildIndex;
					state._activeIndex = activeChildIndex;
				}
			}

			state.syncSelection(resolvedIndex);
		}

		state._setupObserver();
	});

	onUnMount(() => {
		const rafId = state._handles.pendingRafId;
		if (rafId !== null) {
			cancelAnimationFrame(rafId);
		}
		state._teardownScrollHandlers();
		state._handles.observer?.disconnect();
		state._setHandles({ pendingRafId: null, observer: null });
	});

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id ?? state._id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={
				getAutoValue(props.altStateMaterial) ?? 'transparent'
			}
			data-alt-state-adaptive-color={getAutoValue(props.altStateColor)}
			data-alt-state-vibrant-content={getAutoBooleanAsString(
				props.altStateVibrantContent,
				'altStateVibrantContent'
			)}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			class={cls('db-tabs', props.className)}
			data-orientation={props.orientation}
			data-scroll-behavior={props.behavior}
			data-tab-item-alignment={props.tabItemAlignment}
			data-tab-item-width={props.tabItemWidth}
			data-initial-selected-mode={props.initialSelectedMode}
			data-synced={getBooleanAsString(state._synced)}
			onClick={(event) => state.handleClick(event)}
			onKeyDown={(event) => state.handleKeyDown(event)}>
			<Show when={state.showScrollStart}>
				<div class="overflow-scroll-left-button-container">
					<DBButton
						class="overflow-scroll-left-button"
						variant="ghost"
						icon="chevron_left"
						type="button"
						noText
						onClick={() => state.scroll(true)}>
						{props.scrollStartLabel}
					</DBButton>
				</div>
			</Show>
			<Show when={state.getTabs().length} else={props.children}>
				<DBTabList
					orientation={props.orientation}
					aria-label={props.label}>
					<For each={state.getTabs()}>
						{(tab: DBSimpleTabProps, index: number) => (
							<DBTabItem
								key={props.label + 'tab-item' + index}
								aria-label={tab.ariaLabel}
								label={tab.label}
								icon={tab.icon}
								showIcon={tab.showIcon}
								iconTrailing={tab.iconTrailing}
								showIconTrailing={tab.showIconTrailing}
								disabled={tab.disabled}
								active={
									state.getRenderIndex() === -1
										? false
										: state.getRenderIndex() === index
								}
								value={tab.value}
							/>
						)}
					</For>
				</DBTabList>
				<For each={state.getTabs()}>
					{(tab: DBSimpleTabProps, index: number) => (
						<DBTabPanel
							key={props.label + 'tab-panel' + index}
							content={tab.content}>
							{tab.children}
						</DBTabPanel>
					)}
				</For>
			</Show>
			<Show when={state.showScrollEnd}>
				<div class="overflow-scroll-right-button-container">
					<DBButton
						class="overflow-scroll-right-button"
						variant="ghost"
						icon="chevron_right"
						noText
						onClick={() => state.scroll(false)}>
						{props.scrollEndLabel}
					</DBButton>
				</div>
			</Show>
		</div>
	);
}
