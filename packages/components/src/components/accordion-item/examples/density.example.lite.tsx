import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../accordion-item.lite';
import { StorybookAccordionItemArgTypes } from './_accordion-item.arg.types';

useMetadata({
	storybookTitle: 'Density',
	storybookNames: ['Functional', '(Default) Regular', 'Expressive'],
	storybookArgTypes: StorybookAccordionItemArgTypes
});

export default function AccordionItemDensity() {
	return (
		<Fragment>
			<div>
				<DBAccordionItem
					data-density="functional"
					header={<DBAccordionItemHeader text="Functional" />}>
					Functional
				</DBAccordionItem>
			</div>

			<div>
				<DBAccordionItem
					data-density="regular"
					header={<DBAccordionItemHeader text="(Default) Regular" />}>
					(Default) Regular
				</DBAccordionItem>
			</div>

			<div>
				<DBAccordionItem
					data-density="expressive"
					header={<DBAccordionItemHeader text="Expressive" />}>
					Expressive
				</DBAccordionItem>
			</div>
		</Fragment>
	);
}
