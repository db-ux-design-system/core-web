import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Interaction Init Open',
	storybookNames: ['Init Open'],
	storybookArgTypes: StorybookAccordionArgTypes
});

/**
 * Fixture for the cross-framework interaction e2e tests
 * (see showcases/e2e/accordion/accordion-interaction.spec.ts).
 *
 * Opens items 2 and 3 on load to verify initOpenIndex renders their content
 * visible without any interaction. The second accordion passes initOpenIndex
 * as a JSON string, like an HTML attribute does. The toggle-item2 readout shows the last
 * value reported to onToggle and how often it was called.
 */
export default function AccordionInteractionInitOpen() {
	const state = useStore({
		toggleItem2: 'none',
		toggleItem2Count: 0,
		// `any`: the Angular output emits `boolean | void`, a `boolean`
		// parameter fails the template type check on `(toggle)="...($event)"`.
		// Stencil passes the `toggle` CustomEvent, so read `detail` there
		// (same pattern as the DBPagination interaction example).
		handleToggleItem2(open: any) {
			state.toggleItem2 = String(open?.detail ?? open);
			state.toggleItem2Count = state.toggleItem2Count + 1;
		}
	});

	return (
		<Fragment>
			<DBAccordion initOpenIndex={[1, 2]}>
				<DBAccordionItem headlinePlain="Test">
					Content 1
				</DBAccordionItem>
				<DBAccordionItem
					headlinePlain="Test 2"
					onToggle={(open: boolean) => state.handleToggleItem2(open)}>
					<span data-testid="item2">Test2</span>
				</DBAccordionItem>
				<DBAccordionItem headlinePlain="Test 3">
					<span data-testid="item3">Test3</span>
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion initOpenIndex="[1]">
				<DBAccordionItem headlinePlain="String 1">
					<span data-testid="string-item1">String content 1</span>
				</DBAccordionItem>
				<DBAccordionItem headlinePlain="String 2">
					<span data-testid="string-item2">String content 2</span>
				</DBAccordionItem>
			</DBAccordion>
			<span data-testid="toggle-item2" data-sb-ignore="true">
				{state.toggleItem2}
			</span>
			<span data-testid="toggle-item2-count" data-sb-ignore="true">
				{state.toggleItem2Count}
			</span>
		</Fragment>
	);
}
