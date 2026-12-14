import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBAccordionItem from '../../accordion-item/accordion-item.lite';
import DBButton from '../../button/button.lite';
import DBTextarea from '../../textarea/textarea.lite';
import DBAccordion from '../accordion.lite';
import { StorybookAccordionArgTypes } from './_accordion.arg.types';

useMetadata({
	storybookTitle: 'Interaction Action',
	storybookNames: ['Action'],
	storybookArgTypes: StorybookAccordionArgTypes
});

/**
 * Fixture for the cross-framework interaction e2e tests
 * (see showcases/e2e/accordion/accordion-interaction.spec.ts).
 *
 * Uses single behavior with nested interactive content and a disabled item to
 * verify the single-open behavior, nested interactions and the disabled state.
 * The second accordion holds a disabled item that is open on load, to verify
 * that it stays open and its content is inert.
 * The last value reported to onToggle is reflected into the toggle-item1 and
 * toggle-item2 readouts, to verify that natively closed siblings are reported.
 */
export default function AccordionInteractionAction() {
	const state = useStore({
		toggleItem1: 'none',
		toggleItem2: 'none',
		// `any`: the Angular output emits `boolean | void`, a `boolean`
		// parameter fails the template type check on `(toggle)="...($event)"`.
		// Stencil passes the `toggle` CustomEvent, so read `detail` there
		// (same pattern as the DBPagination interaction example).
		handleToggleItem1(open: any) {
			state.toggleItem1 = String(open?.detail ?? open);
		},
		handleToggleItem2(open: any) {
			state.toggleItem2 = String(open?.detail ?? open);
		}
	});

	return (
		<Fragment>
			<DBAccordion behavior="single">
				<DBAccordionItem
					data-testid="item1"
					headlinePlain="Test"
					onToggle={(open: boolean) => state.handleToggleItem1(open)}>
					<DBButton data-testid="button">Click me</DBButton>
				</DBAccordionItem>
				<DBAccordionItem
					data-testid="item2"
					headlinePlain="Test 2"
					onToggle={(open: boolean) => state.handleToggleItem2(open)}>
					<DBTextarea data-testid="textarea" label="Label" />
				</DBAccordionItem>
				<DBAccordionItem
					disabled={true}
					data-testid="item3"
					headlinePlain="Test 3">
					<DBButton data-testid="button2">Click me</DBButton>
				</DBAccordionItem>
			</DBAccordion>
			<DBAccordion>
				<DBAccordionItem
					disabled={true}
					defaultOpen={true}
					data-testid="item4"
					headlinePlain="Test 4">
					<DBButton data-testid="button4">Click me</DBButton>
				</DBAccordionItem>
			</DBAccordion>
			<span data-testid="toggle-item1" data-sb-ignore="true">
				{state.toggleItem1}
			</span>
			<span data-testid="toggle-item2" data-sb-ignore="true">
				{state.toggleItem2}
			</span>
		</Fragment>
	);
}
