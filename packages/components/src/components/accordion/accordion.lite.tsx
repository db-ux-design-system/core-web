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
import { MaterialType } from '../../shared/model';
import {
	cls,
	getAltStateMaterial,
	getAutoBooleanAsString,
	getAutoValue,
	parseItems,
	uuid
} from '../../utils';
import DBAccordionItem from '../accordion-item/accordion-item.lite';
import { DBAccordionItemDefaultProps } from '../accordion-item/model';
import { DBAccordionProps, DBAccordionState } from './model';

useMetadata({});

useDefaultProps<DBAccordionProps>({});

export default function DBAccordion(props: DBAccordionProps) {
	const _ref = useRef<HTMLUListElement | any>(null);
	// jscpd:ignore-start
	const state = useStore<DBAccordionState>({
		_name: '',
		_hasMounted: false,
		_initOpenIndexDone: false,
		/*
		 * The material of the item surface: the card (item) or the divider
		 * header (summary). The accordion itself and the item content stay on
		 * the surrounding material.
		 */
		_getMaterial: (): MaterialType | undefined => {
			if (props.material) {
				return props.material;
			}

			if (props.variant === 'card') {
				return 'filled-1';
			}

			return 'transparent';
		},
		_syncItemMaterials: () => {
			const material = getAutoValue(state._getMaterial());
			for (const details of state.getItemDetails()) {
				const item = details.parentElement;
				const summary = details.querySelector(':scope > summary');
				// An item with an own material (not set by us) keeps it.
				const ownMaterial =
					item?.dataset['material'] !== undefined &&
					item?.dataset['accordionMaterial'] !== 'true';
				const targets: [HTMLElement | null | undefined, boolean][] = [
					[item, props.variant === 'card'],
					[summary as HTMLElement | null, props.variant !== 'card']
				];
				for (const [element, active] of targets) {
					if (!element) {
						continue;
					}

					if (active && material && !ownMaterial) {
						element.dataset['material'] = material;
						element.dataset['accordionMaterial'] = 'true';
					} else if (
						element.dataset['accordionMaterial'] === 'true'
					) {
						delete element.dataset['material'];
						delete element.dataset['accordionMaterial'];
					}
				}
			}
		},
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
		if (_ref && state._hasMounted) {
			state._syncItemMaterials();
		}
	}, [_ref, state._hasMounted, props.variant, props.material, props.items]);

	onUpdate(() => {
		if (_ref && state._initOpenIndexDone) {
			if (props?.initOpenIndex && props.initOpenIndex!.length > 0) {
				const initOpenIndex =
					props.behavior === 'single' &&
					props.initOpenIndex!.length > 1
						? [props.initOpenIndex![0]] // use only one index for behavior=single
						: props.initOpenIndex;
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

	return (
		<ul
			ref={_ref}
			id={props.id ?? props.propOverrides?.id}
			class={cls('db-accordion', props.className)}
			data-material={getAutoValue(props.material)}
			data-adaptive-color={getAutoValue(props.color)}
			data-vibrant-content={getAutoBooleanAsString(
				props.vibrantContent,
				'vibrantContent'
			)}
			data-emphasis={getAutoValue(props.emphasis)}
			data-alt-state-material={getAltStateMaterial(
				props.altStateMaterial,
				state._getMaterial(),
				props.altStateColor,
				props.altStateVibrantContent
			)}
			data-alt-state-adaptive-color={getAutoValue(props.altStateColor)}
			data-alt-state-vibrant-content={getAutoBooleanAsString(
				props.altStateVibrantContent,
				'altStateVibrantContent'
			)}
			data-alt-state-emphasis={getAutoValue(props.altStateEmphasis)}
			data-variant={props.variant}>
			<Show when={props.items} else={props.children}>
				<For each={parseItems(props.items)}>
					{(item: DBAccordionItemDefaultProps, index: number) => (
						<DBAccordionItem
							key={`accordion-item-${index}`}
							headlinePlain={item.headlinePlain}
							disabled={item.disabled}
							text={item.text}
						/>
					)}
				</For>
			</Show>
		</ul>
	);
}
