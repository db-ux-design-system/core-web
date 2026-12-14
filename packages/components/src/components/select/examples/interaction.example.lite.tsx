import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBSelect from '../select.lite';
import { StorybookSelectArgTypes } from './_select.arg.types';

useMetadata({
	storybookTitle: 'Interaction',
	storybookNames: ['Change', 'Required'],
	storybookArgTypes: StorybookSelectArgTypes
});

/**
 Fixtures for the cross-framework interaction e2e tests
 (see showcases/e2e/select/select-interaction.spec.ts).

 "Change" reflects the selected value into observable DOM so the change
 handler can be verified. "Required" is an empty, required select used to
 verify the selection survives validation on input (regression #7554).
 The last two selects change `required` (and `disabled`) at runtime, so the
 invalid message has to follow the new native validationMessage
 (regression #8888).
 */
export default function SelectInteraction() {
	const state = useStore({
		selectedValue: '',
		selectRequired: false,
		handleInput(event: any) {
			state.selectedValue = (event.target as HTMLSelectElement).value;
		},
		toggleRequired() {
			state.selectRequired = !state.selectRequired;
		},
		selectEnabled: false,
		toggleEnabled() {
			state.selectEnabled = !state.selectEnabled;
		}
	});

	return (
		<Fragment>
			<DBSelect
				data-testid="select-change"
				label="Label"
				placeholder="Placeholder"
				onInput={(event: any) => state.handleInput(event)}>
				<option value="test1">Test1</option>
				<option value="test2">Test2</option>
			</DBSelect>
			{/* Excluded from story generation: it has no nested DBSelect, and
			 * would otherwise misalign with the two declared storybookNames
			 * ('Change', 'Required') below. */}
			<span data-testid="select-result" data-sb-ignore="true">
				{state.selectedValue}
			</span>

			<DBSelect
				data-testid="select-required"
				label="Label"
				required
				value=""
				placeholder="Choose an option">
				<option value="test1">Test1</option>
				<option value="test2">Test2</option>
			</DBSelect>

			{/* Test-only fixture, excluded from story generation like the
			 * readout above. */}
			<div data-sb-ignore="true" data-testid="select-required-runtime">
				<DBButton
					data-testid="select-required-toggle"
					onClick={() => state.toggleRequired()}>
					Toggle required
				</DBButton>
				<DBSelect
					label="Label"
					validation="invalid"
					required={state.selectRequired}
					placeholder="Choose an option">
					<option value="test1">Test1</option>
					<option value="test2">Test2</option>
				</DBSelect>
			</div>

			{/* Test-only fixture: the reproduction from #8888. No validation
			 * prop, `required` and `disabled` change together, the message
			 * shows after a submit attempt. */}
			<form
				data-sb-ignore="true"
				data-testid="select-enable-on-submit"
				onSubmit={(event: any) => event.preventDefault()}>
				<DBButton
					type="button"
					data-testid="select-enable-toggle"
					onClick={() => state.toggleEnabled()}>
					Enable
				</DBButton>
				<DBSelect
					label="Depends on toggle"
					required={state.selectEnabled}
					disabled={!state.selectEnabled}
					value=""
					placeholder="Choose an option">
					<option value="test1">Test1</option>
					<option value="test2">Test2</option>
				</DBSelect>
				<DBButton type="submit" data-testid="select-enable-submit">
					Submit
				</DBButton>
			</form>
		</Fragment>
	);
}
