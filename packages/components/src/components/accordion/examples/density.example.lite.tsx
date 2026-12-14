import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBInfotext from '../../infotext/infotext.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Density',
	storybookNames: ['Functional', 'Regular', 'Expressive'],
	storybookArgTypes: StorybookAccordionArgTypes
});

export default function AccordionDensity() {
	return (
		<Fragment>
			<div data-density="functional">
				<DBInfotext size="small" semantic="informational" icon="none">
					Functional
				</DBInfotext>
				<DBAccordion>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 1" />}>
						Content 1
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 2" />}>
						Content 2
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 3" />}>
						Content 3
					</DBAccordionItem>
				</DBAccordion>
			</div>
			<div data-density="regular">
				<DBInfotext size="small" semantic="informational" icon="none">
					(Default) Regular
				</DBInfotext>
				<DBAccordion>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 1" />}>
						Content 1
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 2" />}>
						Content 2
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 3" />}>
						Content 3
					</DBAccordionItem>
				</DBAccordion>
			</div>

			<div data-density="expressive">
				<DBInfotext size="small" semantic="informational" icon="none">
					Expressive
				</DBInfotext>
				<DBAccordion>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 1" />}>
						Content 1
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 2" />}>
						Content 2
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 3" />}>
						Content 3
					</DBAccordionItem>
				</DBAccordion>
			</div>
		</Fragment>
	);
}
