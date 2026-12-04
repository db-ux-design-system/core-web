import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBCard from '../card.lite';
import { StorybookCardArgTypes } from './_card.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Hover Color',
	storybookNames: [
		'(Default) Own Color',
		'Alt State Color',
		'Alt State Vibrant Content'
	],
	storybookArgTypes: StorybookCardArgTypes
});

/*
 * An interactive card hovers with the alt-state color (default: its own color)
 * on its own material. Only visible while adaptive coloring is active (see
 * `showcase-styles.css`).
 */
export default function CardAdaptiveHoverColor() {
	return (
		<Fragment>
			<button type="button">
				<DBCard behavior="interactive">
					<strong>(Default) Own Color</strong>
				</DBCard>
			</button>
			<button type="button">
				<DBCard behavior="interactive" altStateColor="informational">
					<strong>Alt State Color</strong>
				</DBCard>
			</button>
			<button type="button">
				<DBCard
					behavior="interactive"
					altStateColor="primary"
					altStateVibrantContent>
					<strong>Alt State Vibrant Content</strong>
				</DBCard>
			</button>
		</Fragment>
	);
}
