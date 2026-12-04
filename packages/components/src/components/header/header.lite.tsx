import {
	onMount,
	onUpdate,
	Show,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import {
	DEFAULT_BURGER_MENU,
	DEFAULT_CLOSE_BUTTON
} from '../../shared/constants';
import {
	addAttributeToChildren,
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean
} from '../../utils';
import { isEventTargetNavigationItem } from '../../utils/navigation';
import DBButton from '../button/button.lite';
import DBDrawerFooter from '../drawer-footer/drawer-footer.lite';
import DBDrawerHeader from '../drawer-header/drawer-header.lite';
import DBDrawer from '../drawer/drawer.lite';
import { DBHeaderProps, DBHeaderState } from './model';

useMetadata({});

useDefaultProps<DBHeaderProps>({
	closeButtonText: DEFAULT_CLOSE_BUTTON
});

/**
 * @deprecated Use DBControlPanelDesktop/Mobile instead
 */
export default function DBHeader(props: DBHeaderProps) {
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBHeaderState>({
		initialized: false,
		forcedToMobile: false,
		handleToggle: (event?: any) => {
			if (event && event.stopPropagation) {
				event.stopPropagation();
			}

			const open = !getBoolean(props.drawerOpen, 'drawerOpen');

			if (props.onToggle) {
				props.onToggle(open);
			}
		},
		handleClose: (event?: any) => {
			if (event && event.stopPropagation) {
				event.stopPropagation();
			}

			if (props.onToggle) {
				props.onToggle(false);
			}
		},
		handleNavigationItemClick: (event: unknown) => {
			if (isEventTargetNavigationItem(event)) {
				state.handleClose();
			}
		}
	});

	onMount(() => {
		state.initialized = true;
	});

	// Adds/updates this attribute on all children to enable all styling which would have
	// @media screen and (min-width: $db-screens-m) to show mobile navigation on a desktop device.
	// Headers which never got forced stay untouched, so we do not stamp "false" onto every child.
	onUpdate(() => {
		const forceMobile = Boolean(
			getBoolean(props.forceMobile, 'forceMobile')
		);
		if (
			state.initialized &&
			_ref &&
			(forceMobile || state.forcedToMobile)
		) {
			addAttributeToChildren(_ref, {
				key: 'data-force-mobile',
				value: String(forceMobile)
			});
			state.forcedToMobile = forceMobile;
		}
	}, [state.initialized, _ref, props.forceMobile]);

	// jscpd:ignore-end

	return (
		<header
			ref={_ref}
			class={cls('db-header', props.className)}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-width={props.width}
			data-on-forcing-mobile={
				getBoolean(props.forceMobile, 'forceMobile') &&
				!state.forcedToMobile
			}>
			<div class="db-header-meta-navigation" data-material="filled-2">
				<Slot name="metaNavigation" />
			</div>
			<div class="db-header-navigation-bar">
				<div class="db-header-brand-container">
					<Slot name="brand" />
				</div>
				<div class="db-header-navigation-container">
					<div class="db-header-navigation">{props.children}</div>
					<div class="db-header-primary-action">
						<Slot name="primaryAction" />
					</div>
				</div>
				<div class="db-header-action-container">
					<div class="db-header-burger-menu-container">
						<DBButton
							icon="menu"
							noText
							variant="ghost"
							onClick={() => state.handleToggle()}>
							{props.burgerMenuLabel ?? DEFAULT_BURGER_MENU}
						</DBButton>
					</div>
					<div class="db-header-secondary-action">
						<Slot name="secondaryAction" />
					</div>
				</div>
			</div>

			<DBDrawer
				header={
					<>
						<Show when={!getBoolean(props.showDrawerHeaderSlot)}>
							<DBDrawerHeader
								text={props.drawerHeaderText}
								closeButtonText={props.closeButtonText}
								closeButtonId={props.closeButtonId}
							/>
						</Show>
						<Show when={getBoolean(props.showDrawerHeaderSlot)}>
							<Slot name="header" />
						</Show>
					</>
				}
				className="db-header-drawer"
				open={getBoolean(props.drawerOpen)}
				onClose={(event) => state.handleClose(event)}
				footer={
					<DBDrawerFooter>
						<div class="db-header-secondary-action">
							<Slot name="secondaryAction" />
						</div>
					</DBDrawerFooter>
				}>
				<div class="db-header-drawer-navigation">
					<div
						class="db-header-navigation"
						onClick={(event) =>
							state.handleNavigationItemClick(event)
						}>
						{props.children}
					</div>
					<div
						class="db-header-meta-navigation"
						data-material="filled-2">
						<Slot name="metaNavigation" />
					</div>
				</div>
			</DBDrawer>
		</header>
	);
}
