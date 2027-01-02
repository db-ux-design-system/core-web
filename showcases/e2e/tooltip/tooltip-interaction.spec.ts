import { expect, test } from '@playwright/test';
import { runInteractionTest } from '../default.ts';

const path = '04/tooltip';

test.describe('DBTooltip', () => {
	runInteractionTest({
		title: 'should open on focus',
		path,
		example: 'Interaction',
		async run({ content }) {
			const button = content.getByTestId('button');
			await expect(button).toHaveAccessibleName('Button');
			await expect(button).toHaveAccessibleDescription('Test');
			await button.focus();
			await expect(content.getByTestId('tooltip')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'label variant should preserve distinct descriptions and open on focus',
		path,
		example: 'Interaction',
		async run({ content }) {
			const button = content.getByTestId('label-button');
			await expect(button).toHaveAttribute('aria-labelledby', /.+/v);
			await expect(button).toHaveAccessibleName('Dismiss');
			await expect(button).toHaveAccessibleDescription(
				'Unsaved changes will be lost'
			);
			await button.focus();
			await expect(content.getByTestId('label-tooltip')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'label variant should open on hover',
		path,
		example: 'Interaction',
		skip: { project: (project) => project.name.startsWith('mobile') },
		async run({ content }) {
			await content.getByTestId('label-button').hover();
			await expect(content.getByTestId('label-tooltip')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'should be placed next to its trigger on the first hover inside a drawer which was closed on load (#8873)',
		path,
		example: 'Interaction',
		// Hovering is unreliable on touch devices
		skip: { project: (project) => project.name.startsWith('mobile') },
		async run({ page, content }) {
			// The bug only shows up with a low viewport
			await page.setViewportSize({ width: 1280, height: 670 });

			const tooltip = page.getByTestId('drawer-tooltip');
			// Root cause of #8873: a position computed while the drawer is
			// closed was written as inline styles and still applied on the
			// first hover. With CSS Anchor Positioning the browser positions
			// the tooltip, so no inline position may be written at all. The
			// JavaScript fallback of other browsers writes them by design.
			/* eslint-disable unicorn/isolated-functions -- CSS is available in the browser context */
			const hasAnchorPositioning = await page.evaluate(() =>
				CSS.supports('position-anchor: --db-anchor')
			);
			/* eslint-enable unicorn/isolated-functions */
			const staleStyles = /inset|position|max-block-size/;
			const expectNoInlinePosition = async () => {
				if (hasAnchorPositioning) {
					expect(
						(await tooltip.getAttribute('style')) ?? ''
					).not.toMatch(staleStyles);
				}
			};
			await expectNoInlinePosition();

			await content.getByTestId('open-drawer').click();
			const trigger = page.getByTestId('drawer-tooltip-button');
			await expect(trigger).toBeVisible();
			await expectNoInlinePosition();

			await trigger.hover();
			await expect(tooltip).toBeVisible();

			const triggerBox = await trigger.boundingBox();
			const tooltipBox = await tooltip.boundingBox();
			expect(triggerBox).not.toBeNull();
			expect(tooltipBox).not.toBeNull();

			// Default placement is bottom (it may flip to top if there is no
			// space), in both cases it touches the trigger with the gap and
			// overlaps it horizontally
			const gapBelow =
				tooltipBox!.y - (triggerBox!.y + triggerBox!.height);
			const gapAbove =
				triggerBox!.y - (tooltipBox!.y + tooltipBox!.height);
			expect(
				Math.min(Math.abs(gapBelow), Math.abs(gapAbove))
			).toBeLessThan(20);
			expect(tooltipBox!.x).toBeLessThan(
				triggerBox!.x + triggerBox!.width
			);
			expect(tooltipBox!.x + tooltipBox!.width).toBeGreaterThan(
				triggerBox!.x
			);
			// Not clamped to the viewport height with a scrollbar
			expect(tooltipBox!.height).toBeLessThan(200);
		}
	});
});
