import {
	onMount,
	onUnMount,
	onUpdate,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	delay as utilsDelay
} from '../../utils';
import { DocumentScrollListener } from '../../utils/document-scroll-listener';
import {
	handleFixedPopover,
	hideFloating,
	showFloating
} from '../../utils/floating-components';
import { IntersectionObserverListener } from '../../utils/intersection-observer-listener';
import { ResizeObserverListener } from '../../utils/resize-observer-listener';
import { DBPopoverProps, DBPopoverState } from './model';

useMetadata({});
useDefaultProps<DBPopoverProps>({});

export default function DBPopover(props: DBPopoverProps) {
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBPopoverState>({
		_hasMounted: false,
		isExpanded: false,
		_documentScrollListenerCallbackId: undefined,
		_intersectionObserverCallbackId: undefined,
		_resizeObserverCallbackId: undefined,
		handleEscape: (event: any) => {
			if (!_ref) return;
			if (!event || event.key === 'Escape') {
				// TODO: Recursive for any child
				for (const child of Array.from(_ref.children)) {
					(child as HTMLElement).blur();
				}
			}
		},
		handleAutoPlacement: () => {
			if (!_ref) return;
			const article = _ref.querySelector(':scope > article');
			if (article) {
				// This is a workaround for angular
				void utilsDelay(() => {
					if (_ref) {
						handleFixedPopover({
							element: article,
							parent: _ref,
							forceAbsolute: getBoolean(
								props.forceAbsolute,
								'forceAbsolute'
							)
						});
					}
				}, 1);
			}
		},
		handleDocumentScroll: (event: any) => {
			if (event?.target?.contains && event?.target?.contains(_ref)) {
				state.handleAutoPlacement();
			}
		},
		handleEnter(_parent?: HTMLElement, manualOpen?: boolean): void {
			if (!manualOpen && props.open != null) {
				return;
			}

			state.isExpanded = true;
			if (_ref) {
				// Top layer via Popover API, avoids clipping by overflow of ancestors
				showFloating(_ref.querySelector(':scope > article'));
			}

			// Clean up any existing observers to prevent leaks from repeated enter
			if (state._documentScrollListenerCallbackId) {
				new DocumentScrollListener().removeCallback(
					state._documentScrollListenerCallbackId!
				);
				state._documentScrollListenerCallbackId = undefined;
			}
			if (state._resizeObserverCallbackId) {
				new ResizeObserverListener().unobserve(
					state._resizeObserverCallbackId!
				);
				state._resizeObserverCallbackId = undefined;
			}
			if (state._intersectionObserverCallbackId) {
				new IntersectionObserverListener().unobserve(
					state._intersectionObserverCallbackId!
				);
				state._intersectionObserverCallbackId = undefined;
			}

			state._documentScrollListenerCallbackId =
				new DocumentScrollListener().addCallback((event) =>
					state.handleDocumentScroll(event)
				);
			state.handleAutoPlacement();
			state._resizeObserverCallbackId =
				new ResizeObserverListener().observe(
					document.documentElement,
					() => state.handleAutoPlacement()
				);
			const child = state.getTrigger();
			if (child) {
				state._intersectionObserverCallbackId =
					new IntersectionObserverListener().observe(
						child,
						(entry) => {
							if (!entry.isIntersecting) {
								state.handleEscape(false);
							}
						}
					);
			}
		},
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		handleLeave: (_event?: any, manualOpen?: boolean) => {
			if (!manualOpen && props.open != null) {
				return;
			}

			/* CSS still shows the popover while it is hovered or focused */
			if (manualOpen || !_ref || !_ref.matches(':hover, :focus-within')) {
				state.isExpanded = false;
				if (_ref) {
					hideFloating(_ref.querySelector(':scope > article'));
				}

				if (state._documentScrollListenerCallbackId) {
					new DocumentScrollListener().removeCallback(
						state._documentScrollListenerCallbackId!
					);
					state._documentScrollListenerCallbackId = undefined;
				}

				if (state._resizeObserverCallbackId) {
					new ResizeObserverListener().unobserve(
						state._resizeObserverCallbackId!
					);
					state._resizeObserverCallbackId = undefined;
				}

				if (state._intersectionObserverCallbackId) {
					new IntersectionObserverListener().unobserve(
						state._intersectionObserverCallbackId!
					);
					state._intersectionObserverCallbackId = undefined;
				}
			}
		},
		/**
		 * Resolves the slotted trigger element by what it IS, not by its
		 * position. Stencil's `experimentalSlotFixes` slot relocation reorders
		 * children and adds marker nodes, so the former `children[0]` /
		 * `length >= 2` heuristic no longer holds. The slotted trigger carries
		 * `slot="trigger"` (Stencil) or the `trigger` attribute (Angular
		 * ng-content); React and Vue render it as the first element child
		 * before the `.db-popover-content` article (our own markup).
		 *
		 * When that host is a custom element (Stencil `db-button`, an Angular
		 * component) the focusable control lives inside it. Under
		 * `experimentalSlotFixes` the inner control is no longer exposed via
		 * `host.children`, so it is resolved with `querySelector` for the first
		 * interactive descendant instead of `children[0]`.
		 */
		getTrigger: (): Element | null => {
			if (!_ref) {
				return null;
			}

			const triggerHost: Element | null =
				_ref.querySelector(':scope > [slot="trigger"]') ??
				_ref.querySelector(':scope > [trigger]') ??
				_ref.querySelector(':scope > :not(.db-popover-content)');

			if (!triggerHost) {
				return null;
			}

			if (triggerHost.tagName.includes('-')) {
				return (
					triggerHost.querySelector(
						'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
					) ??
					triggerHost.children[0] ??
					null
				);
			}

			return triggerHost;
		}
	});

	onMount(() => {
		state._hasMounted = true;
	});

	onUnMount(() => {
		// Leave the top layer if the popover is removed while it is open
		if (_ref) {
			hideFloating(_ref.querySelector(':scope > article'));
		}
		if (state._documentScrollListenerCallbackId) {
			new DocumentScrollListener().removeCallback(
				state._documentScrollListenerCallbackId!
			);
			state._documentScrollListenerCallbackId = undefined;
		}
		if (state._resizeObserverCallbackId) {
			new ResizeObserverListener().unobserve(
				state._resizeObserverCallbackId!
			);
			state._resizeObserverCallbackId = undefined;
		}
		if (state._intersectionObserverCallbackId) {
			new IntersectionObserverListener().unobserve(
				state._intersectionObserverCallbackId!
			);
			state._intersectionObserverCallbackId = undefined;
		}
	});

	onUpdate(() => {
		if (_ref && state._hasMounted) {
			state._hasMounted = false;
			const child = state.getTrigger();
			if (child) {
				child.ariaHasPopup = 'true';
			}
			state.handleAutoPlacement();

			_ref.addEventListener('keydown', (event: any) =>
				state.handleEscape(event)
			);
			['mouseenter', 'focusin'].forEach((event) => {
				_ref.addEventListener(event, () => state.handleEnter());
			});
			['mouseleave', 'focusout'].forEach((event) => {
				_ref.addEventListener(event, () => state.handleLeave());
			});
		}
	}, [_ref, state._hasMounted]);

	onUpdate(() => {
		if (_ref) {
			const child = state.getTrigger();
			if (child) {
				// In controlled mode (open prop set), aria-expanded follows open;
				// otherwise it follows internal hover/focus state
				const expanded =
					props.open != null
						? Boolean(getBoolean(props.open, 'open'))
						: Boolean(state.isExpanded);
				child.ariaExpanded = expanded.toString();
			}
		}
	}, [_ref, state.isExpanded, props.open]);

	/*
	 * Controlled open state handler. Switching between controlled
	 * (open={true|false}) and uncontrolled (open={undefined|null}) at runtime is
	 * not supported.
	 *
	 * The handlers run deferred because they read and write the same state:
	 * Angular tracks every signal read inside an effect, so a synchronous call
	 * would let those writes re-trigger this effect endlessly. The timeout leaves
	 * the reactive context.
	 */
	onUpdate(() => {
		if (props.open == null) {
			return;
		}

		const shouldOpen = getBoolean(props.open, 'open');
		void utilsDelay(() => {
			if (shouldOpen) {
				state.handleEnter(undefined, true);
			} else {
				state.handleLeave(undefined, true);
			}
		}, 1);
	}, [props.open]);

	// jscpd:ignore-end

	return (
		<div
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			class={cls('db-popover', props.className)}>
			<Slot name="trigger" />
			<article
				class="db-popover-content"
				data-spacing={props.spacing}
				data-gap={getBooleanAsString(props.gap, 'gap')}
				data-animation={getBooleanAsString(
					props.animation ?? true,
					'animation'
				)}
				data-open={getBooleanAsString(props.open, 'open')}
				data-delay={props.delay}
				data-width={props.width}
				data-placement={props.placement}>
				{props.children}
			</article>
		</div>
	);
}
