import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBHeadingH2 from '../heading-h2.lite';
import { StorybookHeadingArgTypes } from './_heading.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookComponentName: 'DBHeadingH2',
	storybookComponentNames: ['DBHeadingH2', 'DBHeadingH2', 'DBHeadingH2'],
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookHeadingArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function HeadingAdaptiveEmphasis() {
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
				<DBHeadingH2>(Default) Auto</DBHeadingH2>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: Low
				</DBInfotext>
				<DBHeadingH2 emphasis="low">Low</DBHeadingH2>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					size="small"
					semantic="informational"
					icon="none"
					data-sb-ignore="true">
					Emphasis: High
				</DBInfotext>
				<DBHeadingH2 emphasis="high">High</DBHeadingH2>
			</div>
		</Fragment>
	);
}
