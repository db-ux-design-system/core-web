import { describe, expect, it } from 'vitest';
import { getComponents } from '../../scripts/post-build/components';
import { filterPassingProps } from './react';

const getReactPropsPassingFilter = (name: string): string[] =>
	getComponents().find((component) => component.name === name)?.config?.react
		?.propsPassingFilter ?? [];

describe('filterPassingProps', () => {
	it('passes through default* props unless excluded by propsPassingFilter', () => {
		const props = {
			defaultOpen: true,
			defaultValue: 'hello',
			defaultChecked: true
		};

		const included = filterPassingProps(props, []);
		expect(included).toHaveProperty('defaultOpen', true);
		expect(included).toHaveProperty('defaultValue', 'hello');
		expect(included).toHaveProperty('defaultChecked', true);

		const excluded = filterPassingProps(props, ['defaultOpen']);
		expect(excluded).not.toHaveProperty('defaultOpen');
		expect(excluded).toHaveProperty('defaultValue', 'hello');
		expect(excluded).toHaveProperty('defaultChecked', true);
	});
});

describe('DBPagination propsPassingFilter', () => {
	// Regression for #8238: `items` matches the `item*` prefix and must not
	// be spread onto the root <nav> as `items="[object Object],..."`.
	it('keeps the `items` data prop off the root element', () => {
		const props = {
			items: [{ label: 'Page one' }, { label: 'Page two' }],
			onPageChange: () => undefined,
			'data-testid': 'pagination'
		};

		const passed = filterPassingProps(
			props,
			getReactPropsPassingFilter('pagination')
		);

		expect(passed).not.toHaveProperty('items');
		expect(passed).not.toHaveProperty('onPageChange');
		expect(passed).toHaveProperty('data-testid', 'pagination');
	});
});
