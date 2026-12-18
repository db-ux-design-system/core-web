import { expect, test, type Locator, type Page } from '@playwright/test';
import { runInteractionTest, type SkipType } from '../default.ts';

// #8898: inside a DBTabPanel (tabindex="0") a mousedown on a non-focusable
// part of the dropdown (scrollbar, padding, group title) moved the focus to
// the panel, and the focusout closed the dropdown.

const path = '03/custom-select';

// Headless Chromium hides scrollbars by default, which leaves nothing to
// press for the scrollbar case. The other browsers ignore this argument.
// launchOptions force a separate worker, so they have to be set top-level in
// this dedicated file instead of inside a describe group.
test.use({
	launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] }
});

// Touch devices render overlay scrollbars that cannot be pressed, and on
// mobile the dropdown is a bottom-sheet. Skip the scrollbar scenario there.
const skipScrollbarOnMobile: SkipType = {
	project: (project) => project.name.startsWith('mobile')
};

// Opens the DBCustomSelect inside the DBTabPanel fixture and focuses its first
// option, like a user who picked one before scrolling.
const openTabPanelSelect = async (page: Page, content: Locator) => {
	const select = content.getByTestId('tab-panel-select');
	const summary = select.locator('summary');
	const details = select.locator('details');

	// WebKit on macOS uses overlay scrollbars by default. A styled
	// ::-webkit-scrollbar forces a classic one that can be clicked.
	await page.addStyleTag({
		content:
			'.db-custom-select-list::-webkit-scrollbar{width:12px}' +
			'.db-custom-select-list::-webkit-scrollbar-thumb{background:gray}'
	});

	// The open dropdown reacts to document scrolling, so scroll the fixture
	// into view before opening it and focus without scrolling afterwards.
	await summary.scrollIntoViewIfNeeded();

	// A synthetic summary click does not reliably toggle <details> on WebKit,
	// so set `open` directly afterwards (see "test search" in
	// custom-select-interaction.spec.ts).
	await summary.click({ force: true });
	await details.evaluate((element: HTMLDetailsElement) => {
		element.open = true;
	});
	await expect(details).toHaveAttribute('open', '');

	const firstOption = select.locator('input[value="Option 1"]');
	await firstOption.evaluate((element: HTMLInputElement) => {
		element.focus({ preventScroll: true });
	});
	await expect(firstOption).toBeFocused();

	return { select, details, firstOption };
};

test.describe('DBCustomSelect inside a DBTabPanel (#8898)', () => {
	runInteractionTest({
		title: 'pressing a group title keeps the focus and the dropdown open',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			const { select, details, firstOption } = await openTabPanelSelect(
				page,
				content
			);

			await select
				.locator('.db-custom-select-list-item span', {
					hasText: 'Option group 1'
				})
				.click();

			await expect(firstOption).toBeFocused();
			await expect(details).toHaveAttribute('open', '');
		}
	});

	runInteractionTest({
		title: 'pressing an option selects and focuses it and keeps the dropdown open',
		path,
		example: 'Interaction',
		async run({ page, content }) {
			const { select, details } = await openTabPanelSelect(page, content);
			const secondOption = select.locator('input[value="Option 2"]');

			// Safari does not focus checkboxes on click, so without the fix the
			// focus moved to the tab panel here as well.
			await select
				.locator('.db-custom-select-list-item label', {
					hasText: 'Option 2'
				})
				.click();

			await expect(secondOption).toBeChecked();
			await expect(secondOption).toBeFocused();
			await expect(details).toHaveAttribute('open', '');
		}
	});

	runInteractionTest({
		title: 'pressing the options list scrollbar scrolls and keeps the dropdown open',
		path,
		example: 'Interaction',
		skip: skipScrollbarOnMobile,
		async run({ page, content, project }) {
			const { select, details, firstOption } = await openTabPanelSelect(
				page,
				content
			);
			const list = select.locator('.db-custom-select-list');

			const scrollbarWidth = await list.evaluate(
				(element) =>
					element.getBoundingClientRect().width -
					element.clientLeft * 2 -
					element.clientWidth
			);
			if (
				project.name.startsWith('chromium') ||
				project.name === 'webkit'
			) {
				// The setup above forces a classic scrollbar here (no
				// --hide-scrollbars, styled ::-webkit-scrollbar). If it stops
				// working, fail instead of skipping this test silently.
				expect(scrollbarWidth).toBeGreaterThanOrEqual(4);
			} else {
				test.skip(scrollbarWidth < 4, 'No classic scrollbar rendered');
			}

			const box = await list.boundingBox();
			if (!box) {
				throw new Error('Options list is not rendered');
			}

			// Press the scrollbar track near its end (LTR fixture).
			await page.mouse.click(
				box.x + box.width - scrollbarWidth / 2 - 1,
				box.y + box.height - 10
			);

			// The track was hit, otherwise the list would not scroll.
			await expect
				.poll(async () => list.evaluate((element) => element.scrollTop))
				.toBeGreaterThan(0);
			await expect(firstOption).toBeFocused();
			await expect(details).toHaveAttribute('open', '');
		}
	});
});
