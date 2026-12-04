import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBCustomSelect from '../custom-select.lite';
import { StorybookCustomSelectArgTypes } from './_custom-select.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookCustomSelectArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function CustomSelectAdaptiveEmphasis() {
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
				<div style={{ width: '200px' }}>
					<DBCustomSelect
						options={[
							{ value: 'Option 1', id: 'emphasis-auto-1' },
							{ value: 'Option 2', id: 'emphasis-auto-2' }
						]}
						placeholder="Placeholder"
						label="(Default) Auto"
						listLabel="Emphasis (Default) Auto"></DBCustomSelect>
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
				<div style={{ width: '200px' }}>
					<DBCustomSelect
						emphasis="low"
						options={[
							{ value: 'Option 1', id: 'emphasis-low-1' },
							{ value: 'Option 2', id: 'emphasis-low-2' }
						]}
						placeholder="Placeholder"
						label="Low"
						listLabel="Emphasis Low"></DBCustomSelect>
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
				<div style={{ width: '200px' }}>
					<DBCustomSelect
						emphasis="high"
						options={[
							{ value: 'Option 1', id: 'emphasis-high-1' },
							{ value: 'Option 2', id: 'emphasis-high-2' }
						]}
						placeholder="Placeholder"
						label="High"
						listLabel="Emphasis High"></DBCustomSelect>
				</div>
			</div>
		</Fragment>
	);
}
