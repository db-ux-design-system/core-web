import type { InputType } from 'storybook/internal/csf';
import {
	StorybookIconLeadingArgTypes,
	StorybookIconTrailingArgTypes
} from '../../../shared/examples/_icons.arg.types';

export const StorybookAccordionItemHeaderArgTypes: Record<string, InputType> = {
	text: { control: 'text' },
	chevronPosition: { control: 'select', options: ['start', 'end'] },
	...StorybookIconLeadingArgTypes,
	...StorybookIconTrailingArgTypes,
	id: { control: 'text' }
};
