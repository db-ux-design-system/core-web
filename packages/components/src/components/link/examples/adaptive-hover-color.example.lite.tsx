import { Fragment, useMetadata } from '@builder.io/mitosis';
import DBLink from '../link.lite';
import { StorybookLinkArgTypes } from './_link.arg.types';

useMetadata({
	storybookTitle: 'Adaptive Hover Color',
	storybookNames: ['(Default) Informational', 'Brand', 'Alt State Color'],
	storybookArgTypes: StorybookLinkArgTypes
});

/*
 * On hover a link switches to its alt-state text (default: tinted
 * `informational`, a brand link keeps `primary`). Only visible while adaptive
 * coloring is active (see `showcase-styles.css`).
 */
export default function LinkAdaptiveHoverColor() {
	return (
		<Fragment>
			<DBLink href="#" text="(Default) Informational" />
			<DBLink href="#" variant="brand" text="Brand" />
			<DBLink href="#" altStateColor="critical" text="Alt State Color" />
		</Fragment>
	);
}
