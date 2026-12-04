import {
	onMount,
	onUpdate,
	Show,
	Slot,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore,
	useTarget
} from '@builder.io/mitosis';
import { ClickEvent } from '../../shared/model';
import {
	cls,
	getAltStateMaterial,
	getAutoBooleanAsString,
	getAutoValue,
	getBoolean,
	getBooleanAsString
} from '../../utils';
import { DBAccordionItemProps, DBAccordionItemState } from './model';

useMetadata({
	angular: {
		nativeAttributes: ['open']
	}
});

useDefaultProps<DBAccordionItemProps>({});

export default function DBAccordionItem(props: DBAccordionItemProps) {
	const _ref = useRef<HTMLDetailsElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBAccordionItemState>({
		_open: false,
		_name: undefined,
		initialized: false,
		handleNameAttribute: () => {
			if (_ref) {
				const setAttribute = _ref.setAttribute;
				_ref.setAttribute = (attribute: string, value: string) => {
					setAttribute.call(_ref, attribute, value);
					if (attribute === 'name') {
						state._name = value;
					}
				};
			}
		},
		handleDetailsToggle: (event?: Event | any) => {
			if (event?.target && event.target !== _ref) {
				return;
			}
			if (_ref && state._open !== _ref.open) {
				const nextOpen = _ref.open;
				if (props.onToggle) {
					props.onToggle(nextOpen);
				}
				if (props.open === undefined) {
					state._open = nextOpen;
				}
			}
		},
		handleToggle: (event: ClickEvent<HTMLElement> | any) => {
			// We need this for react https://github.com/facebook/react/issues/15486#issuecomment-488028431
			event?.preventDefault();
			const newStateOpen = !state._open;
			if (props.onToggle) {
				props.onToggle(newStateOpen);
			}
			if (props.open === undefined) {
				state._open = newStateOpen;
			}
		}
	});

	onMount(() => {
		if (props.defaultOpen) {
			state._open = props.defaultOpen;
		}

		state.initialized = true;
	});

	onUpdate(() => {
		if (_ref && state.initialized) {
			useTarget({ react: () => state.handleNameAttribute() });
		}
	}, [_ref, state.initialized]);

	onUpdate(() => {
		if (props.name) {
			state._name = props.name;
		}
	}, [props.name]);

	onUpdate(() => {
		const nextOpen = getBoolean(props.open, 'open');
		if (nextOpen !== undefined) {
			state._open = nextOpen;
		}
	}, [props.open]);

	// jscpd:ignore-end

	return (
		<li
			id={props.id ?? props.propOverrides?.id}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={getAltStateMaterial(
				props.altStateMaterial,
				props.material,
				props.altStateColor,
				props.altStateVibrantContent
			)}
			data-alt-state-adaptive-color={getAutoValue(props.altStateColor)}
			data-alt-state-vibrant-content={getAutoBooleanAsString(
				props.altStateVibrantContent,
				'altStateVibrantContent'
			)}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			data-disabled={
				getBoolean(props.disabled, 'disabled') ? 'true' : undefined
			}
			class={cls('db-accordion-item', props.className)}>
			<details
				aria-disabled={getBooleanAsString(props.disabled, 'disabled')}
				ref={_ref}
				name={state._name}
				open={state._open}
				/* @ts-expect-error details has an event named onToggle */
				onToggle={(event) => state.handleDetailsToggle(event)}>
				<summary
					class="db-accordion-item-header"
					onClick={(event) => state.handleToggle(event)}>
					<Show when={props.headlinePlain}>
						{props.headlinePlain}
					</Show>
					<Show when={!props.headlinePlain}>
						<Slot name="headline" />
					</Show>
				</summary>
				<div>
					<Show when={props.text}>{props.text}</Show>
					{props.children}
				</div>
			</details>
		</li>
	);
}
