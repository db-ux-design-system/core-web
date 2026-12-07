import { expect, test } from '@playwright/test';
import { runInteractionTest } from '../default.ts';

const path = '04/tag';

test.describe('DBTag', () => {
	runInteractionTest({
		title: 'should be clickable like a button',
		path,
		example: 'Interaction',
		async run({ content }) {
			await content.getByTestId('button-tag').click();
			await expect(content.getByTestId('tag-clicked')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'should be removable',
		path,
		example: 'Interaction',
		async run({ content }) {
			await content
				.getByTestId('removable-tag')
				.locator('.db-tab-remove-button')
				.click();
			await expect(content.getByTestId('tag-removed')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'should apply propOverrides to the remove button and its tooltip',
		path,
		example: 'Interaction',
		async run({ content }) {
			const tag = content.getByTestId('overridden-tag');
			const button = tag.locator('.db-tab-remove-button');
			const tooltip = tag.locator('.db-tooltip');

			await expect(button).toHaveAttribute(
				'id',
				'overridden-remove-button'
			);
			await expect(tooltip).toHaveAttribute(
				'id',
				'overridden-remove-tooltip'
			);
			// The className must land on the inner tooltip element, not on a framework host element
			await expect(tooltip).toHaveClass(
				/overridden-remove-tooltip-class/
			);
			await expect(tooltip).toHaveAttribute('data-emphasis', 'strong');
			await expect(tooltip).toHaveAttribute('data-placement', 'bottom');
			await expect(tooltip).toHaveAttribute('data-show-arrow', 'false');
			await expect(tooltip).toHaveAttribute('data-wrap', 'true');
			await expect(tooltip).toHaveAttribute('data-animation', 'false');
			await expect(tooltip).toHaveAttribute('data-delay', 'slow');
			await expect(tooltip).toHaveAttribute('data-width', 'fixed');
			await expect(button).toHaveAttribute(
				'aria-labelledby',
				'overridden-remove-tooltip'
			);
		}
	});
});
