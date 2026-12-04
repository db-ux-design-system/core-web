import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBRadio from '../radio.lite';
import { StorybookRadioArgTypes } from './_radio.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookRadioArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function RadioAdaptiveEmphasis() {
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
				<DBRadio name="adaptive-emphasis-auto" value="auto">
					(Default) Auto
				</DBRadio>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: Low
				</DBInfotext>
				<DBRadio
					emphasis="low"
					name="adaptive-emphasis-low"
					value="low">
					Low
				</DBRadio>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: High
				</DBInfotext>
				<DBRadio
					emphasis="high"
					name="adaptive-emphasis-high"
					value="high">
					High
				</DBRadio>
			</div>
		</Fragment>
	);
}
