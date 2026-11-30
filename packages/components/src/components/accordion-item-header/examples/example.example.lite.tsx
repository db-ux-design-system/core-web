import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBAccordionItemHeader from '../accordion-item-header.lite';
import { StorybookAccordionItemHeaderArgTypes } from './_accordion-item-header.arg.types';

useMetadata({
	storybookTitle: 'Example',
	storybookNames: ['(Default) With children', 'With text prop'],
	storybookArgTypes: StorybookAccordionItemHeaderArgTypes
});

export default function AccordionItemHeaderExample() {
	return (
		<Fragment>
			<div>
				<DBAccordionItem
					headline={
						<DBAccordionItemHeader>
							(Default) With children
						</DBAccordionItemHeader>
					}>
					Content
				</DBAccordionItem>
			</div>
			<div>
				<DBAccordionItem
					headline={<DBAccordionItemHeader text="With text prop" />}>
					Content
				</DBAccordionItem>
			</div>
		</Fragment>
	);
}
