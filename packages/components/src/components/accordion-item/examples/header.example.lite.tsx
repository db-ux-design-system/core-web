import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBBadge from '../../badge/badge.lite';
import DBAccordionItem from '../accordion-item.lite';
import { StorybookAccordionItemArgTypes } from './_accordion-item.arg.types';

useMetadata({
	storybookTitle: 'Header',
	storybookNames: ['Text', 'With icons', 'With end slot', 'Chevron start'],
	storybookArgTypes: StorybookAccordionItemArgTypes
});

export default function AccordionItemHeader() {
	return (
		<Fragment>
			<div>
				<DBAccordionItem header={<DBAccordionItemHeader text="Text" />}>
					Content
				</DBAccordionItem>
			</div>
			<div>
				<DBAccordionItem
					header={
						<DBAccordionItemHeader
							iconLeading="account"
							iconTrailing="information_circle">
							With icons
						</DBAccordionItemHeader>
					}>
					Content
				</DBAccordionItem>
			</div>
			<div>
				<DBAccordionItem
					header={
						<DBAccordionItemHeader endSlot={<DBBadge>New</DBBadge>}>
							With end slot
						</DBAccordionItemHeader>
					}>
					Content
				</DBAccordionItem>
			</div>
			<div>
				<DBAccordionItem
					header={
						<DBAccordionItemHeader chevronPosition="start">
							Chevron start
						</DBAccordionItemHeader>
					}>
					Content
				</DBAccordionItem>
			</div>
		</Fragment>
	);
}
