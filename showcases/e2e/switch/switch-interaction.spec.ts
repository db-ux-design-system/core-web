import { expect, test } from '@playwright/test';
import { getControlByRole, runInteractionTest } from '../default.ts';

const path = '03/switch';

test.describe('DBSwitch', () => {
	runInteractionTest({
		title: 'should describe the switch before and after toggling it',
		path,
		example: 'Show Message',
		async run({ content }) {
			const input = content.getByRole('switch', { name: 'True' });
			await expect(input).toHaveAccessibleDescription('Message');

			await input.check();
			await expect(input).toHaveAccessibleDescription('Message');
		}
	});

	runInteractionTest({
		title: 'should omit aria-describedby when there is no message',
		path,
		example: 'Show Message',
		async run({ content }) {
			const input = content.getByRole('switch', {
				name: '(Default) False'
			});
			await expect(input).not.toHaveAttribute('aria-describedby');

			await input.check();
			await expect(input).not.toHaveAttribute('aria-describedby');
		}
	});

	runInteractionTest({
		title: 'should toggle on ENTER key press',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			// DBSwitch's root is a wrapping <div>, the actual <input> is
			// nested inside a <label>. Depending on the framework the
			// data-testid lands on the wrapper (Vue) or on the input itself
			// (React/Angular/Stencil), so resolve the control across both.
			const input = getControlByRole(
				page,
				content.getByTestId('switch'),
				'switch'
			);
			await expect(input).not.toBeChecked();

			await input.focus();
			await page.keyboard.press('Enter');
			await expect(input).toBeChecked();

			await page.keyboard.press('Enter');
			await expect(input).not.toBeChecked();
		}
	});

	runInteractionTest({
		title: 'should toggle on SPACE key press',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			const input = getControlByRole(
				page,
				content.getByTestId('switch'),
				'switch'
			);
			await expect(input).not.toBeChecked();

			await input.focus();
			await page.keyboard.press('Space');
			await expect(input).toBeChecked();
		}
	});
});

test.describe('DBSwitch invalid message', () => {
	// https://github.com/db-ux-design-system/core-web/issues/8888
	runInteractionTest({
		title: 'should follow the native validationMessage when required changes at runtime',
		path,
		example: 'Interaction',
		async run({ content }) {
			const container = content.getByTestId('switch-required-runtime');
			const input = container.locator('input[type="checkbox"]');
			const message = container
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Natively valid: only the fallback is available
			await expect(message).toHaveText('TODO: Add an invalidMessage');

			await content.getByTestId('switch-required-toggle').click();
			await expect(input).toHaveAttribute('required');

			const nativeMessage = await input.evaluate(
				(element: HTMLInputElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toHaveText(nativeMessage);
		}
	});
});
