import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBTabItem from '../../tab-item/tab-item.lite';
import DBTabList from '../../tab-list/tab-list.lite';
import DBTabPanel from '../../tab-panel/tab-panel.lite';
import DBTabs from '../tabs.lite';
import { StorybookTabsArgTypes } from './_tabs.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Alt State',
	storybookNames: [
		'(Default) Transparent',
		'Alt State Color',
		'Inverted without indicator'
	],
	storybookArgTypes: StorybookTabsArgTypes
});

/*
 * Hover and the selected tab use the alt state of `DBTabs`; the tab items are
 * `auto` and take it over. Only visible while adaptive coloring is active
 * (see `showcase-styles.css`).
 */
export default function TabsAdaptiveAltState() {
	return (
		<Fragment>
			<div class="fit-content-container">
				<DBInfotext icon="none" size="small" semantic="informational">
					(Default) Transparent:
				</DBInfotext>
				<DBTabs>
					<DBTabList>
						<DBTabItem>Test 1</DBTabItem>
						<DBTabItem>Test 2</DBTabItem>
						<DBTabItem>Test 3</DBTabItem>
					</DBTabList>
					<DBTabPanel>Tab Panel 1</DBTabPanel>
					<DBTabPanel>Tab Panel 2</DBTabPanel>
					<DBTabPanel>Tab Panel 3</DBTabPanel>
				</DBTabs>
			</div>
			<div class="fit-content-container">
				<DBInfotext icon="none" size="small" semantic="informational">
					Alt State Color:
				</DBInfotext>
				<DBTabs altStateColor="successful">
					<DBTabList>
						<DBTabItem>Test 1</DBTabItem>
						<DBTabItem>Test 2</DBTabItem>
						<DBTabItem>Test 3</DBTabItem>
					</DBTabList>
					<DBTabPanel>Tab Panel 1</DBTabPanel>
					<DBTabPanel>Tab Panel 2</DBTabPanel>
					<DBTabPanel>Tab Panel 3</DBTabPanel>
				</DBTabs>
			</div>
			<div class="fit-content-container">
				<DBInfotext icon="none" size="small" semantic="informational">
					Inverted without indicator:
				</DBInfotext>
				<DBTabs altStateMaterial="inverted">
					<DBTabList>
						<DBTabItem showIndicator={false}>Test 1</DBTabItem>
						<DBTabItem showIndicator={false}>Test 2</DBTabItem>
						<DBTabItem showIndicator={false}>Test 3</DBTabItem>
					</DBTabList>
					<DBTabPanel>Tab Panel 1</DBTabPanel>
					<DBTabPanel>Tab Panel 2</DBTabPanel>
					<DBTabPanel>Tab Panel 3</DBTabPanel>
				</DBTabs>
			</div>
		</Fragment>
	);
}
