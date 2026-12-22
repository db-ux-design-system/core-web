/**
 * Build step `build-style:02_css-properties`: runs the css-properties plugin
 * (css-properties.ts) over the compiled CSS of every component and writes
 * `build/components/<name>/<name>.css-properties.json`. The CSS files stay
 * unchanged.
 *
 * A separate step before `build-style:03_postcss` instead of part of
 * postcss.config.cjs: the plugin reads the `/** *\/` doc comments above the
 * `@property` rules, which cssnano removes.
 *
 *   node scripts/write-css-properties.ts
 */
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import postcss from 'postcss';
import cssProperties from './css-properties.ts';

const BUILD = resolve(import.meta.dirname, '..', 'build');
const files = globSync('components/*/*.css', { cwd: BUILD }).map((file) =>
	resolve(BUILD, file)
);
if (files.length === 0) {
	throw new Error(`[css-properties] no component CSS in ${BUILD}`);
}

const processor = postcss([cssProperties()]);
await Promise.all(
	files.map(async (from) =>
		processor.process(readFileSync(from, 'utf8'), { from })
	)
);
console.log(`[css-properties] checked ${files.length} component CSS files`);
