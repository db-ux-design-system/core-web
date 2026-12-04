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
import { DEFAULT_BACK } from '../../shared/constants';
import { ClickEvent } from '../../shared/model';
import {
	cls,
	delay,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	uuid
} from '../../utils';
import { NavigationItemSafeTriangle } from '../../utils/navigation';
import DBButton from '../button/button.lite';
import { DBNavigationItemProps, DBNavigationItemState } from './model';

useMetadata({});

useDefaultProps<DBNavigationItemProps>({});

/**
 * @deprecated Use DBControlPanelNavigationItem instead
 */
export default function DBNavigationItem(props: DBNavigationItemProps) {
	const _ref = useRef<HTMLLIElement | any>(null);

	// jscpd:ignore-start
	const state = useStore<DBNavigationItemState>({
		initialized: false,
		hasAreaPopup: false,
		hasSubNavigation: true,
		isSubNavigationExpanded: false,
		autoClose: false,
		navigationItemSafeTriangle: undefined,
		subNavigationId: undefined,
		subNavigationToggleId: undefined,
		handleNavigationItemClick: (event: any) => {
			if (event?.target?.nodeName === 'A') {
				state.autoClose = true;
				void delay(() => {
					state.autoClose = false;
				}, 1000);
			}
		},
		handleClick: (event: ClickEvent<HTMLButtonElement> | any) => {
			if (props.onClick) {
				event.stopPropagation();
				props.onClick(event);
			}

			if (state.hasAreaPopup) {
				state.isSubNavigationExpanded = true;
			}
		},
		handleBackClick: (event: ClickEvent<HTMLButtonElement> | any) => {
			event.stopPropagation();
			state.isSubNavigationExpanded = false;
		}
	});

	onMount(() => {
		state.initialized = true;

		const subNavId = `sub-nav-${props.id ?? uuid()}`;
		state.subNavigationId = subNavId;
		state.subNavigationToggleId = `${subNavId}-toggle`;
	});

	onUpdate(() => {
		if (props.subNavigationExpanded !== undefined) {
			state.isSubNavigationExpanded = !!getBoolean(
				props.subNavigationExpanded,
				'subNavigationExpanded'
			);
		}
	}, [props.subNavigationExpanded]);

	onUpdate(() => {
		if (state.initialized && _ref) {
			const subNavigationSlot = _ref.querySelector('menu');

			if (subNavigationSlot) {
				if (subNavigationSlot.children?.length > 0) {
					state.hasAreaPopup = true;

					if (!state.navigationItemSafeTriangle) {
						state.navigationItemSafeTriangle =
							new NavigationItemSafeTriangle(
								_ref,
								subNavigationSlot
							);
					}
				} else {
					state.hasSubNavigation = false;
				}
			}
		}
	}, [state.initialized, _ref]);
	// jscpd:ignore-end

	return (
		<li
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			onMouseOver={() => state.navigationItemSafeTriangle?.enableFollow()}
			onMouseLeave={() =>
				state.navigationItemSafeTriangle?.disableFollow()
			}
			onMouseMove={(event: MouseEvent) =>
				state.navigationItemSafeTriangle?.followByMouseEvent(event)
			}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-navigation-item', props.className)}
			data-material={getAutoValue(props.material ?? 'transparent')}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={
				getAutoValue(props.altStateMaterial) ??
				getAutoValue(props.material ?? 'transparent')
			}
			data-alt-state-adaptive-color={getAutoValue(
				props.altStateColor ?? props.color
			)}
			data-alt-state-vibrant-content={getAutoBooleanAsString(
				props.altStateVibrantContent,
				'altStateVibrantContent'
			)}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			data-show-indicator={getBooleanAsString(
				props.showIndicator,
				'showIndicator'
			)}
			data-width={props.width}
			data-icon={props.icon}
			data-show-icon={getBooleanAsString(props.showIcon, 'showIcon')}
			data-active={getBoolean(props.active, 'active')}
			data-wrap={getBooleanAsString(props.wrap, 'wrap')}
			aria-disabled={getBooleanAsString(props.disabled, 'disabled')}>
			<Show
				when={
					!getBoolean(props.hideSubNavigation, 'hideSubNavigation') &&
					state.hasSubNavigation
				}
				else={
					<Show when={props.text} else={props.children}>
						{props.text}
					</Show>
				}>
				<button
					id={state.subNavigationToggleId}
					aria-haspopup={state.hasAreaPopup ? 'true' : undefined}
					aria-expanded={state.isSubNavigationExpanded}
					aria-controls={state.subNavigationId}
					class="db-navigation-item-expand-button"
					disabled={getBoolean(props.disabled, 'disabled')}
					onClick={(event: ClickEvent<HTMLButtonElement>) =>
						state.handleClick(event)
					}>
					<Show when={props.text} else={props.children}>
						{props.text}
					</Show>
				</button>

				{/* TODO: Consider using popover here */}
				<menu
					id={state.subNavigationId}
					aria-labelledby={state.subNavigationToggleId}
					class="db-sub-navigation"
					data-force-close={state.autoClose}
					onClick={(event) => state.handleNavigationItemClick(event)}>
					<Show when={state.hasAreaPopup}>
						<div class="db-mobile-navigation-back">
							<DBButton
								id={props.backButtonId}
								icon="arrow_left"
								variant="ghost"
								onClick={(
									event: ClickEvent<HTMLButtonElement>
								) => state.handleBackClick(event)}>
								{props.backButtonText ?? DEFAULT_BACK}
							</DBButton>
						</div>
					</Show>
					<Slot name="subNavigation"></Slot>
				</menu>
			</Show>
		</li>
	);
}
