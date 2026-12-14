import { expect, test } from '@playwright/test';
import { getControlByRole, runInteractionTest } from '../default.ts';

const path = '03/textarea';

test.describe('DBTextarea', () => {
	runInteractionTest({
		title: 'should change on input',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			// DBTextarea's root is a wrapping <div>, the actual <textarea> is
			// a sibling of the <label> inside it. Depending on the framework
			// the data-testid lands on the wrapper (Vue) or on the textarea
			// itself (React/Angular/Stencil), so resolve the control across
			// both.
			const textarea = getControlByRole(
				page,
				content.getByTestId('textarea'),
				'textbox'
			);
			await textarea.fill('test');
			await expect(content.getByTestId('textarea-result')).toHaveText(
				'test'
			);
		}
	});
});

test.describe('DBTextarea invalid message', () => {
	// https://github.com/db-ux-design-system/core-web/issues/8888
	runInteractionTest({
		title: 'should follow the native validationMessage when required changes at runtime',
		path,
		example: 'Interaction',
		async run({ content }) {
			// No id on the DBTextarea: Angular also puts it on the db-textarea host, which breaks the label association
			const container = content.getByTestId('textarea-required-runtime');
			const textarea = container.locator('textarea');
			const message = container
				.locator('.db-infotext[data-semantic="critical"]')
				.first();

			// Natively valid: only the fallback is available
			await expect(message).toHaveText('TODO: Add an invalidMessage');

			await content.getByTestId('textarea-required-toggle').click();
			await expect(textarea).toHaveAttribute('required');

			const nativeMessage = await textarea.evaluate(
				(element: HTMLTextAreaElement) => element.validationMessage
			);
			expect(nativeMessage).not.toBe('');
			await expect(message).toHaveText(nativeMessage);
		}
	});
});
