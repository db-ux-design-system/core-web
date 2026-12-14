import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBSwitch from '../switch.lite';
import { StorybookSwitchArgTypes } from './_switch.arg.types';

useMetadata({
	storybookTitle: 'Interaction',
	storybookNames: ['Interaction'],
	storybookArgTypes: StorybookSwitchArgTypes
});

/**
 Fixture for the cross-framework interaction e2e tests
 (see showcases/e2e/switch/switch-interaction.spec.ts).
 A plain, uncontrolled switch so keyboard toggling can be observed.
 The last switch toggles `required` at runtime, so the invalid message has
 to follow the new native validationMessage (regression #8888).

 Wrapped in a Fragment because the Storybook plugin reads its top-level
 story nodes from the wrapper's children.
 */
export default function SwitchInteraction() {
	const state = useStore({
		switchRequired: false,
		toggleRequired() {
			state.switchRequired = !state.switchRequired;
		}
	});

	return (
		<Fragment>
			<DBSwitch data-testid="switch">Test Switch</DBSwitch>

			{/* Test-only fixture, excluded from story generation. */}
			<div data-sb-ignore="true" data-testid="switch-required-runtime">
				<DBButton
					data-testid="switch-required-toggle"
					onClick={() => state.toggleRequired()}>
					Toggle required
				</DBButton>
				<DBSwitch validation="invalid" required={state.switchRequired}>
					Required at runtime
				</DBSwitch>
			</div>
		</Fragment>
	);
}
