import { Fragment, useMetadata, useTarget } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBNavigationItem from '../../navigation-item/navigation-item.lite';
import DBNavigation from '../navigation.lite';
import { StorybookNavigationArgTypes } from './_navigation.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Alt State',
	storybookNames: ['Alt State Color', 'Inverted without indicator'],
	storybookArgTypes: StorybookNavigationArgTypes
});

/*
 * Hover and the current item use the alt state of the navigation item
 * (default: its own material and color). Only visible while adaptive coloring
 * is active (see `showcase-styles.css`).
 */
export default function NavigationAdaptiveAltState() {
	return (
		<Fragment>
			<div class="fit-content-container">
				<DBInfotext
					id="adaptive-alt-state-color"
					size="small"
					semantic="informational"
					icon="none">
					Alt State Color
				</DBInfotext>
				<DBNavigation
					{...useTarget({
						angular: {
							'data-x': 'workaround-angular'
						},
						default: {}
					})}
					aria-labelledby="adaptive-alt-state-color">
					<DBNavigationItem altStateColor="informational">
						<a href="#" aria-current="page">
							Navi-Item 1
						</a>
					</DBNavigationItem>
					<DBNavigationItem altStateColor="informational">
						<a href="#">Navi-Item 2</a>
					</DBNavigationItem>
					<DBNavigationItem altStateColor="informational">
						<a href="#">Navi-Item 3</a>
					</DBNavigationItem>
				</DBNavigation>
			</div>
			<div class="fit-content-container">
				<DBInfotext
					id="adaptive-alt-state-inverted"
					size="small"
					semantic="informational"
					icon="none">
					Inverted without indicator
				</DBInfotext>
				<DBNavigation
					{...useTarget({
						angular: {
							'data-x': 'workaround-angular'
						},
						default: {}
					})}
					aria-labelledby="adaptive-alt-state-inverted">
					<DBNavigationItem
						altStateMaterial="inverted"
						showIndicator={false}>
						<a href="#" aria-current="page">
							Navi-Item 1
						</a>
					</DBNavigationItem>
					<DBNavigationItem
						altStateMaterial="inverted"
						showIndicator={false}>
						<a href="#">Navi-Item 2</a>
					</DBNavigationItem>
					<DBNavigationItem
						altStateMaterial="inverted"
						showIndicator={false}>
						<a href="#">Navi-Item 3</a>
					</DBNavigationItem>
				</DBNavigation>
			</div>
		</Fragment>
	);
}
