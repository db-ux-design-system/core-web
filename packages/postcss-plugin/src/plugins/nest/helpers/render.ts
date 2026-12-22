import type { SelectorUnit } from '../data.js';
import {
	absoluteSelector,
	commonPrefixLength,
	relativeSelector,
	unitKey
} from './selector.js';

/**
 Renders a selector list that shares one declaration block as the smallest
 combination of plain rules and natively nested rules.
 Only a single (non-list) parent is ever used, so the specificity of every
 original arm is unchanged. Arms are grouped by their first compound selector
 and the groups stay adjacent, so the cascade order is unchanged.
 @param arms - Selector arms, each split into units
 @param declarations - Declaration block content (without braces)
 @param isTopLevel - `true` for the outermost call
 @returns CSS text
 */
export const renderNested = (
	arms: SelectorUnit[][],
	declarations: string,
	isTopLevel: boolean
): string => {
	const toSelector = isTopLevel ? absoluteSelector : relativeSelector;
	const groups = new Map<string, SelectorUnit[][]>();
	for (const arm of arms) {
		const groupKey = unitKey(arm);
		const group = groups.get(groupKey);
		if (group) {
			group.push(arm);
		} else {
			groups.set(groupKey, [arm]);
		}
	}
	const pooled: SelectorUnit[][] = [];
	const parts: string[] = [];
	for (const group of groups.values()) {
		if (group.length < 2 || group[0].length === 0) {
			pooled.push(...group);
			continue;
		}
		const prefixLength = commonPrefixLength(group);
		const rests = group.map((arm) => arm.slice(prefixLength));
		const head = toSelector(group[0].slice(0, prefixLength));
		let best = `${head}{${rests.map((rest) => relativeSelector(rest)).join(',')}{${declarations}}}`;
		if (new Set(rests.map((rest) => unitKey(rest))).size > 1) {
			const deeper = `${head}{${renderNested(rests, declarations, false)}}`;
			if (deeper.length < best.length) {
				best = deeper;
			}
		}
		const flat = `${group.map((arm) => toSelector(arm)).join(',')}{${declarations}}`;
		if (best.length < flat.length) {
			parts.push(best);
		} else {
			pooled.push(...group);
		}
	}
	if (pooled.length > 0) {
		parts.unshift(
			`${pooled.map((arm) => toSelector(arm)).join(',')}{${declarations}}`
		);
	}
	return parts.join('');
};
