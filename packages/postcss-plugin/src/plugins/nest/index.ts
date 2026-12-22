import postcss, { type PluginCreator, type Root, type Rule } from 'postcss';
import type { NestOptions } from './data.js';
import { renderNested } from './helpers/render.js';
import { splitSelector } from './helpers/selector.js';

export type { NestOptions } from './data.js';

const isKeyframes = (rule: Rule) =>
	rule.parent?.type === 'atrule' &&
	/keyframes$/i.test((rule.parent as postcss.AtRule).name);

/**
 PostCSS plugin that rewrites long comma separated selector lists as native
 CSS nesting. Sass expands nested selectors and `@extend` into the cross
 product of all selectors, which this plugin folds back into
 `.prefix{ .a, .b{…} }`. Runs in `OnceExit`, after minifiers in the same pipeline.
 It produces relaxed nesting (no `&` before type selectors).
 @param options - Plugin options
 @returns A PostCSS plugin instance
 */
const dbUxNest: PluginCreator<NestOptions> = (options = {}) => {
	const minSavings = options.minSavings ?? 1;
	const shouldCollapse = options.collapseCustomPropertyWhitespace ?? true;
	return {
		postcssPlugin: 'postcss-nest-db-selectors',
		// OnceExit: run after minifiers such as cssnano, which merge rules
		// into comma separated lists in their own OnceExit.
		OnceExit(root: Root) {
			root.walkRules((rule) => {
				if (rule.parent?.type === 'rule') {
					return;
				} // Already nested
				if (isKeyframes(rule) || rule.selectors.length < 2) {
					return;
				}
				if (rule.nodes.some((node) => node.type !== 'decl')) {
					return;
				}
				const declarations = rule.nodes
					.map((node) => node.toString())
					.join(';');
				const original = rule.toString();
				const nested = renderNested(
					rule.selectors.map((selector) => splitSelector(selector)),
					declarations,
					true
				);
				if (original.length - nested.length < minSavings) {
					return;
				}
				const parsed = postcss.parse(nested);
				parsed.walk((node) => {
					node.source = rule.source;
				});
				const replacement = parsed.nodes;
				rule.replaceWith(replacement);
			});
			if (shouldCollapse) {
				root.walkDecls(/^--/, (decl) => {
					if (/["'\\]/.test(decl.value)) {
						return;
					}
					const value = decl.value
						.replaceAll(/\s+/g, ' ')
						.replaceAll(/\s*([(),])\s*/g, '$1')
						.trim();
					if (value !== decl.value) {
						decl.value = value;
					}
				});
			}
		}
	};
};
dbUxNest.postcss = true;

export { dbUxNest };
