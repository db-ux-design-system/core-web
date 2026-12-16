import { expect, test } from '@playwright/test';
import { getControlByRole, runInteractionTest } from '../default.ts';

const path = '03/select';

test.describe('DBSelect', () => {
	runInteractionTest({
		title: 'should change on select',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			// DBSelect's root is a wrapping <div>, the actual <select> is a
			// sibling of the <label> inside it. Depending on the framework the
			// data-testid lands on the wrapper (Vue) or on the select itself
			// (React/Angular/Stencil), so resolve the control across both.
			await getControlByRole(
				page,
				content.getByTestId('select-change'),
				'combobox'
			).selectOption({ label: 'Test1' });
			await expect(content.getByTestId('select-result')).toHaveText(
				'test1'
			);
		}
	});

	// The empty option of a `placeholder` or floating label select carries the
	// native `hidden` attribute. `required` hides it by default,
	// `showEmptyOption` overrides that.
	runInteractionTest({
		title: 'should hide the empty option of a required select',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			const select = getControlByRole(
				page,
				content.getByTestId('select-required'),
				'combobox'
			);
			const emptyOption = select.locator('option[value=""]');

			// Hidden, but still the selected option: the select has to keep
			// reporting `valueMissing` until a real option is picked.
			await expect(emptyOption).toHaveJSProperty('hidden', true);
			await expect(emptyOption).toHaveJSProperty('selected', true);
			await expect(select).toHaveValue('');
			await expect(select).toHaveJSProperty('selectedIndex', 0);
			expect(
				await select.evaluate(
					(element: HTMLSelectElement) =>
						element.validity.valueMissing
				)
			).toBe(true);
		}
	});

	runInteractionTest({
		title: 'should show the empty option of an optional select',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			const select = getControlByRole(
				page,
				content.getByTestId('select-change'),
				'combobox'
			);

			await expect(select.locator('option[value=""]')).toHaveJSProperty(
				'hidden',
				false
			);
		}
	});

	runInteractionTest({
		title: 'should hide the empty option with showEmptyOption=false',
		path,
		// Two optional selects: the first one relies on the default, the
		// second one sets `showEmptyOption={false}`.
		example: 'Examples showEmptyOption property',
		async run({ content }) {
			const selects = content.locator('select');

			await expect(
				selects.nth(0).locator('option[value=""]')
			).toHaveJSProperty('hidden', false);
			await expect(
				selects.nth(1).locator('option[value=""]')
			).toHaveJSProperty('hidden', true);
		}
	});

	runInteractionTest({
		title: 'should keep the selection while validating on input',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			const select = getControlByRole(
				page,
				content.getByTestId('select-required'),
				'combobox'
			);

			// Validating on `input` flips internal state as soon as the value
			// became valid. The re-render that follows re-applies the `value`
			// prop - which is still the previous one, because the browser
			// dispatches `change` after `input`. The selection must survive
			// that render.
			// https://github.com/db-ux-design-system/core-web/issues/7554
			const valueAfterInput = await select.evaluate(
				async (element: HTMLSelectElement) => {
					element.value = 'test2';
					element.dispatchEvent(
						new Event('input', { bubbles: true })
					);
					await Promise.resolve();
					return element.value;
				}
			);

			expect(valueAfterInput).toBe('test2');
		}
	});

	// `multiple` selects fall back to `size="1"` so supporting browsers render
	// a drop-down, an explicit `size` has to win over that default.
	runInteractionTest({
		title: 'should default size to 1 for multiple selects',
		path,
		// First select: `multiple` without `size`, second one: `size={3}`.
		example: 'Multiple',
		async run({ content }) {
			const selects = content.locator('select');

			await expect(selects.nth(0)).toHaveAttribute('size', '1');
			await expect(selects.nth(1)).toHaveAttribute('size', '3');
		}
	});

	runInteractionTest({
		title: 'should not set a size for single selects',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			await expect(
				getControlByRole(
					page,
					content.getByTestId('select-change'),
					'combobox'
				)
			).not.toHaveAttribute('size');
		}
	});
});

test.describe('DBSelect invalid message', () => {
	// https://github.com/db-ux-design-system/core-web/issues/8888
	runInteractionTest({
		title: 'should follow the native validationMessage when required changes at runtime',
		path,
		example: 'Interaction',
		async run({ content }) {
			// No id on the DBSelect: Angular also puts it on the db-select host, which breaks the label association
			const container = content.getByTestId('select-required-runtime');
			const select = container.locator('select');
			const message = container
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Natively valid: only the fallback is available
			await expect(message).toHaveText('TODO: Add an invalidMessage');

			await content.getByTestId('select-required-toggle').click();
			await expect(select).toHaveAttribute('required');

			const nativeMessage = await select.evaluate(
				(element: HTMLSelectElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toHaveText(nativeMessage);

			// Back to not required: natively valid again, so the fallback returns
			await content.getByTestId('select-required-toggle').click();
			await expect(select).not.toHaveAttribute('required');
			await expect(message).toHaveText('TODO: Add an invalidMessage');
		}
	});
});

test.describe('DBSelect invalid message on submit', () => {
	// Reproduction from https://github.com/db-ux-design-system/core-web/issues/8888
	runInteractionTest({
		title: 'should show the native validationMessage after required and disabled change together',
		path,
		example: 'Interaction',
		async run({ content }) {
			const form = content.getByTestId('select-enable-on-submit');
			const select = form.locator('select');
			const message = form
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Disabled: barred from constraint validation, only the fallback is available
			await expect(select).toBeDisabled();
			await expect(message).toHaveText('TODO: Add an invalidMessage');

			await content.getByTestId('select-enable-toggle').click();
			await expect(select).toBeEnabled();
			await expect(select).toHaveAttribute('required');

			// Submit without touching the select
			await content.getByTestId('select-enable-submit').click();

			const nativeMessage = await select.evaluate(
				(element: HTMLSelectElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toBeVisible();
			await expect(message).toHaveText(nativeMessage);
		}
	});
});
