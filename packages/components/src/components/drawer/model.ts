import type {
	CancelEventProps,
	ClickEvent,
	CloseEventProps,
	CloseEventState,
	DialogDrawerDefaultState,
	GeneralKeyboardEvent,
	GlobalProps,
	GlobalState,
	InitializedState
} from '../../shared/model';

export const DrawerBackdropList = [
	'none',
	'strong',
	'weak',
	'invisible'
] as const;
export type DrawerBackdropType = (typeof DrawerBackdropList)[number];

export const DrawerDirectionList = [
	'to-left',
	'to-right',
	'up',
	'down'
] as const;
export type DrawerDirectionType = (typeof DrawerDirectionList)[number];

export const DrawerVariantList = ['modal', 'inside'] as const;
export type DrawerVariantType = (typeof DrawerVariantList)[number];

export const DrawerPositionList = ['fixed', 'absolute'] as const;
export type DrawerPositionType = (typeof DrawerPositionList)[number];

export const DrawerContainerSizeList = [
	'small',
	'medium',
	'large',
	'full'
] as const;
export type DrawerContainerSizeType = (typeof DrawerContainerSizeList)[number];

export const DrawerClosedByList = ['any', 'closerequest', 'none'] as const;
export type DrawerClosedByType = (typeof DrawerClosedByList)[number];

export type DBDrawerDefaultProps = {
	/**
	 * The backdrop attribute changes the opacity of the backdrop.
	 * The backdrop 'none' will use `dialog.show()` instead of `dialog.showModal()`
	 */
	backdrop?: DrawerBackdropType;

	/**
	 * The direction attribute changes the position & animation of the drawer.
	 * E.g. "to-left" slides from right screen border to the left.
	 */
	direction?: DrawerDirectionType;

	/**
	 * Slot for changing the header of the drawer.
	 */
	header?: any;

	/**
	 * Slot for changing the footer of the drawer.
	 */
	footer?: any;

	/**
	 * Shows a spacing between viewport frame and drawer-content to provide enough space for the backdrop
	 */
	showSpacing?: boolean | string;

	/**
	 * The open attribute opens or closes the drawer based on the state.
	 */
	open?: boolean | string;
	/**
	 * @deprecated Do not set `rounded` anymore. The drawer's corner radius is
	 * now driven by the `db-border-radius` design tokens from the DB Theme, so
	 * no per-instance opt-in is needed. The property still works for now but
	 * will be removed in a future major release.
	 *
	 * The rounded attribute changes the border radius of the corners on the "end" of the drawer.
	 * The "end" depends on which direction you use.
	 */
	rounded?: boolean | string;
	/**
	 * Set the variant modal|inside. Defaults to modal.
	 * `inside` renders with `show()` (not in the top layer). While open, the rest
	 * of the page is made `inert` (unless `backdrop="none"`).
	 */
	variant?: DrawerVariantType;
	/**
	 * The position attribute changes the css-position (fixed or absolute) of the drawer.
	 *
	 * - `fixed` (default): Renders with `showModal()`, creating a true modal with a focus trap.
	 * - `absolute`: Renders with `show()` inside its parent element. While open, the
	 *   other content of that parent is made `inert` (unless `backdrop="none"`).
	 */
	position?: DrawerPositionType;

	/**
	 * Change the size of the drawer container.
	 */
	containerSize?: DrawerContainerSizeType;

	/**
	 * React specific onClick to pass to forward ref. Composed with the
	 * backdrop-close ponyfill, so a consumer handler still fires.
	 */
	onClick?: (event: ClickEvent<HTMLDialogElement>) => void;
};

export type DBDrawerProps = DBDrawerDefaultProps &
	GlobalProps &
	CancelEventProps<HTMLDialogElement> &
	CloseEventProps<
		| ClickEvent<HTMLButtonElement | HTMLDialogElement>
		| GeneralKeyboardEvent<HTMLDialogElement>
	>;

export type DBDrawerDefaultState = DialogDrawerDefaultState & {
	/**
	 * `true` if the drawer opens non-modally but still covers content
	 * (`variant="inside"` or `position="absolute"`, without `backdrop="none"`),
	 * so the covered content is made inert while open.
	 */
	shouldInertOutside: () => boolean;
	applyOutsideInert: (previouslyFocused?: Element | null) => void;
};

export type DBDrawerState = DBDrawerDefaultState &
	GlobalState &
	CloseEventState<Event> &
	InitializedState;
