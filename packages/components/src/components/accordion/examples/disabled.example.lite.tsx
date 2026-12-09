import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBInfotext from '../../infotext/infotext.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Disabled',
	storybookNames: ['Divider', 'Card'],
	storybookArgTypes: StorybookAccordionArgTypes
});

/**
 * A disabled item in a list, for both variants: it can't be opened by mouse,
 * keyboard or find in page, its header is skipped in the tab order, but
 * announced as unavailable.
 */
export default function AccordionDisabled() {
	return (
		<Fragment>
			<div>
				<DBInfotext size="small" semantic="informational" icon="none">
					Divider
				</DBInfotext>
				<DBAccordion variant="divider">
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 1" />}>
						Content 1
					</DBAccordionItem>
					<DBAccordionItem
						disabled={true}
						header={
							<DBAccordionItemHeader text="Item 2 (disabled)" />
						}>
						Content 2
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 3" />}>
						Content 3
					</DBAccordionItem>
				</DBAccordion>
			</div>
			<div>
				<DBInfotext size="small" semantic="informational" icon="none">
					Card
				</DBInfotext>
				<DBAccordion variant="card">
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 1" />}>
						Content 1
					</DBAccordionItem>
					<DBAccordionItem
						disabled={true}
						header={
							<DBAccordionItemHeader text="Item 2 (disabled)" />
						}>
						Content 2
					</DBAccordionItem>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="Item 3" />}>
						Content 3
					</DBAccordionItem>
				</DBAccordion>
			</div>
		</Fragment>
	);
}
