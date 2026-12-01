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
		async testFn(voiceOver, nvda) {
			const screenReader = voiceOver ?? nvda;
			await screenReader?.clearSpokenPhraseLog();
			await screenReader?.next(); // Focus: "item 1"
			await screenReader?.next(); // Focus: "item 2"
			await screenReader?.previous(); // Focus: "item 1"
			await screenReader?.act(); // Interact: "item 1"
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
			await screenReader?.next(); // Focus: "Text"
			await screenReader?.act(); // Open: "Text"
			await screenReader?.next(); // Focus: "Content"
			await screenReader?.previous(); // Focus: "Text"
			await screenReader?.act(); // Close: "Text"
			await screenReader?.next(); // Focus: "With icons" (no icon names)
			await screenReader?.next(); // Focus: "With end slot" incl. badge "New"
		},
		postTestFn
	});
});
