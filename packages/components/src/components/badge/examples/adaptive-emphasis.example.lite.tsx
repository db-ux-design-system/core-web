import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBBadge from '../badge.lite';
import { StorybookBadgeArgTypes } from './_badge.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Emphasis',
	storybookNames: ['(Default) Auto', 'Low', 'High'],
	storybookArgTypes: StorybookBadgeArgTypes
});

/*
 * The content emphasis: `auto` (default, inherits), `low` (low-emphasis text
 * color) and `high` (bold). This component keeps its own `emphasis` prop (weak / strong), so the content emphasis is set on a surrounding element. Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function BadgeAdaptiveEmphasis() {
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
				<div>
					<DBBadge>(Default) Auto</DBBadge>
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
				<div data-emphasis="low">
					<DBBadge>Low</DBBadge>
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
				<div data-emphasis="high">
					<DBBadge>High</DBBadge>
				</div>
			</div>
		</Fragment>
	);
}
