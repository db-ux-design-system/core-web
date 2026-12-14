import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../accordion-item.lite';
import { StorybookAccordionItemArgTypes } from './_accordion-item.arg.types';

useMetadata({
	storybookTitle: 'Disabled',
	storybookNames: ['(Default) False', 'True'],
	storybookArgTypes: StorybookAccordionItemArgTypes
});

export default function AccordionItemDisabled() {
	return (
		<Fragment>
			<div>
				<DBAccordionItem
					header={<DBAccordionItemHeader text="(Default) False" />}
					disabled={false}>
					(Default) False
				</DBAccordionItem>
			</div>
			<div>
				<DBAccordionItem
					header={<DBAccordionItemHeader text="True" />}
					disabled={true}>
					True
				</DBAccordionItem>
			</div>
		</Fragment>
	);
}
