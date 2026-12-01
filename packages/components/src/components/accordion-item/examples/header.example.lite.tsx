import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBBadge from '../../badge/badge.lite';
import DBIcon from '../../icon/icon.lite';
import DBAccordionItem from '../accordion-item.lite';
import { StorybookAccordionItemArgTypes } from './_accordion-item.arg.types';

useMetadata({
	storybookTitle: 'Header',
	storybookNames: ['Text', 'With start slot', 'With end slot'],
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
							startSlot={<DBIcon icon="account" />}>
							With start slot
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
		</Fragment>
	);
}
