import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBAccordionItemHeader from '../../accordion-item-header/accordion-item-header.lite';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Interaction Chevron',
	storybookNames: ['Chevron'],
	storybookArgTypes: StorybookAccordionArgTypes
});

/**
 * Fixture for the cross-framework interaction e2e tests
 * (see showcases/e2e/accordion/accordion-interaction.spec.ts).
 *
 * The first accordion sets chevronPosition="start" for all items, the second
 * one uses the default ("end"). The RTL wrapper repeats both positions with
 * dir="rtl". The "Arrangement" item combines slots and icons in one header.
 * The nested accordion inside "Outer start" must keep its own default
 * position. "Icon hidden" sets an icon but hides it via `showIconLeading`.
 * The last two accordions use the `items` property, one with a `header`
 * object and one with the deprecated `headlinePlain`.
 */
export default function AccordionInteractionChevron() {
	return (
		<Fragment>
			<DBAccordion chevronPosition="start" data-testid="chevron-start">
				<DBAccordionItem
					header={<DBAccordionItemHeader text="Start item" />}>
					Content 1
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion data-testid="chevron-end">
				<DBAccordionItem
					header={<DBAccordionItemHeader text="End item" />}>
					Content 2
				</DBAccordionItem>
			</DBAccordion>
			<div dir="rtl">
				<DBAccordion chevronPosition="start">
					<DBAccordionItem
						header={<DBAccordionItemHeader text="RTL start" />}>
						Content 3
					</DBAccordionItem>
				</DBAccordion>
				<DBAccordion>
					<DBAccordionItem
						header={<DBAccordionItemHeader text="RTL end" />}>
						Content 4
					</DBAccordionItem>
				</DBAccordion>
			</div>
			<DBAccordion>
				<DBAccordionItem
					header={
						<DBAccordionItemHeader
							text="Arrangement"
							iconLeading="person"
							iconTrailing="information_circle"
							startSlot={
								<span data-testid="arrangement-start">S</span>
							}
							endSlot={
								<span data-testid="arrangement-end">E</span>
							}
						/>
					}>
					Content 5
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion>
				<DBAccordionItem
					header={
						<DBAccordionItemHeader
							text="Icon none"
							iconLeading="none"
						/>
					}>
					Content 7
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion>
				<DBAccordionItem
					header={
						<DBAccordionItemHeader
							text="Icon hidden"
							iconLeading="person"
							showIconLeading={false}
						/>
					}>
					Content 8
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion chevronPosition="start">
				<DBAccordionItem
					header={<DBAccordionItemHeader text="Outer start" />}>
					<DBAccordion>
						<DBAccordionItem
							header={
								<DBAccordionItemHeader text="Nested default end" />
							}>
							Content 6
						</DBAccordionItem>
					</DBAccordion>
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion
				chevronPosition="start"
				data-testid="chevron-items"
				items={[
					{
						header: {
							text: 'Items header',
							iconLeading: 'person'
						},
						text: 'Items content'
					}
				]}
			/>
			<DBAccordion
				data-testid="plain-items"
				items={[
					{
						headlinePlain: 'Items plain',
						text: 'Items plain content'
					}
				]}
			/>
		</Fragment>
	);
}
