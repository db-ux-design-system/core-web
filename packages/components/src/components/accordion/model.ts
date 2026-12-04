import {
	AltStateMaterialProps,
	CollapsibleBehaviorProps,
	GlobalProps,
	InitializedState,
	MaterialProps,
	MaterialState
} from '../../shared/model';
import type { DBAccordionItemDefaultProps } from '../accordion-item/model';

export const AccordionVariantList = ['divider', 'card'] as const;
export type AccordionVariantType = (typeof AccordionVariantList)[number];

export type DBAccordionDefaultProps = {
	/**
	 * The index of items which should be open when loading the accordion
	 */
	initOpenIndex?: number[];

	/**
	 * Alternative to pass in a simple representation of accordion items
	 */
	items?: DBAccordionItemDefaultProps[] | string;

	/**
	 * Set details name for exclusive accordions, see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details#name
	 */
	name?: string;

	/**
	 * Informs about the changes in the internal state, which item is open
	 */
	onChange?: (openAccordionItemIds: string[]) => void;

	/**
	 * Defines the display of the accordion and the items:
	 * "divider": with a dividing line between the items
	 * "card": w/o dividing line, but items are shown in the card variant
	 */
	variant?: AccordionVariantType;
};

export type DBAccordionProps = DBAccordionDefaultProps &
	GlobalProps &
	MaterialProps &
	AltStateMaterialProps &
	CollapsibleBehaviorProps;

export type DBAccordionDefaultState = {
	_initOpenIndexDone: boolean;
	_name?: string;
	/**
	 * Returns only the details elements of the accordion items of this
	 * accordion. Nested details (e.g. the dropdown of a DBCustomSelect or a
	 * nested accordion) are excluded, so they never join the exclusive group
	 * and are not counted by `initOpenIndex`. Relies on the `db-accordion-item`
	 * class of the item's `li`, keep it when changing the item markup.
	 */
	getItemDetails: () => HTMLDetailsElement[];
	/**
	 * Sets the material of the variant on the items (adaptive coloring):
	 * `card` on the item (`li`), `divider` on its `summary`. An item with an
	 * own `material` keeps it.
	 */
	_syncItemMaterials: () => void;
};

export type DBAccordionState = DBAccordionDefaultState &
	InitializedState &
	MaterialState;
