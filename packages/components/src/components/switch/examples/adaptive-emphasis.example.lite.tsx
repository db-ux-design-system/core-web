import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBSwitch from '../switch.lite';
import { StorybookSwitchArgTypes } from './_switch.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookSwitchArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function SwitchAdaptiveEmphasis() {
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
				<DBSwitch>(Default) Auto</DBSwitch>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: Low
				</DBInfotext>
				<DBSwitch emphasis="low">Low</DBSwitch>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: High
				</DBInfotext>
				<DBSwitch emphasis="high">High</DBSwitch>
			</div>
		</Fragment>
	);
}
