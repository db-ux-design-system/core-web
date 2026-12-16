import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBSelect from '../select.lite';
import { StorybookSelectArgTypes } from './_select.arg.types';

useMetadata({
	storybookTitle: 'Multiple',
	storybookNames: ['Multiple', 'Multiple with custom size'],
	storybookArgTypes: StorybookSelectArgTypes
});

export default function SelectMultiple() {
	return (
		<Fragment>
			<div style={{ width: '300px' }}>
				<DBSelect
					multiple
					options={[
						{ value: 'Option 1' },
						{ value: 'Option 2' },
						{ value: 'Option 3' },
						{ value: 'Option 4' }
					]}
					label="Label"
				/>
			</div>
			<div style={{ width: '300px' }}>
				<DBSelect
					multiple
					size={3}
					options={[
						{ value: 'Option 1' },
						{ value: 'Option 2' },
						{ value: 'Option 3' },
						{ value: 'Option 4' }
					]}
					label="Label"
				/>
			</div>
		</Fragment>
	);
}
