import {
	onInit,
	onUpdate,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore,
	useTarget
} from '@builder.io/mitosis';
import { DEFAULT_COLLAPSE, DEFAULT_EXPAND } from '../../shared/constants';
import {
	cls,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString,
	uuid
} from '../../utils';
import DBTooltip from '../tooltip/tooltip.lite';
import {
	DBControlPanelDesktopProps,
	DBControlPanelDesktopState
} from './model';

useMetadata({});

useDefaultProps<DBControlPanelDesktopProps>({});

export default function DBControlPanelDesktop(
	props: DBControlPanelDesktopProps
) {
	const _ref = useRef<HTMLDivElement | any>(null);
	const _scrollContainerRef = useRef<HTMLDivElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBControlPanelDesktopState>({
		_id: undefined,
		_open: true,
		handleToggle: (event: any) => {
			/* Guard: In WC/Stencil, custom events wrap payload in event.detail as object.
			   Native click has event.detail as number. Prevents double-toggle. */
			if (typeof event.detail !== 'object') {
				event.stopPropagation();

				state._open = !state._open;
			}
		},
		getToggleButtonText: (): string => {
			if (props.expandButtonTooltip) {
				return props.expandButtonTooltip;
			}

			const fnOutput = useTarget({
				angular: () => undefined,
				stencil: () => undefined,
				default: () => {
					// Vue strips "on" prefix, so consumers use :expand-button-tooltip-fn
					const tooltipFn =
						props.onExpandButtonTooltipFn ??
						props.expandButtonTooltipFn;
					if (tooltipFn) {
						const open = state._open;
						return tooltipFn(open);
					}
				}
			});

			return (
				fnOutput() ?? (state._open ? DEFAULT_COLLAPSE : DEFAULT_EXPAND)
			);
		},
		resetIds: () => {
			state._id =
				props.id ??
				props.propOverrides?.id ??
				`db-control-panel-desktop-${uuid()}`;
		},
		syncExpanded: () => {
			if (props.expanded !== undefined) {
				state._open = getBoolean(props.expanded, 'expanded') ?? true;
			}
		}
	});

	// jscpd:ignore-end

	onInit(() => {
		state.resetIds();
		state.syncExpanded();
	});

	onUpdate(() => {
		state.resetIds();
	}, [props.id, props.propOverrides]);

	onUpdate(() => {
		state.syncExpanded();
	}, [props.expanded]);

	return (
		<header
			ref={_ref}
			class={cls('db-control-panel-desktop', props.className)}
			id={state._id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-width={props.width}
			data-orientation={props.orientation}
			data-open={getBooleanAsString(state._open)}>
			<Slot name="skipNavigation" />
			<div class="db-control-panel-desktop-brand-container">
				<Slot name="brand" />
			</div>
			<div
				ref={_scrollContainerRef}
				class="db-control-panel-desktop-scroll-container">
				{props.children}
				<Slot name="meta" />
			</div>
			<Slot name="actions1" />
			<Slot name="actions2" />
			<div className="db-control-panel-desktop-button">
				<button
					onClick={(event) => state.handleToggle(event)}
					class="db-button"
					data-variant="ghost"
					data-material="transparent"
					aria-controls={state._id}
					aria-expanded={getBooleanAsString(state._open)}
					data-no-text="true"
					type="button"
					data-icon="double_chevron_left">
					<DBTooltip variant="label" placement="right">
						{state.getToggleButtonText()}
					</DBTooltip>
				</button>
			</div>
		</header>
	);
}
