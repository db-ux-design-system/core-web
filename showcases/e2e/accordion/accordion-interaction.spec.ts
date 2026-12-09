import { expect, test } from '@playwright/test';
import { isVue, runInteractionTest } from '../default.ts';

const path = '04/accordion';

test.describe('DBAccordion', () => {
	runInteractionTest({
		title: 'items should be visible',
		path,
		example: 'Init Open',
		async run({ content }) {
			await expect(content.getByTestId('item2')).toBeVisible();
			await expect(content.getByTestId('item3')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'initOpenIndex as JSON string opens only the listed items',
		path,
		example: 'Init Open',
		async run({ content }) {
			await expect(content.getByTestId('string-item2')).toBeVisible();
			await expect(content.getByTestId('string-item1')).toBeHidden();
		}
	});

	runInteractionTest({
		title: 'item opened by initOpenIndex reports onToggle(true) once',
		path,
		example: 'Init Open',
		async run({ content }) {
			await expect(content.getByTestId('toggle-item2')).toHaveText(
				'true'
			);
			await expect(content.getByTestId('toggle-item2-count')).toHaveText(
				'1'
			);
		}
	});

	runInteractionTest({
		title: 'item opened by initOpenIndex closes on the first click (#8700)',
		path,
		example: 'Init Open',
		async run({ content }) {
			await expect(content.getByTestId('item2')).toBeVisible();
			await content.getByText('Test 2', { exact: true }).click();
			await expect(content.getByTestId('item2')).toBeHidden();
		}
	});

	runInteractionTest({
		title: 'nested custom select does not close the parent item (#8867)',
		path,
		example: 'Nested',
		async run({ content }) {
			await content.getByText('Select', { exact: true }).first().click();
			const select = content.getByTestId('nested-select');
			await expect(select).toBeVisible();

			const details = select.locator('details');
			const itemDetails = select.locator('xpath=ancestor::details[1]');

			// The exclusive name must only be set on the accordion items
			await expect(itemDetails).toHaveAttribute('name');
			await expect(details).not.toHaveAttribute('name');

			// A synthetic summary click does not reliably open details on WebKit
			// (see custom-select-interaction.spec.ts), so open it directly
			await details.evaluate((element: HTMLDetailsElement) => {
				element.open = true;
			});
			await expect(details).toHaveAttribute('open');

			// The accordion item (the outer details) has to stay open
			await expect(itemDetails).toHaveAttribute('open');
			await expect(select).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'header slot and deprecated headlinePlain open their item',
		path,
		example: 'Header',
		async run({ content }) {
			const header = content.locator('summary .db-accordion-item-header');
			await expect(header).toHaveCount(1);
			// The header is phrasing content inside the summary, the summary stays the first child of details
			await expect(
				content.locator(
					'details > summary:first-child .db-accordion-item-header'
				)
			).toHaveCount(1);

			await expect(content.getByTestId('header-content')).toBeHidden();
			await content.getByText('Header slot', { exact: true }).click();
			await expect(content.getByTestId('header-content')).toBeVisible();

			await expect(content.getByTestId('headline-content')).toBeHidden();
			await content.getByText('Headline plain', { exact: true }).click();
			await expect(content.getByTestId('headline-content')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'chevronPosition on accordion should move the chevron of all items',
		path,
		example: 'Chevron',
		async run({ content }) {
			const chevronOrder = async (text: string) =>
				content
					.locator('summary', { hasText: text })
					.evaluate(
						(summary: HTMLElement) =>
							getComputedStyle(summary, '::after').order
					);

			// The chevron is the summary::after, "start" moves it in front via order
			expect(await chevronOrder('Start item')).toBe('-1');
			expect(await chevronOrder('End item')).toBe('0');
			expect(await chevronOrder('Items header')).toBe('-1');

			// A nested accordion keeps its own (default) position
			expect(await chevronOrder('Outer start')).toBe('-1');
			await content.getByText('Outer start', { exact: true }).click();
			expect(await chevronOrder('Nested default end')).toBe('0');

			// Items with a header object render DBAccordionItemHeader
			await expect(
				content
					.getByTestId('chevron-items')
					.locator('.db-accordion-item-header-content')
			).toHaveAttribute('data-icon', 'person');
			await content.getByText('Items header', { exact: true }).click();
			await expect(content.getByText('Items content')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'items with the deprecated headlinePlain render the bold header',
		path,
		example: 'Chevron',
		async run({ content }) {
			// The headlinePlain of an item is mapped to the DBAccordionItemHeader text
			const headerContent = content
				.getByTestId('plain-items')
				.locator('summary .db-accordion-item-header-content');
			await expect(headerContent).toHaveText('Items plain');
			await expect(headerContent).toHaveCSS('font-weight', '700');

			await expect(content.getByText('Items plain content')).toBeHidden();
			await content.getByText('Items plain', { exact: true }).click();
			await expect(
				content.getByText('Items plain content')
			).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'chevron rotates and sits on the correct side in both positions, also in RTL',
		path,
		example: 'Chevron',
		async run({ content }) {
			const summary = (text: string) =>
				content.locator('summary', { hasText: text });
			const chevronTransform = async (text: string) =>
				summary(text).evaluate(
					(element: HTMLElement) =>
						getComputedStyle(element, '::after').transform
				);
			// The header takes the free space next to the chevron, so the
			// larger gap between summary and header is the chevron's side
			const chevronSide = async (text: string) =>
				summary(text).evaluate((element: HTMLElement) => {
					const summaryRect = element.getBoundingClientRect();
					const headerRect = element
						.querySelector('.db-accordion-item-header')!
						.getBoundingClientRect();
					return headerRect.left - summaryRect.left >
						summaryRect.right - headerRect.right
						? 'left'
						: 'right';
				});

			const cases = [
				{ text: 'Start item', side: 'left' },
				{ text: 'End item', side: 'right' },
				{ text: 'RTL start', side: 'right' },
				{ text: 'RTL end', side: 'left' }
			];

			for (const { text, side } of cases) {
				expect(await chevronSide(text)).toBe(side);

				// Closed: no rotation; open: rotated by 180deg (transition, so poll)
				expect(await chevronTransform(text)).toBe('none');
				await content.getByText(text, { exact: true }).click();
				await expect
					.poll(async () => chevronTransform(text))
					.toMatch(/^matrix\(-1, /);
				await content.getByText(text, { exact: true }).click();
				await expect
					.poll(async () => chevronTransform(text))
					.toBe('none');
			}
		}
	});

	runInteractionTest({
		title: 'header arranges start slot, icons, text, end slot and chevron',
		path,
		example: 'Chevron',
		async run({ content }) {
			const header = content.locator('.db-accordion-item-header', {
				hasText: 'Arrangement'
			});
			const startBox = await content
				.getByTestId('arrangement-start')
				.boundingBox();
			const textBox = await header
				.locator('.db-accordion-item-header-content')
				.boundingBox();
			const endBox = await content
				.getByTestId('arrangement-end')
				.boundingBox();

			expect(startBox!.x + startBox!.width).toBeLessThanOrEqual(
				textBox!.x
			);
			expect(textBox!.x + textBox!.width).toBeLessThanOrEqual(endBox!.x);

			// Leading and trailing icon are the pseudo elements of the content
			const icons = await header
				.locator('.db-accordion-item-header-content')
				.evaluate((element: HTMLElement) => [
					getComputedStyle(element, '::before').content,
					getComputedStyle(element, '::after').content
				]);
			// An iconLeading of "none" suppresses the icon instead of rendering "none"
			const noneIcon = await content
				.locator('.db-accordion-item-header-content', {
					hasText: 'Icon none'
				})
				.evaluate(
					(element: HTMLElement) =>
						getComputedStyle(element, '::before').content
				);
			expect(noneIcon).toBe('none');

			// A showIconLeading of false hides a set iconLeading
			const hiddenIcon = await content
				.locator('.db-accordion-item-header-content', {
					hasText: 'Icon hidden'
				})
				.evaluate(
					(element: HTMLElement) =>
						getComputedStyle(element, '::before').content
				);
			expect(['none', 'normal']).toContain(hiddenIcon);

			for (const icon of icons) {
				expect(['none', 'normal']).not.toContain(icon);
			}

			// The chevron (default end) comes after the end slot
			const isChevronAfterEnd = await content
				.locator('summary', { hasText: 'Arrangement' })
				.evaluate((element: HTMLElement) => {
					const summaryRect = element.getBoundingClientRect();
					const headerRect = element
						.querySelector('.db-accordion-item-header')!
						.getBoundingClientRect();
					return (
						summaryRect.right - headerRect.right >
						headerRect.left - summaryRect.left
					);
				});
			expect(isChevronAfterEnd).toBe(true);
		}
	});

	runInteractionTest({
		title: 'single behavior should work',
		path,
		example: 'Action',
		async run({ content }) {
			await content.getByTestId('item1').click();
			await expect(content.getByTestId('button')).toBeVisible();
			await expect(content.getByTestId('toggle-item1')).toHaveText(
				'true'
			);

			await content.getByTestId('item2').click();
			await expect(content.getByTestId('button')).toBeHidden();
			await expect(content.getByTestId('textarea')).toBeVisible();

			// The natively closed sibling reports false via onToggle
			await expect(content.getByTestId('toggle-item1')).toHaveText(
				'false'
			);
			await expect(content.getByTestId('toggle-item2')).toHaveText(
				'true'
			);

			// Re-opening the item the browser closed natively takes one click (#8868)
			await content.getByTestId('item1').click();
			await expect(content.getByTestId('button')).toBeVisible();
			await expect(content.getByTestId('textarea')).toBeHidden();

			// The disabled state lives on the accordion item's <details>
			// (role "group"). In Vue the test id is placed on a wrapper, so we
			// have to reach the group inside it - this mirrors the original
			// `// VUE: .getByRole('group')` marker from the component test.
			const item3 = content.getByTestId('item3');
			const disabledItem = isVue(process.env.showcase)
				? item3.getByRole('group')
				: item3;
			await expect(disabledItem).toBeDisabled();
		}
	});

	runInteractionTest({
		title: 'disabled item blocks mouse, keyboard and native opening',
		path,
		example: 'Action',
		async run({ content }) {
			const summary = content.locator('summary', { hasText: 'Test 3' });
			const details = content.locator('details', { hasText: 'Test 3' });

			// The header is announced as unavailable and skipped in the tab order
			await expect(summary).toHaveAttribute('aria-disabled', 'true');
			await expect(summary).toHaveAttribute('tabindex', '-1');
			await content.locator('summary', { hasText: 'Test 2' }).focus();
			await summary.page().keyboard.press('Tab');
			await expect(summary).not.toBeFocused();

			// An enabled item gets neither tabindex nor inert
			const enabledDetails = content.locator('details', {
				hasText: 'Test 2'
			});
			await expect(
				enabledDetails.locator(':scope > summary')
			).not.toHaveAttribute('tabindex');
			await expect(
				enabledDetails.locator(':scope > div')
			).not.toHaveAttribute('inert');

			// Enter and Space (e.g. activation by a screen reader) don't open the item
			await summary.press('Enter');
			await summary.press('Space');
			await expect(details).not.toHaveAttribute('open');

			// A native opening (e.g. find in page) is reverted
			await details.evaluate((element: HTMLDetailsElement) => {
				element.open = true;
			});
			await expect(details).not.toHaveAttribute('open');
			await expect(content.getByTestId('button2')).toBeHidden();
		}
	});

	runInteractionTest({
		title: 'disabled item that is open on load stays open with inert content',
		path,
		example: 'Action',
		async run({ content }) {
			const details = content.locator('details', { hasText: 'Test 4' });
			await expect(details).toHaveAttribute('open');
			await expect(details.locator(':scope > div')).toHaveAttribute(
				'inert'
			);

			const button = content.getByTestId('button4');
			await expect(button).toBeVisible();
			await button.focus();
			await expect(button).not.toBeFocused();

			await content
				.locator('summary', { hasText: 'Test 4' })
				.press('Enter');
			await expect(details).toHaveAttribute('open');
		}
	});

	runInteractionTest({
		title: 'click inside item works',
		path,
		example: 'Action',
		async run({ content }) {
			await content.getByTestId('item1').click();
			const button = content.getByTestId('button');
			await expect(button).toBeVisible();
			await button.click();
			await expect(button).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'textarea inside item works',
		path,
		example: 'Action',
		async run({ content }) {
			await content.getByTestId('item2').click();
			const textArea = content.getByRole('textbox');
			await expect(textArea).toBeVisible();
			await textArea.fill('Test');
			await expect(textArea).toHaveValue('Test');
		}
	});
});
