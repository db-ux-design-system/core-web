import {
	ClickEvent,
	ClickEventProps,
	ClickEventState,
	DisabledProps,
	GlobalProps,
	GlobalState,
	IconProps,
	InitializedState,
	NavigationBackButtonProps,
	NavigationBehaviorState,
	NavigationItemGroupVariantType,
	ShowIconProps
} from '../../shared/model';
import { NavigationItemSafeTriangle } from '../../utils/navigation';
import { DBControlPanelNavigationItemDefaultProps } from '../control-panel-navigation-item/model';

export type DBControlPanelNavigationItemGroupDefaultProps = {
	/**
	 * This is for mobile navigation only, if it is set the sub-navigation is a static overlay
	 */
	expanded?: boolean | string;

	/**
	 * Change id for db-control-panel-navigation-item-group-menu
	 */
	menuId?: string;
};

export type DBControlPanelNavigationItemGroupProps =
	DBControlPanelNavigationItemGroupDefaultProps &
		NavigationBackButtonProps &
		ClickEventProps<HTMLButtonElement> &
		GlobalProps &
		IconProps &
		ShowIconProps &
		DBControlPanelNavigationItemDefaultProps &
		DisabledProps;

export type DBControlPanelNavigationItemGroupDefaultState = {
	handleBackClick: (event: ClickEvent<HTMLButtonElement>) => void;
	isSubNavigationExpanded: boolean;
	_itemGroupMenuId: string;
	_attributeObserver?: MutationObserver;
	_variantObserver?: MutationObserver;
	_role?: string;

	/**
	 * Internal state property to show/hide sub-navigation button
	 */
	_variant?: NavigationItemGroupVariantType;
	navigationItemSafeTriangle?: NavigationItemSafeTriangle;
	autoClose?: boolean;
	onScroll: () => void;
	handleEscape: (event: any) => void;
	forceClose: () => void;
	/**
	 * Attaches the popover hover/focus listeners and the intersection
	 * observer. The listeners (`__popoverListeners`) and the observer id
	 * (`__intersectionObserverCallbackId`) are stored on the DOM element
	 * and act as the guard, not state: this runs from observer callbacks
	 * that hold stale state in React (see `_update`, resolves #8933).
	 */
	_enablePopover: () => void;
	/**
	 * Removes what `_enablePopover` attached. Reads the listeners and the
	 * observer id from the DOM element instead of state, see `_enablePopover`.
	 */
	_teardownPopover: () => void;
	/**
	 * Derives the variant from the closest navigation `data-variant` and
	 * switches between popover and drilldown behavior.
	 *
	 * The applied variant is tracked on the DOM element (`__appliedVariant`)
	 * instead of `_variant`: `_update` is also called from the `data-variant`
	 * MutationObserver, which is registered once. In React that callback
	 * keeps the state from registration time, so a state comparison would
	 * never see the switch back after a resize across the desktop breakpoint.
	 */
	_update: () => void;
	_handleFocusIn: () => void;
	_handleFocusOut: (event: any) => void;
	_handleMouseEnter: () => void;
	_handleMouseLeave: () => void;
	_setSiblingsInert: (inert: boolean) => void;

	/**
	 * The overlay is position: absolute; inset: 0 and anchors to the
	 * nearest positioned scroll owner. Which element scrolls depends on
	 * the layout (desktop scroll container, mobile drawer scroll
	 * container, or the left sub-navigation) and, for a nested level,
	 * it is the parent drilldown overlay menu. Rather than guess the
	 * owner per layout, walk up from this group and reset the scrollTop
	 * of every ancestor that currently has one. That clears the offset
	 * on whichever ancestor actually scrolled so the inset:0 overlay
	 * aligns with the visible scrollport.
	 *
	 * The walk stops at the outermost element for the current layout:
	 * - desktop main panel: the desktop scroll container
	 * - mobile drawer: the mobile drawer scroll container
	 * - left sub-navigation: the shell-sub-navigation wrapper, which
	 *   sits directly above the scroll owner
	 *   (.db-control-panel-navigation)
	 *
	 * .db-control-panel-navigation is intentionally NOT a boundary: in
	 * the desktop/mobile layouts it is only a descendant of the real
	 * scroll container, so stopping there would miss the element that
	 * actually scrolled. The document body is the hard backstop and is
	 * never itself reset, so the walk can never touch page-level scroll.
	 */
	_resetScrollOwner: () => void;
};

export type DBControlPanelNavigationItemGroupState =
	DBControlPanelNavigationItemGroupDefaultState &
		ClickEventState<HTMLButtonElement> &
		GlobalState &
		NavigationBehaviorState &
		InitializedState;
