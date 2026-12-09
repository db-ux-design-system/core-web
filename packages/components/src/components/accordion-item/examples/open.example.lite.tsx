import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../accordion-item.lite';
import { StorybookAccordionItemArgTypes } from './_accordion-item.arg.types';

useMetadata({
	storybookTitle: 'Open',
	storybookNames: ['(Default) False', 'True'],
	storybookArgTypes: StorybookAccordionItemArgTypes
});

export default function AccordionItemOpen() {
	return (
		<Fragment>
			<div>
				<DBAccordionItem
					header={<DBAccordionItemHeader text="(Default) False" />}
					defaultOpen={false}>
					(Default) False
				</DBAccordionItem>
			</div>

			<div>
				<DBAccordionItem
					header={<DBAccordionItemHeader text="True" />}
					defaultOpen={true}>
					True
				</DBAccordionItem>
			</div>
		</Fragment>
	);
}
