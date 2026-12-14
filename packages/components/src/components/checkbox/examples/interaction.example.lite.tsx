import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBCheckbox from '../checkbox.lite';
import { StorybookCheckboxArgTypes } from './_checkbox.arg.types';

useMetadata({
	storybookTitle: 'Interaction',
	storybookNames: ['Interaction'],
	storybookArgTypes: StorybookCheckboxArgTypes
});

/**
 Fixture for the cross-framework interaction e2e tests
 (see showcases/e2e/checkbox/checkbox-interaction.spec.ts).
 A plain, uncontrolled checkbox so check/uncheck can be observed on the DOM.
 The last checkbox toggles `required` at runtime, so the invalid message has
 to follow the new native validationMessage (regression #8888).

 Wrapped in a Fragment because the Storybook plugin reads its top-level
 story nodes from the wrapper's children.
 */
export default function CheckboxInteraction() {
	const state = useStore({
		checkboxRequired: false,
		toggleRequired() {
			state.checkboxRequired = !state.checkboxRequired;
		}
	});

	return (
		<Fragment>
			<DBCheckbox data-testid="checkbox">Test</DBCheckbox>

			{/* Test-only fixture, excluded from story generation. */}
			<div data-sb-ignore="true" data-testid="checkbox-required-runtime">
				<DBButton
					data-testid="checkbox-required-toggle"
					onClick={() => state.toggleRequired()}>
					Toggle required
				</DBButton>
				<DBCheckbox
					validation="invalid"
					required={state.checkboxRequired}>
					Required at runtime
				</DBCheckbox>
			</div>
		</Fragment>
	);
}
