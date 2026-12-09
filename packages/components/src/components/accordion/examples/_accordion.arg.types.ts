import type { InputType } from 'storybook/internal/csf';

export const StorybookAccordionArgTypes: Record<string, InputType> = {
	behavior: { control: 'select', options: ['multiple', 'single'] },
	variant: { control: 'select', options: ['divider', 'card'] },
	chevronPosition: { control: 'select', options: ['start', 'end'] },
	initOpenIndex: { control: 'object' },
	items: { control: 'object' },
	name: { control: 'text' },
	id: { control: 'text' },
	autofocus: { control: 'boolean' }
};
