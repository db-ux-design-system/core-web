import { expect, test } from '@playwright/test';
import { getControlByRole, runInteractionTest } from '../default.ts';

const path = '03/checkbox';

test.describe('DBCheckbox', () => {
	runInteractionTest({
		title: 'should handle change',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			// DBCheckbox's root is a wrapping <div>, the actual <input> is
			// nested inside a <label>. Depending on the framework the
			// data-testid lands on the wrapper (Vue) or on the input itself
			// (React/Angular/Stencil), so resolve the control across both.
			const checkbox = getControlByRole(
				page,
				content.getByTestId('checkbox'),
				'checkbox'
			);
			await expect(checkbox).not.toBeChecked();
			await checkbox.check();
			await expect(checkbox).toBeChecked();
			await checkbox.uncheck();
			await expect(checkbox).not.toBeChecked();
		}
	});
});

test.describe('DBCheckbox invalid message', () => {
	// https://github.com/db-ux-design-system/core-web/issues/8888
	runInteractionTest({
		title: 'should follow the native validationMessage when required changes at runtime',
		path,
		example: 'Interaction',
		async run({ content }) {
			const container = content.getByTestId('checkbox-required-runtime');
			const checkbox = container.locator('input[type="checkbox"]');
			const message = container
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Natively valid: only the fallback is available
			await expect(message).toHaveText('TODO: Add an invalidMessage');

			await content.getByTestId('checkbox-required-toggle').click();
			await expect(checkbox).toHaveAttribute('required');

			const nativeMessage = await checkbox.evaluate(
				(element: HTMLInputElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toHaveText(nativeMessage);
		}
	});
});
