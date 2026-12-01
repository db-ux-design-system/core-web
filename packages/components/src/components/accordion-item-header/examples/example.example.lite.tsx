import { Fragment, useMetadata } from '@builder.io/mitosis';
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
				<DBAccordionItemHeader>
					(Default) With children
				</DBAccordionItemHeader>
			</div>
			<div>
				<DBAccordionItemHeader text="With text prop" />
			</div>
		</Fragment>
	);
}
