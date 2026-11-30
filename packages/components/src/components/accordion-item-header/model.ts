import {
	EndSlotProps,
	GlobalProps,
	GlobalState,
	StartSlotProps,
	TextProps
} from '../../shared/model';

/**
 * Renders inside the `<summary>` of a `DBAccordionItem`. Children and slots
 * must be phrasing content only: no headings and no interactive elements
 * (buttons, links, inputs, tooltip triggers), because `<summary>` is exposed
 * as a button and drops or breaks nested semantics.
 */
export type DBAccordionItemHeaderDefaultProps = {};

export type DBAccordionItemHeaderProps = DBAccordionItemHeaderDefaultProps &
	TextProps &
	GlobalProps &
	StartSlotProps &
	EndSlotProps;

export type DBAccordionItemHeaderDefaultState = {};

export type DBAccordionItemHeaderState = DBAccordionItemHeaderDefaultState &
	GlobalState;
