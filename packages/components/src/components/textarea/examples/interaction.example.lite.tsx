import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBTextarea from '../textarea.lite';
import { StorybookTextareaArgTypes } from './_textarea.arg.types';

useMetadata({
	storybookTitle: 'Interaction',
	storybookNames: ['Interaction'],
	storybookArgTypes: StorybookTextareaArgTypes
});

/**
 Fixture for the cross-framework interaction e2e tests
 (see showcases/e2e/textarea/textarea-interaction.spec.ts).
 Reflects the onInput value into an observable DOM node so the input handler
 can be verified without reading a JS callback. The last textarea toggles
 `required` at runtime, so the invalid message has to follow the new native
 validationMessage (regression #8888).
 */
export default function TextareaInteraction() {
	const state = useStore({
		inputValue: '',
		textareaRequired: false,
		handleInput(event: any) {
			state.inputValue = (event.target as HTMLTextAreaElement).value;
		},
		toggleRequired() {
			state.textareaRequired = !state.textareaRequired;
		}
	});

	return (
		<Fragment>
			<DBTextarea
				data-testid="textarea"
				label="Label"
				onInput={(event: any) => state.handleInput(event)}
			/>
			{/* Excluded from story generation: it has no nested DBTextarea, so
			 * the Storybook plugin's component lookup for this story would
			 * fail on it. It still renders in the showcase/e2e output. */}
			<span data-testid="textarea-result" data-sb-ignore="true">
				{state.inputValue}
			</span>

			{/* Test-only fixture, excluded from story generation like the
			 * readout above. */}
			<div data-sb-ignore="true" data-testid="textarea-required-runtime">
				<DBButton
					data-testid="textarea-required-toggle"
					onClick={() => state.toggleRequired()}>
					Toggle required
				</DBButton>
				<DBTextarea
					label="Label"
					validation="invalid"
					required={state.textareaRequired}
				/>
			</div>
		</Fragment>
	);
}
