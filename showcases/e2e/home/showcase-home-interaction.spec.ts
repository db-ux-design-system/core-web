import { expect, test } from '@playwright/test';
import { isAngular } from '../default.ts';

// Named *-interaction.spec.ts so it runs in PR CI (playwright.interaction.ts)
test.describe('Home', () => {
	test('signal forms: readonly rule must not lock an invalid email', async ({
		page
	}) => {
		// Signal Forms showcase only exists in Angular
		if (!isAngular(process.env.showcase)) {
			test.skip();
		}

		// https://github.com/db-ux-design-system/core-web/issues/7277
		await page.goto('./');
		const username = page.getByRole('textbox', {
			name: 'Username',
			exact: true
		});
		const email = page.getByRole('textbox', { name: 'Email', exact: true });
		const search = page.getByRole('searchbox', { name: 'Search' });

		await expect(search).not.toBeEditable();
		await username.fill('abc');
		await expect(search).toBeEditable();

		await email.pressSequentially('foo');
		await expect(email).toHaveValue('foo');
		await expect(email).toBeEditable();
		await expect(email).toHaveAttribute('aria-invalid', 'true');
	});
});
