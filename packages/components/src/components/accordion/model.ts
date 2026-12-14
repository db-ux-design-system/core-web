import {
	ChevronPositionProps,
	CollapsibleBehaviorProps,
	GlobalProps,
	InitializedState
} from '../../shared/model';
import type { DBAccordionItemHeaderProps } from '../accordion-item-header/model';
import type { DBAccordionItemDefaultProps } from '../accordion-item/model';

/**
 * A simple representation of an accordion item for the `items` property.
 * `header` takes the properties of `DBAccordionItemHeader`; the deprecated
 * `headlinePlain` is still supported.
 */
export type DBAccordionItemData = Omit<
	DBAccordionItemDefaultProps,
	'header'
> & {
	header?: Pick<
		DBAccordionItemHeaderProps,
		| 'text'
		| 'iconLeading'
		| 'iconTrailing'
		| 'showIconLeading'
		| 'showIconTrailing'
	>;
};

export const AccordionVariantList = ['divider', 'card'] as const;
export type AccordionVariantType = (typeof AccordionVariantList)[number];

export type DBAccordionDefaultProps = {
	/**
	 * The index of items which should be open when loading the accordion.
	 * Accepts an array or a JSON string (e.g. `"[0, 2]"`) for HTML attributes.
	 */
	initOpenIndex?: number[] | string;

	/**
	 * Alternative to pass in a simple representation of accordion items.
	 * Use `header` (properties of `DBAccordionItemHeader`) for the summary content.
	 */
	items?: DBAccordionItemData[] | string;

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
	CollapsibleBehaviorProps &
	ChevronPositionProps;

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
};

export type DBAccordionState = DBAccordionDefaultState & InitializedState;
