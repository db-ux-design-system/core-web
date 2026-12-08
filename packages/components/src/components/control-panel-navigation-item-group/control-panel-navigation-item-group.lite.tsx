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
import { DEFAULT_BACK } from '../../shared/constants';
import { ClickEvent, NavigationItemGroupVariantType } from '../../shared/model';
import { cls, delay, getBoolean, getBooleanAsString, uuid } from '../../utils';
import { handleDataOutside } from '../../utils/floating-components';
import { IntersectionObserverListener } from '../../utils/intersection-observer-listener';
import {
	adjustNestedSubNavigationPosition,
	handleSubNavigationPosition,
	NavigationItemSafeTriangle
} from '../../utils/navigation';
import DBButton from '../button/button.lite';
import DBTooltip from '../tooltip/tooltip.lite';
import {
	DBControlPanelNavigationItemGroupProps,
	DBControlPanelNavigationItemGroupState
} from './model';

useMetadata({});

useDefaultProps<DBControlPanelNavigationItemGroupProps>({});

export default function DBControlPanelNavigationItemGroup(
	props: DBControlPanelNavigationItemGroupProps
) {
	// This is used as forwardRef
	const _ref = useRef<HTMLLIElement | any>(null);
	const _menuRef = useRef<HTMLElement | any>(null);
	const _buttonRef = useRef<HTMLButtonElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBControlPanelNavigationItemGroupState>({
		isSubNavigationExpanded: false,
		autoClose: false,
		_variant: undefined,
		_hasMounted: false,
		_role: undefined,
		_attributeObserver: undefined,
		_variantObserver: undefined,
		_itemGroupMenuId:
			'db-control-panel-navigation-item-group-menu-' + uuid(),
		_intersectionObserverCallbackId: undefined,
		navigationItemSafeTriangle: undefined,
		_update() {
			if (!_ref) return;
			const nav = (_ref as HTMLElement).closest(
				'.db-control-panel-navigation'
			);
			if (!nav || !nav.hasAttribute('data-variant')) return;
			const variantValue = nav.getAttribute(
				'data-variant'
			) as NavigationItemGroupVariantType;

			const isPopover = variantValue === 'popover';
			const isDrilldown = variantValue === 'drilldown';

			// When a sub-navigation is expanded in drilldown mode, mark sibling
			// navigation items as inert so screenreader/keyboard focus cannot
			// escape the visible overlay (resolves #5883).
			if (isDrilldown && state.isSubNavigationExpanded) {
				state._setSiblingsInert(true);

				// Reset the scroll offset of the container that this level lives
				// in, so the absolutely positioned overlay (inset: 0) aligns
				// with the top of the visible scrollport. Locking overflow in
				// CSS only stops further scrolling; it does not clear an
				// existing scrollTop, which would otherwise push the overlay up
				// by that offset during the slide (resolves the scroll-offset
				// review feedback). There is no CSS equivalent for this.
				state._resetScrollOwner();

				// Move focus to the first navigation item link inside the sub-menu
				if (_menuRef) {
					const firstLink = (_menuRef as HTMLElement).querySelector(
						'.db-control-panel-navigation-item a'
					) as HTMLElement | null;
					if (firstLink) {
						firstLink.focus();
					}
				}
			} else {
				state._setSiblingsInert(false);
			}

			handleSubNavigationPosition({ element: _menuRef, isPopover });
			// Track the applied variant on the DOM element instead of reading
			// state._variant: _update is also called from the data-variant
			// MutationObserver, which is registered once. In React that
			// callback keeps the state from registration time, so a state
			// comparison would never see the switch back (resolves #8933).
			if ((_ref as any).__appliedVariant === variantValue) return;
			(_ref as any).__appliedVariant = variantValue;
			state._variant = variantValue;

			if (isPopover) {
				state._enablePopover();
			} else {
				state._teardownPopover();
			}
		},
		_handleFocusIn: () => {
			state.isSubNavigationExpanded = true;
		},
		_handleFocusOut: (event: any) => {
			if (!event) return;
			const relatedTarget = event.relatedTarget as HTMLElement | null;
			if (
				!relatedTarget ||
				!(_ref as HTMLElement).contains(relatedTarget)
			) {
				state.isSubNavigationExpanded = false;
			}
		},
		_handleMouseEnter: () => {
			state.isSubNavigationExpanded = true;
			// Compute a precise pixel-based transform to keep the
			// menu within the viewport (replaces the CSS -200% shift).
			adjustNestedSubNavigationPosition(_menuRef);
			// Check if the menu overflows the viewport and set
			// data-outside-vy / data-outside-vx for CSS flipping.
			// visibility:hidden elements report correct layout via
			// getBoundingClientRect, so we can measure immediately.
			handleDataOutside(_menuRef);
		},
		_handleMouseLeave: () => {
			state.isSubNavigationExpanded = false;
		},
		_setSiblingsInert: (inert: boolean) => {
			if (!_ref || !_menuRef) return;

			// 1. Mark sibling items within the closest parent <menu> as inert.
			// In frameworks like Angular and Stencil, custom element hosts
			// wrap the <li>, so parentElement is the host, not the <menu>.
			// Walk up to the nearest ancestor <menu> and mark its children.
			const closestMenu = (_ref as HTMLElement).closest('menu');
			if (closestMenu) {
				const siblings = closestMenu.children;
				for (let i = 0; i < siblings.length; i++) {
					const sibling = siblings[i] as HTMLElement;
					// Skip the element that contains our _ref
					if (
						sibling === (_ref as HTMLElement) ||
						sibling.contains(_ref as HTMLElement)
					) {
						continue;
					}
					if (inert) {
						sibling.setAttribute('inert', '');
					} else {
						sibling.removeAttribute('inert');
					}
				}
			}

			// 2. Mark the expand button as inert when the sub-menu
			// overlay is open, since it is visually behind the overlay.
			if (_buttonRef) {
				if (inert) {
					(_buttonRef as HTMLElement).setAttribute('inert', '');
				} else {
					(_buttonRef as HTMLElement).removeAttribute('inert');
				}
			}

			// 3. Mark other sections in the drawer scroll container as inert
			// (e.g. meta navigation), but NOT the <nav> ancestor of this item.
			const scrollContainer = (_ref as HTMLElement).closest(
				'.db-control-panel-mobile-drawer-scroll-container'
			);
			if (scrollContainer) {
				const children = scrollContainer.children;
				for (let i = 0; i < children.length; i++) {
					const child = children[i] as HTMLElement;
					// Skip the child that contains our _ref (the navigation)
					if (child.contains(_ref as HTMLElement)) {
						continue;
					}
					if (inert) {
						child.setAttribute('inert', '');
					} else {
						child.removeAttribute('inert');
					}
				}
			}
		},
		_resetScrollOwner: () => {
			if (!_ref) return;

			const scrollBoundaryClasses = [
				'db-control-panel-desktop-scroll-container',
				'db-control-panel-mobile-drawer-scroll-container',
				'db-shell-sub-navigation'
			];

			let current: HTMLElement | null = _ref as HTMLElement;
			while (current && current !== document.body) {
				if (current.scrollTop > 0) {
					current.scrollTop = 0;
				}
				if (
					scrollBoundaryClasses.some((boundaryClass) =>
						(current as HTMLElement).classList.contains(
							boundaryClass
						)
					)
				) {
					break;
				}
				current = current.parentElement;
			}
		},
		_enablePopover: () => {
			// The attached listeners on the DOM element are the source of
			// truth, not state: this runs from observer callbacks that can
			// hold stale state in React (see _update, resolves #8933).
			if (!_ref || (_ref as any).__popoverListeners) return;

			if (!state.navigationItemSafeTriangle) {
				state.navigationItemSafeTriangle =
					new NavigationItemSafeTriangle(_ref, _menuRef);
			}

			if (!(_ref as any).__intersectionObserverCallbackId) {
				const callbackId = new IntersectionObserverListener().observe(
					_buttonRef,
					(entry) => {
						if (!entry.isIntersecting) {
							state.forceClose();
						}
					}
				);
				(_ref as any).__intersectionObserverCallbackId = callbackId;
				state._intersectionObserverCallbackId = callbackId;
			}

			const mouseEnter = () => {
				state._handleMouseEnter();
			};
			const mouseLeave = () => {
				state._handleMouseLeave();
			};
			const focusIn = () => {
				state._handleFocusIn();
			};
			const focusOut = (event: any) => {
				state._handleFocusOut(event);
			};

			// Store listener references on the DOM element to avoid
			// framework-specific state issues (React useState interprets
			// function values as updater functions, triggering the handler
			// immediately instead of storing it).
			(_ref as any).__popoverListeners = {
				mouseEnter,
				mouseLeave,
				focusIn,
				focusOut
			};

			_ref.addEventListener('mouseenter', mouseEnter);
			_ref.addEventListener('mouseleave', mouseLeave);
			_ref.addEventListener('focusin', focusIn);
			_ref.addEventListener('focusout', focusOut);
		},
		_teardownPopover: () => {
			// Read from the DOM element instead of state, see _enablePopover.
			const listeners = _ref
				? (_ref as any).__popoverListeners
				: undefined;
			if (!listeners) return;

			_ref.removeEventListener('mouseenter', listeners.mouseEnter);
			_ref.removeEventListener('mouseleave', listeners.mouseLeave);
			_ref.removeEventListener('focusin', listeners.focusIn);
			_ref.removeEventListener('focusout', listeners.focusOut);
			(_ref as any).__popoverListeners = undefined;

			state.isSubNavigationExpanded = false;
			state.navigationItemSafeTriangle = undefined;

			const callbackId = (_ref as any).__intersectionObserverCallbackId;
			if (callbackId) {
				new IntersectionObserverListener().unobserve(callbackId);
				(_ref as any).__intersectionObserverCallbackId = undefined;
			}
			state._intersectionObserverCallbackId = undefined;
		},
		onScroll: () => {
			if (_menuRef) {
				state._update();
			}
		},
		handleNavigationItemClick: (event: any) => {
			if (event?.target?.nodeName === 'A') {
				state.forceClose();
			}
		},
		forceClose: () => {
			state.autoClose = true;
			void delay(() => {
				state.autoClose = false;
			}, 300);
		},
		handleClick: (event: ClickEvent<HTMLButtonElement> | any) => {
			if (state._variant !== 'popover') {
				state.isSubNavigationExpanded = !state.isSubNavigationExpanded;
			}

			// When triggered programmatically by the single-behavior observer,
			// clean up the collapsing marker and stop bubbling so parent
			// handlers (e.g. control-panel-mobile) are not triggered.
			if (
				_buttonRef &&
				(_buttonRef as HTMLElement).dataset['isCollapsing'] === 'true'
			) {
				(_buttonRef as HTMLElement).removeAttribute(
					'data-is-collapsing'
				);
				event.stopPropagation();
				return;
			}

			if (props.onClick) {
				// Prevent click from bubbling to the control-panel-mobile
				// handleNavigationItemClick which would close the drawer.
				event.stopPropagation();
				props.onClick(event);
			}
		},
		handleBackClick: (event: ClickEvent<HTMLButtonElement> | any) => {
			event.stopPropagation();
			state.isSubNavigationExpanded = false;

			// Return focus to the expand button after closing the sub-menu.
			// Use a delay to ensure the inert attribute has been removed first.
			void delay(() => {
				if (_buttonRef) {
					(_buttonRef as HTMLElement).focus();
				}
			}, 1);
		},
		handleEscape: (event: any) => {
			if (!event || event.key === 'Escape') {
				event?.stopPropagation();
				state.isSubNavigationExpanded = false;
				state.forceClose();
				// Return focus to expand button after the inert attribute is removed
				void delay(() => {
					if (_buttonRef) {
						(_buttonRef as HTMLElement).focus();
					}
				}, 1);
			}
		}
	});
	// jscpd:ignore-end

	onMount(() => {
		state._hasMounted = true;
	});

	// Observe role attribute set imperatively by the parent navigation
	// and persist it in state so frameworks re-apply it after reconciliation.
	onUpdate(() => {
		if (!state._hasMounted || !_ref || state._attributeObserver) return;

		// Read initial role value synchronously in case parent set it before mount
		const initialRole =
			(_ref as HTMLElement).getAttribute('role') ?? undefined;
		if (initialRole !== state._role) {
			state._role = initialRole;
		}

		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				if (mutation.attributeName === 'role') {
					const newRole =
						(_ref as HTMLElement).getAttribute('role') ?? undefined;
					if (newRole !== state._role) {
						state._role = newRole;
					}
				}
			}
		});
		observer.observe(_ref, {
			attributes: true,
			attributeFilter: ['role']
		});
		state._attributeObserver = observer;
	}, [_ref, state._hasMounted]);

	onUnMount(() => {
		state._teardownPopover();
		state._setSiblingsInert(false);

		state._attributeObserver?.disconnect();
		state._attributeObserver = undefined;

		state._variantObserver?.disconnect();
		state._variantObserver = undefined;
	});

	onUpdate(() => {
		if (props.expanded !== undefined) {
			state.isSubNavigationExpanded = !!getBoolean(
				props.expanded,
				'expanded'
			);
		}
	}, [props.expanded]);

	// After init, find the closest DBControlPanelNavigation and observe
	// its data-variant attribute to derive popover/drilldown state
	// without relying on CSS flags (avoids framework race conditions).
	onUpdate(() => {
		if (_ref && _menuRef && state._hasMounted) {
			requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					state._update();
				});
			});

			// Observe data-variant changes on the closest navigation
			// so we react when the variant is set/changed at runtime.
			if (!state._variantObserver) {
				const navElement = (_ref as HTMLElement).closest(
					'.db-control-panel-navigation'
				);
				if (navElement) {
					const observer = new MutationObserver(() => {
						state._update();
					});
					observer.observe(navElement, {
						attributes: true,
						attributeFilter: ['data-variant']
					});
					state._variantObserver = observer;
				}
			}
		}
	}, [_ref, _menuRef, state._hasMounted]);

	onUpdate(() => {
		state._update();
	}, [state.isSubNavigationExpanded]);

	return (
		<li
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			role={state._role}
			onMouseOver={() => state.navigationItemSafeTriangle?.enableFollow()}
			onMouseLeave={() =>
				state.navigationItemSafeTriangle?.disableFollow()
			}
			onMouseMove={(event: any) =>
				state.navigationItemSafeTriangle?.followByMouseEvent(event)
			}
			onKeyDown={(event) => state.handleEscape(event)}
			class={cls(
				'db-control-panel-navigation-item-group',
				props.className
			)}
			data-active={getBooleanAsString(props.active, 'active')}
			aria-disabled={getBooleanAsString(props.disabled, 'disabled')}>
			<button
				ref={_buttonRef}
				type="button"
				aria-haspopup={getBooleanAsString(
					state._variant === 'popover' ? true : undefined
				)}
				aria-controls={props.menuId ?? state._itemGroupMenuId}
				aria-expanded={getBooleanAsString(
					state.isSubNavigationExpanded
				)}
				class="db-control-panel-navigation-item-group-expand-button"
				data-icon={props.icon}
				data-show-icon={getBooleanAsString(props.showIcon, 'showIcon')}
				disabled={getBoolean(props.disabled, 'disabled')}
				onClick={(event: ClickEvent<HTMLButtonElement>) =>
					state.handleClick(event)
				}>
				{props.text}

				<div class="db-control-panel-navigation-item-group-expand-button-end-slot-container">
					<Slot name="endSlot"></Slot>
				</div>
			</button>

			<menu
				ref={_menuRef}
				class="db-control-panel-navigation-item-group-menu"
				data-initialized={getBooleanAsString(state._hasMounted)}
				data-force-close={getBooleanAsString(state.autoClose)}
				id={props.menuId ?? state._itemGroupMenuId}
				onScroll={() => state.onScroll()}
				onClick={(event) => state.handleNavigationItemClick(event)}>
				<li class="db-control-panel-navigation-item-group-back-button">
					<DBButton
						id={props.backButtonId}
						icon="arrow_left"
						variant="ghost"
						noText
						onClick={(event: ClickEvent<HTMLButtonElement>) =>
							state.handleBackClick(event)
						}>
						{props.backButtonText ?? DEFAULT_BACK}
						<DBTooltip forceAbsolute placement="bottom-start">
							{props.backButtonText ?? DEFAULT_BACK}
						</DBTooltip>
					</DBButton>
					<span>{props.text}</span>
				</li>
				{props.children}
			</menu>
		</li>
	);
}
