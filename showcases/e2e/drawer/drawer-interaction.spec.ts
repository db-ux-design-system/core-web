import { expect, test } from '@playwright/test';
import { getControlByRole, runInteractionTest } from '../default.ts';

const path = '01/drawer';

test.describe('DBDrawer', () => {
	runInteractionTest({
		title: 'should open and close drawer',
		path,
		example: 'Interaction',
		async run({ content, page }) {
			const drawerContent = content.getByTestId('drawer-content');
			await expect(drawerContent).toBeHidden();

			await content.getByTestId('open-button').click();
			await expect(drawerContent).toBeVisible();

			// Regression guard for the deprecated-but-shipping `rounded`
			// property (the fixture sets it): data-rounded="true" must still
			// reach the container and its rounded-corner declaration must
			// resolve to the db-border-radius-sm token. We compare the computed
			// radius against that token resolved to px (via a probe element)
			// rather than a fixed amount, because the value is the DB Theme's to
			// set - it is 0 under the sharp-cornered Generation 3 theme and
			// non-zero under a rounded one, and the guard must hold either way.
			// There is no public "Rounded" showcase example, so this is the only
			// coverage of the styling.
			// The example renders several drawers; `has` resolves relative to
			// each container, so it takes an unscoped locator.
			const container = content.locator('.db-drawer-container', {
				has: page.getByTestId('drawer-content')
			});
			await expect(container).toHaveAttribute('data-rounded', 'true');
			const { borderRadius, tokenRadius } = await container.evaluate(
				(element) => {
					// Resolve db-border-radius-sm to a px length so it compares
					// with the computed border radius regardless of the token's
					// unit (rem under one theme, 0 under another).
					const probe = document.createElement('div');
					probe.style.borderStartStartRadius =
						'var(--db-border-radius-sm)';
					element.append(probe);
					const tokenRadius =
						getComputedStyle(probe).borderStartStartRadius;
					probe.remove();
					return {
						borderRadius:
							getComputedStyle(element).borderStartStartRadius,
						tokenRadius
					};
				}
			);
			// The resolved radius matches the token, proving the `rounded`
			// declaration still reads db-border-radius-sm (not hardcoded or
			// dropped).
			expect(borderRadius).toBe(tokenRadius);

			// The drawer renders in the top layer, so query the close button on
			// the page rather than within the scoped content.
			await page
				.getByRole('button', { name: 'Close', exact: true })
				.click();
			await expect(drawerContent).toBeHidden();
		}
	});

	// #3412: non-modal drawers that still cover content (variant="inside",
	// position="absolute") open via show(), which does not make the covered
	// content inert. Keyboard focus must not reach it, and must return to the
	// opener once the drawer closes.
	for (const {
		name,
		openButton,
		drawerContent,
		closeButton,
		covered,
		coveredRegion
	} of [
		{
			name: 'variant="inside"',
			openButton: 'open-inside-button',
			drawerContent: 'inside-drawer-content',
			closeButton: 'Close inside',
			covered: 'open-button',
			// The backdrop covers the whole page
			coveredRegion: undefined
		},
		{
			name: 'position="absolute"',
			openButton: 'open-absolute-button',
			drawerContent: 'absolute-drawer-content',
			closeButton: 'Close absolute',
			covered: 'absolute-covered-button',
			// Only the drawer's parent container is covered
			coveredRegion: 'absolute-container'
		}
	]) {
		runInteractionTest({
			title: `should keep keyboard focus inside ${name} drawer`,
			path,
			example: 'Interaction',
			async run({ content, page, project }) {
				// WebKit only tabs to buttons with Alt+Tab (Safari default)
				const tabKey = /webkit|safari/i.test(project.name)
					? 'Alt+Tab'
					: 'Tab';
				const opener = getControlByRole(
					page,
					content.getByTestId(openButton),
					'button'
				);
				const drawerBody = content.getByTestId(drawerContent);
				const dialog = content.locator('dialog', {
					has: page.getByTestId(drawerContent)
				});

				// Open via keyboard so focus restoration is observable
				await opener.focus();
				await page.keyboard.press('Enter');
				await expect(drawerBody).toBeVisible();

				// The covered content is inert while the drawer is open
				const hasInertAncestor = async (testId: string) =>
					content
						.getByTestId(testId)
						.first()
						.evaluate(
							(element) => element.closest('[inert]') !== null
						);
				expect(await hasInertAncestor(covered)).toBe(true);

				// Tab backwards and forwards: focus may sit in the drawer, in the
				// browser UI (<body>) or - for the absolute drawer - outside its
				// container, but never on the covered content.
				const keys = [
					...Array.from({ length: 3 }, () => `Shift+${tabKey}`),
					...Array.from({ length: 6 }, () => tabKey)
				];
				for (const key of keys) {
					await page.keyboard.press(key);
					const isFocusAllowed = await dialog.evaluate(
						(element, regionId) => {
							const active = document.activeElement;
							if (
								!active ||
								active === document.body ||
								element.contains(active)
							) {
								return true;
							}
							if (!regionId) {
								return false;
							}
							const region = document.querySelector(
								`[data-testid="${CSS.escape(regionId)}"]`
							);
							return !region?.contains(active);
						},
						coveredRegion
					);
					expect(isFocusAllowed, `focus after ${key}`).toBe(true);
				}

				// Closing removes inert again and returns focus to the opener
				await page
					.getByRole('button', { name: closeButton, exact: true })
					.click();
				await expect(drawerBody).toBeHidden();
				expect(await hasInertAncestor(covered)).toBe(false);
				await expect(opener).toBeFocused();
			}
		});
	}
});
