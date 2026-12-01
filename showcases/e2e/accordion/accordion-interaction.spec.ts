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
				header.locator('xpath=ancestor::summary[1]')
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

			// Items with a header object render DBAccordionItemHeader
			await expect(
				content
					.getByTestId('chevron-items')
					.locator('.db-accordion-item-header-content')
			).toHaveAttribute('data-icon', 'account');
			await content.getByText('Items header', { exact: true }).click();
			await expect(content.getByText('Items content')).toBeVisible();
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
