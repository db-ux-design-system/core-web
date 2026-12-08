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

export type DBAccordionItemHeaderDefaultProps = {};

/**
 * Renders inside the `<summary>` of a `DBAccordionItem`. Children and slots
 * must be phrasing content only: no headings and no interactive elements
 * (buttons, links, inputs, tooltip triggers), because `<summary>` is exposed
 * as a button and drops or breaks nested semantics.
 *
 * The chevron position is set for all items via `chevronPosition` on
 * `DBAccordion`.
 */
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
