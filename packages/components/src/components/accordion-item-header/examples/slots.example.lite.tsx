import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBBadge from '../../badge/badge.lite';
import DBIcon from '../../icon/icon.lite';
import DBAccordionItemHeader from '../accordion-item-header.lite';
import { StorybookAccordionItemHeaderArgTypes } from './_accordion-item-header.arg.types';

useMetadata({
	storybookTitle: 'Slots',
	storybookNames: ['With start slot', 'With end slot'],
	storybookArgTypes: StorybookAccordionItemHeaderArgTypes
});

export default function AccordionItemHeaderSlots() {
	return (
		<Fragment>
			<div>
				<DBAccordionItem
					headline={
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
					headline={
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
