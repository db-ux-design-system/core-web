import { Fragment, useMetadata } from '@builder.io/mitosis';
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
				<DBAccordionItemHeader startSlot={<DBIcon icon="account" />}>
					With start slot
				</DBAccordionItemHeader>
			</div>
			<div>
				<DBAccordionItemHeader endSlot={<DBBadge>New</DBBadge>}>
					With end slot
				</DBAccordionItemHeader>
			</div>
		</Fragment>
	);
}
