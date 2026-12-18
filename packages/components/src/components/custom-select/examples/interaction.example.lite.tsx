import { Fragment, useMetadata, useStore } from '@builder.io/mitosis';
import DBButton from '../../button/button.lite';
import DBTabItem from '../../tab-item/tab-item.lite';
import DBTabList from '../../tab-list/tab-list.lite';
import DBTabPanel from '../../tab-panel/tab-panel.lite';
import DBTabs from '../../tabs/tabs.lite';
import DBCustomSelect from '../custom-select.lite';
import { StorybookCustomSelectArgTypes } from './_custom-select.arg.types';

useMetadata({
	storybookTitle: 'Interaction',
	storybookNames: ['Interaction'],
	storybookArgTypes: StorybookCustomSelectArgTypes
});

/**
 * Fixtures for the cross-framework interaction e2e tests
 * (see showcases/e2e/custom-select/custom-select-interaction.spec.ts).
 * Each instance is a self-contained scenario ported from the removed
 * component test, addressable via its own `data-testid`.
 */
type CustomSelectInteractionState = {
	resetValues?: string[] | null;
	updateResetValues: (values?: string[] | null) => void;
	customSelectRequired: boolean;
	toggleRequired: () => void;
};

export default function CustomSelectInteraction() {
	// Live equivalent of the removed CT test's unmount+remount-with-new-props
	// pattern: buttons drive `values` through null / undefined / empty array /
	// a real selection, exercising the same reactive prop-sync code path a
	// consumer app would.
	const state = useStore<CustomSelectInteractionState>({
		resetValues: ['Option 1', 'Option 2'],
		updateResetValues(values?: string[] | null) {
			state.resetValues = values;
		},
		customSelectRequired: false,
		toggleRequired() {
			state.customSelectRequired = !state.customSelectRequired;
		}
	});

	return (
		<Fragment>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="single-select"
					options={[
						{ value: 'Option 1' },
						{ value: 'Option 2' },
						{ value: 'Option 3' },
						{ value: 'Option 4' },
						{ value: 'Option 5' }
					]}
					label="Single"
					placeholder="Placeholder"
				/>
			</div>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="multiple-select"
					options={[
						{ value: 'Option 1' },
						{ value: 'Option 2' },
						{ value: 'Option 3' },
						{ value: 'Option 4' },
						{ value: 'Option 5' }
					]}
					label="Multiple"
					multiple={true}
					placeholder="Placeholder"
				/>
			</div>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="search-select"
					options={[
						{ value: 'Option 1' },
						{ value: 'Option 2' },
						{ value: 'Option 3' },
						{ value: 'Option 4' },
						{ value: 'Option 5' }
					]}
					label="Search"
					multiple={true}
					showSearch={true}
					showSelectAll={true}
					placeholder="Placeholder"
				/>
			</div>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="select-all-select"
					options={[
						{ value: 'Option 1' },
						{ value: 'Option 2' },
						{ value: 'Option 3' },
						{ value: 'Option 4' },
						{ value: 'Option 5' }
					]}
					label="Select all"
					multiple={true}
					showSelectAll={true}
					placeholder="Placeholder"
				/>
			</div>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="option-groups-select"
					options={[
						{ label: 'Option group 1', isGroupTitle: true },
						{ value: 'G1:Option 1' },
						{ value: 'G1:Option 2' },
						{ label: 'Option group 2', isGroupTitle: true },
						{ value: 'G2:Option 1' },
						{ value: 'G2:Option 2' }
					]}
					label="Option Groups"
					placeholder="Placeholder"
				/>
			</div>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="tag-select"
					options={[
						{ value: 'Red', label: 'Red Color' },
						{ value: 'Blue', label: 'Blue Color' },
						{ value: 'Green', label: 'Green Color' }
					]}
					label="Colors"
					multiple={true}
					selectedType="tag"
					removeTagsTexts={[
						'Remove Red Color',
						'Remove Blue Color',
						'Remove Green Color'
					]}
					values={['Blue', 'Green']}
					placeholder="Select colors"
				/>
			</div>
			<div style={{ width: '200px' }}>
				<DBCustomSelect
					data-testid="disabled-tag-select"
					options={[
						{ value: 'Red', label: 'Red Color' },
						{ value: 'Blue', label: 'Blue Color' },
						{ value: 'Green', label: 'Green Color' }
					]}
					label="Disabled colors"
					multiple={true}
					disabled={true}
					selectedType="tag"
					removeTagsTexts={[
						'Remove Red Color',
						'Remove Blue Color',
						'Remove Green Color'
					]}
					values={['Blue', 'Green']}
					placeholder="Select colors"
				/>
			</div>

			{/* Test-only: FormData and form reset (#8465) */}
			<form
				aria-label="Form colors"
				style={{ width: '200px' }}
				data-testid="native-form"
				data-sb-ignore="true">
				<DBCustomSelect
					data-testid="native-form-select"
					name="colors"
					options={[
						{ value: 'red', label: 'Red' },
						{ value: 'green', label: 'Green' },
						{ value: 'blue', label: 'Blue' }
					]}
					label="Form colors"
					multiple={true}
					placeholder="Placeholder"
				/>
			</form>

			{/* Test-only: inside a DBTabPanel (tabindex="0"), pressing the
			 * options list scrollbar, its padding or a group title must not
			 * move the focus to the panel and close the dropdown (#8898). */}
			<div style={{ width: '240px' }} data-sb-ignore="true">
				<DBTabs data-testid="tab-panel-tabs">
					<DBTabList>
						<DBTabItem>Tab with custom select</DBTabItem>
					</DBTabList>
					<DBTabPanel>
						<DBCustomSelect
							data-testid="tab-panel-select"
							options={[
								{ label: 'Option group 1', isGroupTitle: true },
								{ value: 'Option 1' },
								{ value: 'Option 2' },
								{ value: 'Option 3' },
								{ value: 'Option 4' },
								{ value: 'Option 5' },
								{ label: 'Option group 2', isGroupTitle: true },
								{ value: 'Option 6' },
								{ value: 'Option 7' },
								{ value: 'Option 8' },
								{ value: 'Option 9' },
								{ value: 'Option 10' }
							]}
							label="Inside tab panel"
							showSearch={false}
							showSelectAll={false}
							multiple={true}
							placeholder="Placeholder"
						/>
					</DBTabPanel>
				</DBTabs>
			</div>

			{/* Test-only scenario for the interaction e2e spec: buttons drive
			 * the DBCustomSelect `values` prop through null / undefined / empty
			 * array / a real selection. Its `values` binds to component state
			 * (`state.resetValues`), which cannot be serialized into a static
			 * Storybook `args` object, so the whole scenario is excluded from
			 * story generation via data-sb-ignore. It still renders in the
			 * showcase/e2e output. */}
			<div style={{ width: '200px' }} data-sb-ignore="true">
				<DBButton
					data-testid="values-reset-set"
					onClick={() =>
						state.updateResetValues(['Option 1', 'Option 2'])
					}>
					Set values
				</DBButton>
				<DBButton
					data-testid="values-reset-null"
					onClick={() => state.updateResetValues(null)}>
					Reset to null
				</DBButton>
				<DBButton
					data-testid="values-reset-undefined"
					onClick={() => state.updateResetValues(undefined)}>
					Reset to undefined
				</DBButton>
				<DBButton
					data-testid="values-reset-empty"
					onClick={() => state.updateResetValues([])}>
					Reset to empty array
				</DBButton>
				<DBCustomSelect
					data-testid="values-reset-select"
					options={[{ value: 'Option 1' }, { value: 'Option 2' }]}
					label="Values reset"
					multiple={true}
					values={state.resetValues ?? undefined}
					placeholder="Placeholder"
				/>
			</div>

			{/* Test-only: `required` toggles at runtime, so the invalid message
			 * has to follow the native validationMessage (#8888). Bound to
			 * component state, so excluded from story generation. */}
			<div
				style={{ width: '200px' }}
				data-sb-ignore="true"
				data-testid="custom-select-required-runtime">
				<DBButton
					data-testid="custom-select-required-toggle"
					onClick={() => state.toggleRequired()}>
					Toggle required
				</DBButton>
				<DBCustomSelect
					options={[{ value: 'Option 1' }, { value: 'Option 2' }]}
					label="Required at runtime"
					validation="invalid"
					required={state.customSelectRequired}
					placeholder="Placeholder"
				/>
			</div>
		</Fragment>
	);
}
