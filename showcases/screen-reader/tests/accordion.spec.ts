import type { NVDAPlaywright, VoiceOverPlaywright } from '@guidepup/playwright';
import { generateSnapshot, getTest, testDefault } from '../default';

const test = getTest();

const postTestFn = async (
	voiceOver?: VoiceOverPlaywright,
	nvda?: NVDAPlaywright,
	retry?: number
) => {
	if (nvda) {
		/*
		 * There is an issue with nvda duplicating expanded sometimes
		 */
		await generateSnapshot(nvda, retry, (phraseLog) =>
			phraseLog.map((log) =>
				log.replace('expanded. expanded', 'expanded')
			)
		);
	} else if (voiceOver) {
		await generateSnapshot(voiceOver, retry);
	}
};

test.describe('DBAccordion', () => {
	testDefault({
		test,
		title: 'default',
		description: 'should open first item (next)',
		url: './#/04/accordion?page=behavior',
		async testFn(voiceOver, nvda, page) {
			const screenReader = voiceOver ?? nvda;
			await screenReader?.clearSpokenPhraseLog();
			await screenReader?.next(); // Focus: "item 1"
			await screenReader?.next(); // Focus: "item 2"
			await screenReader?.previous(); // Focus: "item 1"
			await screenReader?.act(); // Interact: "item 1" -> expand

			// Wait for VoiceOver to process the accordion expansion
			await page?.waitForTimeout(500);

			await screenReader?.next(); // Focus: "content 1"
			await screenReader?.next(); // Focus: "item 2"
		},
		postTestFn
	});
});

test.describe('DBAccordionItem', () => {
	testDefault({
		test,
		title: 'header',
		description:
			'should announce the DBAccordionItemHeader content without icon names and toggle the item',
		url: './#/04/accordion-item?page=header',
		async testFn(voiceOver, nvda) {
			const screenReader = voiceOver ?? nvda;
			await screenReader?.clearSpokenPhraseLog();
			// NVDA starts on the first item ("Text"), so the first hop reaches "With icons"
			await screenReader?.next(); // Focus: "With icons" (no icon names)
			await screenReader?.act(); // Open: "With icons"
			await screenReader?.next(); // Focus: "Content"
			await screenReader?.previous(); // Focus: "With icons"
			await screenReader?.act(); // Close: "With icons"
			await screenReader?.next(); // Focus: "With end slot" incl. badge "New"
			await screenReader?.next(); // Focus: "With start slot" (start slot icon not announced)
		},
		postTestFn
	});
});
