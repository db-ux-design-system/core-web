import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBInfotext from '../../infotext/infotext.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Chevron Position',
	storybookNames: ['(Default) End', 'Start'],
	storybookArgTypes: StorybookAccordionArgTypes
});

export default function AccordionChevronPosition() {
	return (
		<Fragment>
			<div>
				<DBInfotext size="small" semantic="informational" icon="none">
					(Default) End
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
				</DBAccordion>
			</div>
			<div>
				<DBInfotext size="small" semantic="informational" icon="none">
					Start
				</DBInfotext>
				<DBAccordion chevronPosition="start">
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 1" />}>
						Content 1
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 2" />}>
						Content 2
					</DBAccordionItem>
				</DBAccordion>
			</div>
		</Fragment>
	);
}
