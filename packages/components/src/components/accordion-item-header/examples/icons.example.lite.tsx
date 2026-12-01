import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../accordion-item-header.lite';
import { StorybookAccordionItemHeaderArgTypes } from './_accordion-item-header.arg.types';

useMetadata({
	storybookTitle: 'Icons',
	storybookNames: [
		'Icon leading',
		'Icon trailing',
		'Icon leading and trailing'
	],
	storybookArgTypes: StorybookAccordionItemHeaderArgTypes
});

export default function AccordionItemHeaderIcons() {
	return (
		<Fragment>
			<div>
				<DBAccordionItemHeader iconLeading="account">
					Icon leading
				</DBAccordionItemHeader>
			</div>
			<div>
				<DBAccordionItemHeader iconTrailing="information_circle">
					Icon trailing
				</DBAccordionItemHeader>
			</div>
			<div>
				<DBAccordionItemHeader
					iconLeading="account"
					iconTrailing="information_circle">
					Icon leading and trailing
				</DBAccordionItemHeader>
			</div>
		</Fragment>
	);
}
