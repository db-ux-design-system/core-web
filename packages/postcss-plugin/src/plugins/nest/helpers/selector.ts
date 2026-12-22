import type { SelectorUnit } from '../data.js';

const WHITESPACE = /\s/;
const isCombinator = (char: string) =>
	WHITESPACE.test(char) || char === '>' || char === '+' || char === '~';

/**
 Splits a complex selector into compound selectors and their combinators.
 Combinators inside `()`, `[]` and quotes are ignored.
 @param selector - A single complex selector (no top-level comma)
 @returns The compound selectors in order
 */
export const splitSelector = (selector: string): SelectorUnit[] => {
	const units: SelectorUnit[] = [];
	let depth = 0;
	let quote = '';
	let compound = '';
	let combinator = '';
	const push = () => {
		if (compound) {
			units.push({ combinator, compound });
			compound = '';
			combinator = '';
		}
	};
	for (let i = 0; i < selector.length; i++) {
		const char = selector[i];
		if (quote) {
			compound += char;
			if (char === '\\') {
				compound += selector[++i] ?? '';
			} else if (char === quote) {
				quote = '';
			}
			continue;
		}
		if (char === '"' || char === "'") {
			quote = char;
			compound += char;
			continue;
		}
		if (char === '\\') {
			compound += char + (selector[++i] ?? '');
			continue;
		}
		if (char === '(' || char === '[') {
			depth++;
		} else if (char === ')' || char === ']') {
			depth--;
		}
		if (depth === 0 && isCombinator(char)) {
			push();
			if (WHITESPACE.test(char)) {
				combinator ||= ' ';
			} else {
				combinator = char;
			}
			continue;
		}
		compound += char;
	}
	push();
	return units;
};

const key = (unit: SelectorUnit) => unit.combinator + unit.compound;

const joinUnits = (units: SelectorUnit[]) =>
	units
		.map((unit, index) => (index ? unit.combinator : '') + unit.compound)
		.join('');

/**
 Selector text for a top-level rule.
 @param units - Compound selectors of one complex selector
 @returns The selector string
 */
export const absoluteSelector = (units: SelectorUnit[]) => joinUnits(units);

/**
 Selector text for a rule nested in a parent. Uses relaxed nesting, so only an
 empty remainder needs the explicit `&`.
 @param units - Compound selectors relative to the parent
 @returns The selector string
 */
export const relativeSelector = (units: SelectorUnit[]) => {
	if (units.length === 0) {
		return '&';
	}
	const [first, ...rest] = units;
	const head =
		first.combinator === ' ' || first.combinator === ''
			? first.compound
			: first.combinator + first.compound;
	return head + rest.map((unit) => unit.combinator + unit.compound).join('');
};

/**
 Number of leading units shared by all arms.
 @param arms - Selector arms
 @returns The length of the common prefix
 */
export const commonPrefixLength = (arms: SelectorUnit[][]) => {
	let length = 0;
	for (;;) {
		const first = arms[0][length];
		if (
			!first ||
			arms.some(
				(arm) => !(arm[length] && key(arm[length]) === key(first))
			)
		) {
			return length;
		}
		length++;
	}
};

export const unitKey = (units: SelectorUnit[]) =>
	units.length > 0 ? key(units[0]) : '';
