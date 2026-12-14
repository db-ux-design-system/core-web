import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBInfotext from '../../infotext/infotext.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Variant',
	storybookNames: ['Divider', 'Card'],
	storybookArgTypes: StorybookAccordionArgTypes
});

export default function AccordionVariant() {
	return (
		<Fragment>
			<div>
				<DBInfotext size="small" semantic="informational" icon="none">
					(Default) Divider
				</DBInfotext>
				<DBAccordion variant="divider">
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
			<div>
				<DBInfotext size="small" semantic="informational" icon="none">
					Card
				</DBInfotext>
				<DBAccordion variant="card">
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
