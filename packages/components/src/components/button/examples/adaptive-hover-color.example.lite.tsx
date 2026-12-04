import { Fragment, useMetadata } from '@builder.io/mitosis';
import { fn } from '../../../shared/examples';
import DBButton from '../button.lite';
import { StorybookButtonArgTypes } from './_button.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Hover Color',
	storybookNames: [
		'(Default) Own Color',
		'Alt State Color',
		'Alt State Color on Ghost',
		'Alt State Vibrant Content',
		'Alt State Material'
	],
	storybookArgTypes: StorybookButtonArgTypes
});

/*
 * The button triggers its alt state with the hover. Without alt-state props
 * it hovers with its own colors; with an alt-state color the alt-state
 * material defaults to the own material, `altStateMaterial` switches it.
 * Only visible while adaptive coloring is active (see `showcase-styles.css`).
 */
export default function ButtonAdaptiveHoverColor() {
	return (
		<Fragment>
			<DBButton onClick={fn}>(Default) Own Color</DBButton>
			<DBButton onClick={fn} altStateColor="successful">
				Alt State Color
			</DBButton>
			<DBButton
				onClick={fn}
				variant="ghost"
				altStateColor="informational">
				Alt State Color on Ghost
			</DBButton>
			<DBButton
				onClick={fn}
				altStateColor="critical"
				altStateVibrantContent>
				Alt State Vibrant Content
			</DBButton>
			<DBButton
				onClick={fn}
				variant="ghost"
				altStateMaterial="vibrant"
				altStateColor="informational">
				Alt State Material
			</DBButton>
		</Fragment>
	);
}
