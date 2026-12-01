import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Interaction Chevron',
	storybookNames: ['Chevron'],
	storybookArgTypes: StorybookAccordionArgTypes
});

/**
 * Fixture for the cross-framework interaction e2e tests
 * (see showcases/e2e/accordion/accordion-interaction.spec.ts).
 *
 * The first accordion sets chevronPosition="start" for all items, the second
 * one uses the default ("end"). The third accordion uses the `items`
 * property with a `header` object.
 */
export default function AccordionInteractionChevron() {
	return (
		<Fragment>
			<DBAccordion chevronPosition="start" data-testid="chevron-start">
				<DBAccordionItem
					header={<DBAccordionItemHeader text="Start item" />}>
					Content 1
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion data-testid="chevron-end">
				<DBAccordionItem
					header={<DBAccordionItemHeader text="End item" />}>
					Content 2
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion
				chevronPosition="start"
				data-testid="chevron-items"
				items={[
					{
						header: {
							text: 'Items header',
							iconLeading: 'account'
						},
						text: 'Items content'
					}
				]}
			/>
		</Fragment>
	);
}
