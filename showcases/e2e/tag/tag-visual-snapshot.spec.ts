import { test } from '@playwright/test';
import { getDefaultScreenshotTest, isAngular } from '../default.ts';

const path = '04/tag';

test.describe('DBTag', () => {
	getDefaultScreenshotTest({
		path,
		// The removable DBTag embeds a DBTooltip that is laid out in-flow
		// (position: absolute; visibility: hidden) until its deferred placement
		// switches it to position: fixed. Measuring the page height races that
		// switch and flips the viewport by ~12px between runs, so we pin a fixed
		// height instead of measuring scrollHeight dynamically.
		fixedHeight: 2500,
		// Angular differs from the React baseline only in the text anti-aliasing of the section headings on mobile Chrome (213 pixels).
		// Scoped to that project, so the default WebKit tolerance stays in place.
		ratio: (project) =>
			isAngular(process.env.showcase) && project.name === 'mobile_chrome'
				? '0.001'
				: undefined
	});
});
