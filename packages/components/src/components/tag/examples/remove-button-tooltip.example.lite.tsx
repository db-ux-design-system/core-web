import { useMetadata } from '@builder.io/mitosis';
import DBTag from '../tag.lite';
import { StorybookTagArgTypes } from './_tag.arg.types';

useMetadata({
	storybookTitle: 'Remove Button Tooltip',
	storybookNames: [
		'(Default) Tooltip',
		'Strong Tooltip',
		'Tooltip Placement'
	],
	storybookArgTypes: StorybookTagArgTypes
});

export default function TagRemoveButtonTooltip() {
	return (
		<div role="group" aria-label="Remove Button Tooltip">
			<DBTag behavior="removable" removeButton="Remove">
				(Default) Tooltip
			</DBTag>
			<DBTag
				behavior="removable"
				removeButton="Remove"
				propOverrides={{
					removeButton: { tooltip: { emphasis: 'strong' } }
				}}>
				Strong Tooltip
			</DBTag>
			<DBTag
				behavior="removable"
				removeButton="Remove"
				propOverrides={{
					removeButton: {
						tooltip: { emphasis: 'strong', placement: 'bottom' }
					}
				}}>
				Tooltip Placement
			</DBTag>
		</div>
	);
}
