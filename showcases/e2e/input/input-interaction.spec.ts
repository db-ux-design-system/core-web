import { expect, test } from '@playwright/test';
import {
	getControlByRole,
	getControlBySelector,
	runInteractionTest
} from '../default.ts';

const path = '03/input';
const example = 'Interaction';

test.describe('DBInput', () => {
	runInteractionTest({
		title: 'should change on input',
		path,
		example,
		async run({ page, content }) {
			// DBInput's root is a wrapping <div>, the actual <input> is a
			// sibling of the <label> inside it. Depending on the framework the
			// data-testid lands on the wrapper (Vue) or on the input itself
			// (React/Angular/Stencil), so resolve the control across both.
			const input = getControlByRole(
				page,
				content.getByTestId('input-change'),
				'textbox'
			);
			await input.fill('test');
			await expect(content.getByTestId('input-result')).toHaveText(
				'test'
			);
		}
	});

	runInteractionTest({
		title: 'should have enterkeyhint attribute when provided',
		path,
		example,
		async run({ page, content }) {
			await expect(
				getControlByRole(
					page,
					content.getByTestId('input-enterkeyhint'),
					'textbox'
				)
			).toHaveAttribute('enterkeyhint', 'done');
		}
	});

	runInteractionTest({
		title: 'should have inputmode attribute when provided',
		path,
		example,
		async run({ page, content }) {
			await expect(
				getControlByRole(
					page,
					content.getByTestId('input-inputmode'),
					'textbox'
				)
			).toHaveAttribute('inputmode', 'numeric');
		}
	});

	runInteractionTest({
		title: 'should not have enterkeyhint or inputmode when not provided',
		path,
		example,
		async run({ page, content }) {
			const input = getControlByRole(
				page,
				content.getByTestId('input-plain'),
				'textbox'
			);
			await expect(input).not.toHaveAttribute('enterkeyhint');
			await expect(input).not.toHaveAttribute('inputmode');
		}
	});

	runInteractionTest({
		title: 'should support step="any" for number input',
		path,
		example,
		async run({ page, content }) {
			await expect(
				getControlByRole(
					page,
					content.getByTestId('input-number-step-any'),
					'spinbutton'
				)
			).toHaveAttribute('step', 'any');
		}
	});

	runInteractionTest({
		title: 'should support numeric step for number input',
		path,
		example,
		async run({ page, content }) {
			await expect(
				getControlByRole(
					page,
					content.getByTestId('input-number-step'),
					'spinbutton'
				)
			).toHaveAttribute('step', '0.01');
		}
	});

	runInteractionTest({
		title: 'should have accept attribute when provided for file input',
		path,
		example,
		async run({ page, content }) {
			await expect(
				getControlBySelector(
					page,
					content.getByTestId('input-file-accept'),
					'input[type="file"]'
				)
			).toHaveAttribute('accept', '.pdf');
		}
	});

	runInteractionTest({
		title: 'should support multiple file types in accept attribute',
		path,
		example,
		async run({ page, content }) {
			await expect(
				getControlBySelector(
					page,
					content.getByTestId('input-file-accept-multiple'),
					'input[type="file"]'
				)
			).toHaveAttribute('accept', '.pdf,.doc,.docx,image/*');
		}
	});

	runInteractionTest({
		title: 'should support time input with dataList',
		path,
		example,
		skip: {
			// This test drives a keyboard-navigable <datalist> on a
			// [type=time] input (Space/Tab/Enter to pick a suggestion), which
			// only Chromium on desktop supports:
			// - Firefox does not support [type=time] combined with <datalist>.
			// - WebKit (desktop Safari) and mobile Safari render a native time
			//   picker instead of a keyboard-navigable datalist.
			// - Mobile emulation (Chrome/Safari) does not move focus/selection
			//   via synthetic key events.
			// In all of these the Space/Tab/Enter sequence never applies the
			// expected value, so restrict the test to the desktop Chromium
			// projects.
			project: (project) =>
				!(
					project.name === 'chromium' ||
					project.name === 'chromium-highContrast'
				)
		},
		async run({ page, content }) {
			const input = getControlBySelector(
				page,
				content.getByTestId('input-time'),
				'input[type="time"]'
			);
			await input.focus();
			await input.press('Space');
			await input.press('Tab');
			await input.press('Tab');
			await input.press('Enter');
			await expect(input).toHaveValue('00:15');
		}
	});
});

test.describe('DBInput invalid message', () => {
	runInteractionTest({
		title: 'should follow the native validationMessage when required changes at runtime',
		path,
		example,
		async run({ content }) {
			// No id on the DBInput: Angular also puts it on the db-input host, which breaks the label association
			const container = content.getByTestId('input-required-runtime');
			const input = container.locator('input');
			const message = container
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Natively valid: only the fallback is available
			await expect(message).toHaveText('TODO: Add an invalidMessage');

			await content.getByTestId('input-required-toggle').click();
			await expect(input).toHaveAttribute('required');

			const nativeMessage = await input.evaluate(
				(element: HTMLInputElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toHaveText(nativeMessage);

			// Back to not required: natively valid again, so the fallback returns
			await content.getByTestId('input-required-toggle').click();
			await expect(input).not.toHaveAttribute('required');
			await expect(message).toHaveText('TODO: Add an invalidMessage');
		}
	});

	runInteractionTest({
		title: 'should not keep the native validationMessage of a value the user already fixed',
		path,
		example,
		async run({ content }) {
			const container = content.getByTestId('input-validation-runtime');
			const input = container.locator('input');
			const message = container
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Empty required value: handleValidation stores the native message
			await input.fill('a');
			await input.fill('');
			const nativeMessage = await input.evaluate(
				(element: HTMLInputElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toHaveText(nativeMessage);

			// Fixed by the user: natively valid again
			await input.fill('a');

			// Validation="invalid" must not bring back the outdated native message
			await content.getByTestId('input-validation-toggle').click();
			await expect(input).toHaveAttribute(
				'data-custom-validity',
				'invalid'
			);
			await expect(message).toHaveText('TODO: Add an invalidMessage');
		}
	});
});
