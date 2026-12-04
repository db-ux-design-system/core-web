import {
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
import { DBControlPanelMobileProps, DBControlPanelMobileState } from './model';

useMetadata({});

useDefaultProps<DBControlPanelMobileProps>({
	closeButtonText: DEFAULT_CLOSE_BUTTON
});

export default function DBControlPanelMobile(props: DBControlPanelMobileProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBControlPanelMobileState>({
		open: false,
		handleToggle: (event: any) => {
			if (event.stopPropagation) {
				event.stopPropagation();
			}

			const reverseOpen = !state.open;
			state.open = reverseOpen;

			if (props.onToggle) {
				props.onToggle(reverseOpen);
			}
		},
		handleClose: (event: any) => {
			if (event.stopPropagation) {
				event.stopPropagation();
			}

			state.open = false;

			if (props.onToggle) {
				props.onToggle(false);
			}
		},
		handleNavigationItemClick: (event: any) => {
			if (isEventTargetNavigationItem(event)) {
				state.handleClose(event);
			}
		}
	});
	// jscpd:ignore-end

	return (
		<header
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-position={props.position}
			data-density="regular"
			class={cls('db-control-panel-mobile', props.className)}>
			<Slot name="skipNavigation" />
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
				class="db-control-panel-mobile-drawer"
				open={state.open}
				onClose={(event) => state.handleClose(event)}
				footer={
					<DBDrawerFooter>
						<Slot name="actions2" />
					</DBDrawerFooter>
				}>
				<div
					onClick={(event) => state.handleNavigationItemClick(event)}
					class="db-control-panel-mobile-drawer-scroll-container">
					{props.children}
					<Slot name="meta" />
				</div>
			</DBDrawer>
			<Slot name="brand" />
			<Slot name="actions1" />
			<DBButton
				class="db-control-panel-mobile-button"
				icon="menu"
				noText
				type="button"
				variant="ghost"
				onClick={(event) => state.handleToggle(event)}>
				{props.burgerMenuLabel ?? DEFAULT_BURGER_MENU}
			</DBButton>
		</header>
	);
}
