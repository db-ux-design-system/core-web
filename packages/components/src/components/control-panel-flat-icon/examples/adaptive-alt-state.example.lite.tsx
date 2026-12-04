import { Fragment, useMetadata, useTarget } from '@builder.io/mitosis';
import DBControlPanelNavigationItem from '../../control-panel-navigation-item/control-panel-navigation-item.lite';
import DBControlPanelNavigation from '../../control-panel-navigation/control-panel-navigation.lite';
import DBControlPanelFlatIcon from '../control-panel-flat-icon.lite';
import { StorybookControlPanelFlatIconArgTypes } from './_control-panel-flat-icon.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Alt State',
	storybookNames: ['Alt State Color', 'Inverted without indicator'],
	storybookArgTypes: StorybookControlPanelFlatIconArgTypes
});

/*
 * Hover and the active item use the alt state of the navigation item
 * (default: its own material and color). Only visible while adaptive coloring
 * is active (see `showcase-styles.css`).
 */
export default function ControlPanelFlatIconAdaptiveAltState() {
	return (
		<Fragment>
			<div style={{ width: '100%', display: 'block' }}>
				<DBControlPanelFlatIcon>
					<DBControlPanelNavigation
						{...useTarget({
							angular: {
								'data-x': 'workaround-angular'
							},
							default: {}
						})}
						aria-label="Alt State Color">
						<DBControlPanelNavigationItem
							icon="x_placeholder"
							altStateColor="informational"
							active>
							<a href="#">Alt State Color</a>
						</DBControlPanelNavigationItem>
						<DBControlPanelNavigationItem
							icon="x_placeholder"
							altStateColor="informational">
							<a href="#">Alt State Color</a>
						</DBControlPanelNavigationItem>
						<DBControlPanelNavigationItem
							icon="x_placeholder"
							altStateColor="informational">
							<a href="#">Alt State Color</a>
						</DBControlPanelNavigationItem>
					</DBControlPanelNavigation>
				</DBControlPanelFlatIcon>
			</div>
			<div style={{ width: '100%', display: 'block' }}>
				<DBControlPanelFlatIcon>
					<DBControlPanelNavigation
						{...useTarget({
							angular: {
								'data-x': 'workaround-angular'
							},
							default: {}
						})}
						aria-label="Inverted without indicator">
						<DBControlPanelNavigationItem
							icon="x_placeholder"
							altStateMaterial="inverted"
							showIndicator={false}
							active>
							<a href="#">Inverted without indicator</a>
						</DBControlPanelNavigationItem>
						<DBControlPanelNavigationItem
							icon="x_placeholder"
							altStateMaterial="inverted"
							showIndicator={false}>
							<a href="#">Inverted without indicator</a>
						</DBControlPanelNavigationItem>
						<DBControlPanelNavigationItem
							icon="x_placeholder"
							altStateMaterial="inverted"
							showIndicator={false}>
							<a href="#">Inverted without indicator</a>
						</DBControlPanelNavigationItem>
					</DBControlPanelNavigation>
				</DBControlPanelFlatIcon>
			</div>
		</Fragment>
	);
}
