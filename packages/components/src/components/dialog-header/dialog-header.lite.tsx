import {
	onMount,
	onUnMount,
	Show,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import {
	DEFAULT_CLOSE_BUTTON,
	DEFAULT_HEADING_ID_SUFFIX
} from '../../shared/constants';
import { cls, getAutoBooleanAsString, getAutoValue, uuid } from '../../utils';
import {
	removeDialogAriaLabelledBy,
	resolveClosestDialog,
	setDialogAriaLabelledBy
} from '../../utils/dialog';
import DBButton from '../button/button.lite';
import DBTooltip from '../tooltip/tooltip.lite';
import { DBDialogHeaderProps, DBDialogHeaderState } from './model';

useMetadata({});

useDefaultProps<DBDialogHeaderProps>({
	closeButtonText: DEFAULT_CLOSE_BUTTON
});

export default function DBDialogHeader(props: DBDialogHeaderProps) {
	// This is used as forwardRef
	const _ref = useRef<HTMLDivElement | any>(null);

	// jscpd:ignore-start
	const state = useStore<DBDialogHeaderState>({
		// Left undefined at init so the uuid() runs only on the client (in
		// onMount, via _resolveDialog), not during SSR. Generating it at render
		// time would produce different server/client ids, and after hydration
		// aria-labelledby would point at the stale server id -> no accessible name.
		_headingId: undefined,
		// Declared in the store so Mitosis emits it as state (otherwise a member
		// only assigned later, never initialized, is undeclared in the Vue output).
		_dialog: undefined,
		// Links the heading to the dialog via aria-labelledby.
		_resolveDialog() {
			const dialog = resolveClosestDialog(_ref);
			/*
			 * Derive the heading id from the component own id (the same source as
			 * the wrapper id prop) with a -heading suffix, falling back to a uuid
			 * when none is set. Resolve it on the client (in onMount, via
			 * _resolveDialog): the uuid fallback is non-deterministic, so generating
			 * it at render time would differ between server and client and break
			 * aria-labelledby after hydration. Use a local const: a state setter is
			 * async in the React output, so reading state._headingId right after
			 * assigning would see the old value.
			 */
			const baseId = props.id ?? props.propOverrides?.id;
			const headingId = (baseId || uuid()) + DEFAULT_HEADING_ID_SUFFIX;
			state._headingId = headingId;
			// Hold the element itself for cleanup, independent of the dialog "id".
			state._dialog = dialog;
			setDialogAriaLabelledBy(dialog, headingId);
		},
		removeAriaLabelledBy() {
			removeDialogAriaLabelledBy(state._dialog, state._headingId);
		}
	});

	onMount(() => {
		requestAnimationFrame(() => {
			state._resolveDialog();
		});
	});

	onUnMount(() => {
		state.removeAriaLabelledBy();
	});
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
			class={cls('db-dialog-header', props.className)}>
			<Slot name="startSlot" />
			<div id={state._headingId} class="db-dialog-header-content">
				<Show when={props.text} else={props.children}>
					<h2>{props.text}</h2>
				</Show>
			</div>
			<Slot name="endSlot" />
			<DBButton
				data-dialog-close-button="true"
				command="request-close"
				id={props.closeButtonId}
				icon="cross"
				variant="ghost"
				type="button"
				noText>
				{props.closeButtonText}
				<DBTooltip>{props.closeButtonText}</DBTooltip>
			</DBButton>
		</div>
	);
}
