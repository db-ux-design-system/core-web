import {
	For,
	onMount,
	onUpdate,
	Show,
	useDefaultProps,
	useMetadata,
	useRef,
	useStore
} from '@builder.io/mitosis';
import { cls, parseItems, uuid } from '../../utils';
import DBAccordionItemHeader from '../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../accordion-item/accordion-item.lite';
import {
	DBAccordionItemData,
	DBAccordionProps,
	DBAccordionState
} from './model';

useMetadata({});

useDefaultProps<DBAccordionProps>({});

export default function DBAccordion(props: DBAccordionProps) {
	const _ref = useRef<HTMLUListElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBAccordionState>({
		_name: '',
		_hasMounted: false,
		_initOpenIndexDone: false,
		getItemDetails: () => {
			if (!_ref) {
				return [];
			}
			return Array.from<HTMLDetailsElement>(
				_ref.getElementsByTagName('details')
			).filter(
				(details: HTMLDetailsElement) =>
					details.parentElement?.classList.contains(
						'db-accordion-item'
					) && details.closest('.db-accordion') === _ref
			);
		}
	});

	onMount(() => {
		state._hasMounted = true;
		state._initOpenIndexDone = true;
	});
	// jscpd:ignore-end

	onUpdate(() => {
		// If we have a single behavior we first check for
		// props.name otherwise for state_id
		if (state._hasMounted && _ref) {
			if (props.behavior === 'single') {
				if (props.name) {
					if (state._name !== props.name) {
						state._name = props.name;
					}
				} else {
					state._name = `accordion-${uuid()}`;
				}
			} else {
				state._name = '';
			}
		}
	}, [state._hasMounted, props.name, props.behavior]);

	onUpdate(() => {
		if (_ref) {
			for (const details of state.getItemDetails()) {
				if (state._name === '') {
					details.removeAttribute('name');
				} else {
					details.name = state._name ?? '';
				}
			}
		}
	}, [_ref, state._name]);

	onUpdate(() => {
		if (_ref && state._initOpenIndexDone) {
			// A JSON string comes from HTML attributes (Web Components, plain Angular templates)
			const parsedInitOpenIndex = parseItems<number>(props.initOpenIndex);
			if (parsedInitOpenIndex.length > 0) {
				const initOpenIndex =
					props.behavior === 'single' &&
					parsedInitOpenIndex.length > 1
						? [parsedInitOpenIndex[0]] // use only one index for behavior=single
						: parsedInitOpenIndex;
				state
					.getItemDetails()
					.forEach((details: HTMLDetailsElement, index: number) => {
						if (initOpenIndex?.includes(index)) {
							details.open = true;
						}
					});
			}
			state._initOpenIndexDone = false;
		}
	}, [_ref, state._initOpenIndexDone, props.initOpenIndex]);

	// Items always render a DBAccordionItemHeader; the deprecated
	// `headlinePlain` of an item is mapped to the header text.
	return (
		<ul
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-accordion', props.className)}
			data-variant={props.variant}
			data-chevron-position={props.chevronPosition}>
			<Show when={props.items} else={props.children}>
				<For each={parseItems(props.items)}>
					{(item: DBAccordionItemData, index: number) => (
						<DBAccordionItem
							key={`accordion-item-${index}`}
							disabled={item.disabled}
							text={item.text}
							header={
								<DBAccordionItemHeader
									text={
										item.header?.text ?? item.headlinePlain
									}
									iconLeading={item.header?.iconLeading}
									iconTrailing={item.header?.iconTrailing}
									showIconLeading={
										item.header?.showIconLeading
									}
									showIconTrailing={
										item.header?.showIconTrailing
									}
								/>
							}
						/>
					)}
				</For>
			</Show>
		</ul>
	);
}
