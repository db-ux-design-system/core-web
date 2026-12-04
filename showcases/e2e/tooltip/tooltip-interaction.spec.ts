import { expect, test } from '@playwright/test';
import { runInteractionTest } from '../default.ts';

const path = '04/tooltip';

test.describe('DBTooltip', () => {
	runInteractionTest({
		title: 'should open on focus',
		path,
		example: 'Interaction',
		async run({ content }) {
			await content.getByTestId('button').focus();
			await expect(content.getByTestId('tooltip')).toBeVisible();
		}
	});

	runInteractionTest({
		title: 'should show the tooltip of a disabled button without forwarding the disabled state',
		path,
		example: 'Interaction',
		async run({ content }) {
			const disabledButton = content.getByTestId('disabled-button');
			const disabledTooltip = content.getByTestId('disabled-tooltip');

			// The button itself is disabled...
			await expect(disabledButton).toBeDisabled();

			// A disabled button receives no focus/hover, so the tooltip cannot be
			// opened by interaction. Force it visible the same way the hover
			// fixture does (`.db-tooltip[data-e2e-hover="true"]` extends
			// %show-popover in tooltip.scss) to prove the disabled button still
			// exposes its tooltip.
			await disabledTooltip.evaluate((tooltip: HTMLElement) => {
				tooltip.dataset.e2eHover = 'true';
			});

			// ...but its tooltip is still shown (forced via `data-e2e-hover`).
			await expect(disabledTooltip).toBeVisible();

			// The `disabled` state must not be forwarded to the tooltip element.
			await expect(disabledTooltip).not.toHaveAttribute('disabled');
			await expect(disabledTooltip).not.toHaveAttribute(
				'aria-disabled',
				'true'
			);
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
