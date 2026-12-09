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
import { cls, getBoolean, getBooleanAsString } from '../../utils';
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
		_hasMounted: false,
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
			/* A disabled item must not open natively (e.g. find in page or initOpenIndex), closing stays allowed (e.g. behavior="single") */
			if (
				_ref &&
				getBoolean(props.disabled, 'disabled') &&
				_ref.open &&
				!state._open
			) {
				_ref.open = false;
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
			/* Enter and Space on the summary also dispatch a click, so this blocks mouse and keyboard */
			if (getBoolean(props.disabled, 'disabled')) {
				return;
			}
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

		state._hasMounted = true;
	});

	onUpdate(() => {
		if (_ref && state._hasMounted) {
			useTarget({ react: () => state.handleNameAttribute() });
		}
	}, [_ref, state._hasMounted]);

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

	onUpdate(() => {
		if (_ref) {
			// The content of a disabled item is inert: not focusable, not clickable and skipped by find in page
			const content = _ref.querySelector(':scope > div');
			if (content) {
				if (getBoolean(props.disabled, 'disabled')) {
					content.setAttribute('inert', '');
				} else {
					content.removeAttribute('inert');
				}
			}
		}
	}, [_ref, props.disabled]);

	// jscpd:ignore-end

	return (
		<li
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-accordion-item', props.className)}>
			<details
				aria-disabled={getBooleanAsString(props.disabled, 'disabled')}
				ref={_ref}
				name={state._name}
				open={state._open}
				/* @ts-expect-error details has an event named onToggle */
				onToggle={(event) => state.handleDetailsToggle(event)}>
				<summary
					aria-disabled={getBooleanAsString(
						props.disabled,
						'disabled'
					)}
					onClick={(event) => state.handleToggle(event)}>
					<Slot name="header" />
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
