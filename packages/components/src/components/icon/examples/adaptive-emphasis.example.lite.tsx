import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBIcon from '../icon.lite';
import { StorybookIconComponentArgTypes } from './_icon.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookIconComponentArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function IconAdaptiveEmphasis() {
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
				<DBIcon icon="x_placeholder">(Default) Auto</DBIcon>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: Low
				</DBInfotext>
				<DBIcon emphasis="low" icon="x_placeholder">
					Low
				</DBIcon>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: High
				</DBInfotext>
				<DBIcon emphasis="high" icon="x_placeholder">
					High
				</DBIcon>
			</div>
		</Fragment>
	);
}
