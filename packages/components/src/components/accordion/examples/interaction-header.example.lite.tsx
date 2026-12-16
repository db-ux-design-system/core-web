import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Interaction Header',
	storybookNames: ['Header'],
	storybookArgTypes: StorybookAccordionArgTypes
});

/**
 * Fixture for the cross-framework interaction e2e tests
 * (see showcases/e2e/accordion/accordion-interaction.spec.ts).
 *
 * The first item uses the `header` slot with DBAccordionItemHeader, the second
 * one the deprecated `headlinePlain`. Both must open their item on click.
 */
export default function AccordionInteractionHeader() {
	return (
		<Fragment>
			<DBAccordion>
				<DBAccordionItem
					header={<DBAccordionItemHeader text="Header slot" />}>
					<span data-testid="header-content">Header content</span>
				</DBAccordionItem>
				<DBAccordionItem headlinePlain="Headline plain">
					<span data-testid="headline-content">Headline content</span>
				</DBAccordionItem>
			</DBAccordion>
		</Fragment>
	);
}
