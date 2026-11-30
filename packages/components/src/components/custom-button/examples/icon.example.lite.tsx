import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBInfotext from '../../infotext/infotext.lite';
import DBCustomButton from '../custom-button.lite';
import { StorybookCustomButtonArgTypes } from './_custom-button.arg.types';

useMetadata({
	storybookTitle: 'Icon',
	storybookNames: [
		'(Default) Medium Outlined: Button',
		'(Default) Medium Outlined: Link',
		'(Default) Medium Outlined: Checkbox',
		'(Default) Medium Outlined: Checkbox Checked',
		'(Default) Medium Outlined: Trailing Button',
		'(Default) Medium Brand: Button',
		'(Default) Medium Brand: Link',
		'(Default) Medium Brand: Checkbox',
		'(Default) Medium Brand: Trailing Button',
		'Small Outlined: Button',
		'Small Outlined: Link',
		'Small Outlined: Checkbox',
		'Small Outlined: Checkbox Checked',
		'Small Outlined: Trailing Button',
		'Small Brand: Button',
		'Small Brand: Link',
		'Small Brand: Checkbox',
		'Small Brand: Trailing Button'
	],
	storybookArgTypes: StorybookCustomButtonArgTypes
});

export default function CustomButtonIcon() {
	return (
		<Fragment>
			<DBInfotext
				data-sb-ignore="true"
				size="small"
				semantic="informational">
				(Default) Medium Outlined
			</DBInfotext>
			<DBCustomButton icon="x_placeholder" variant="outlined">
				<button type="button">Button</button>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" variant="outlined">
				<a href="#">Link</a>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" variant="outlined">
				<label for="checkbox30">
					<input type="checkbox" id="checkbox30" />
					Checkbox
				</label>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" variant="outlined">
				<label for="checkbox31">
					<input type="checkbox" checked id="checkbox31" />
					Checkbox
				</label>
			</DBCustomButton>
			<DBCustomButton iconTrailing="x_placeholder" variant="outlined">
				<button type="button">Button</button>
			</DBCustomButton>
			<i class="line-break" data-sb-ignore="true" />
			<DBInfotext
				data-sb-ignore="true"
				size="small"
				semantic="informational">
				(Default) Medium Brand
			</DBInfotext>
			<DBCustomButton icon="x_placeholder" variant="brand">
				<button type="button">Button</button>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" variant="brand">
				<a href="#">Link</a>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" variant="brand">
				<label for="checkbox32">
					<input type="checkbox" id="checkbox32" />
					Checkbox
				</label>
			</DBCustomButton>
			<DBCustomButton iconTrailing="x_placeholder" variant="brand">
				<button type="button">Button</button>
			</DBCustomButton>
			<i class="line-break" data-sb-ignore="true" />
			<DBInfotext
				data-sb-ignore="true"
				size="small"
				semantic="informational">
				Small Outlined
			</DBInfotext>
			<DBCustomButton
				icon="x_placeholder"
				size="small"
				variant="outlined">
				<button type="button">Button</button>
			</DBCustomButton>
			<DBCustomButton
				icon="x_placeholder"
				size="small"
				variant="outlined">
				<a href="#">Link</a>
			</DBCustomButton>
			<DBCustomButton
				icon="x_placeholder"
				size="small"
				variant="outlined">
				<label for="checkbox33">
					<input type="checkbox" id="checkbox33" />
					Checkbox
				</label>
			</DBCustomButton>
			<DBCustomButton
				icon="x_placeholder"
				size="small"
				variant="outlined">
				<label for="checkbox34">
					<input type="checkbox" checked id="checkbox34" />
					Checkbox
				</label>
			</DBCustomButton>
			<DBCustomButton
				iconTrailing="x_placeholder"
				size="small"
				variant="outlined">
				<button type="button">Button</button>
			</DBCustomButton>
			<i class="line-break" data-sb-ignore="true" />
			<DBInfotext
				data-sb-ignore="true"
				size="small"
				semantic="informational">
				Small Brand
			</DBInfotext>
			<DBCustomButton icon="x_placeholder" size="small" variant="brand">
				<button type="button">Button</button>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" size="small" variant="brand">
				<a href="#">Link</a>
			</DBCustomButton>
			<DBCustomButton icon="x_placeholder" size="small" variant="brand">
				<label for="checkbox35">
					<input type="checkbox" id="checkbox35" />
					Checkbox
				</label>
			</DBCustomButton>
			<DBCustomButton
				iconTrailing="x_placeholder"
				size="small"
				variant="brand">
				<button type="button">Button</button>
			</DBCustomButton>
		</Fragment>
	);
}
