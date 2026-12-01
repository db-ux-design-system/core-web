import {
	EndSlotProps,
	GlobalProps,
	GlobalState,
	IconLeadingProps,
	IconTrailingProps,
	ShowIconLeadingProps,
	ShowIconTrailingProps,
	StartSlotProps,
	TextProps
} from '../../shared/model';

export const AccordionItemHeaderChevronPositionList = ['start', 'end'] as const;
export type AccordionItemHeaderChevronPositionType =
	(typeof AccordionItemHeaderChevronPositionList)[number];

/**
 * Renders inside the `<summary>` of a `DBAccordionItem`. Children and slots
 * must be phrasing content only: no headings and no interactive elements
 * (buttons, links, inputs, tooltip triggers), because `<summary>` is exposed
 * as a button and drops or breaks nested semantics.
 */
export type DBAccordionItemHeaderDefaultProps = {
	/**
	 * Position of the chevron that indicates the open state of the accordion
	 * item. Default: `end`.
	 */
	chevronPosition?: AccordionItemHeaderChevronPositionType;
};

export type DBAccordionItemHeaderProps = DBAccordionItemHeaderDefaultProps &
	TextProps &
	GlobalProps &
	IconLeadingProps &
	IconTrailingProps &
	ShowIconLeadingProps &
	ShowIconTrailingProps &
	StartSlotProps &
	EndSlotProps;

export type DBAccordionItemHeaderDefaultState = {};

export type DBAccordionItemHeaderState = DBAccordionItemHeaderDefaultState &
	GlobalState;
