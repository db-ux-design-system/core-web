import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBSelect from '../select.lite';
import { StorybookSelectArgTypes } from './_select.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookSelectArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function SelectAdaptiveEmphasis() {
	return (
		<Fragment>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: (Default) Auto
				</DBInfotext>
				<div style={{ width: '300px' }}>
					<DBSelect
						options={[{ value: 'Option 1' }, { value: 'Option 2' }]}
						label="(Default) Auto"
						placeholder="Placeholder"
					/>
				</div>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: Low
				</DBInfotext>
				<div style={{ width: '300px' }}>
					<DBSelect
						emphasis="low"
						options={[{ value: 'Option 1' }, { value: 'Option 2' }]}
						label="Low"
						placeholder="Placeholder"
					/>
				</div>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: High
				</DBInfotext>
				<div style={{ width: '300px' }}>
					<DBSelect
						emphasis="high"
						options={[{ value: 'Option 1' }, { value: 'Option 2' }]}
						label="High"
						placeholder="Placeholder"
					/>
				</div>
			</div>
		</Fragment>
	);
}
