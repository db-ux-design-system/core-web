import {
	CollapsibleBehaviorProps,
	GlobalProps,
	GlobalState,
	InitializedState,
	NavigationItemGroupVariant,
	NavigationItemGroupVariantType,
	OverflowScrollButtonProps,
	OverflowScrollButtonState
} from '../../shared/model';

export type DBControlPanelNavigationDefaultProps = {
	/**
	 * Show or hide the tree line connecting nested navigation items in tree variant.
	 * @default true
	 */
	showTreeLine?: boolean | string;
};

export type DBControlPanelNavigationProps =
	DBControlPanelNavigationDefaultProps &
		GlobalProps &
		OverflowScrollButtonProps &
		NavigationItemGroupVariant &
		CollapsibleBehaviorProps;

export type DBControlPanelNavigationDefaultState = {
	onScroll: () => void;
	_variant?: NavigationItemGroupVariantType;
	_isShellDesktopPositionTop: () => boolean;
	_handleVariantArias: (variant?: NavigationItemGroupVariantType) => void;
	_handleKeyDown: (event: any) => void;
	_handleTreeKeys: (event: any) => void;
	_handlePopoverKeys: (event: any) => void;
	_focusParentGroupButton: (activeElement: HTMLElement) => boolean;
	_closeSubMenuAndReturnToParent: (parentGroupMenu: Element) => void;
	_resizeObserverCallbackId?: string;
	_singleBehaviorObserver?: MutationObserver;
	_shellObserver?: MutationObserver;
	_scheduleScrollButtonEvaluation: () => void;
	_observeMenuContent: () => void;
	_disconnectMenuContentObserver: () => void;
	_attachSingleBehaviorObserver: () => void;
	_disconnectSingleBehaviorObserver: () => void;
	/**
	 * Derives the variant from the shell layout and `variant` and only
	 * updates state and DOM when it actually changed.
	 *
	 * The comparison uses the rendered `data-variant` instead of `_variant`:
	 * `_update` is also called from observer callbacks that are registered
	 * once, and in React those callbacks keep the state value from
	 * registration time. A stale value made the comparison skip the switch
	 * back after a resize across the desktop breakpoint (resolves #8933).
	 */
	_update: () => void;
};

export type DBControlPanelNavigationState =
	DBControlPanelNavigationDefaultState &
		GlobalState &
		OverflowScrollButtonState &
		InitializedState;
