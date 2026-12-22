// cssnano merges rules into long comma separated selector lists (Sass expands
// nesting and @extend into the cross product), `dbUxNest` then folds them back
// into native CSS nesting. It has to run after cssnano and needs
// `pnpm --filter @db-ux/core-postcss-plugin run build` first.
// The plugin is ESM-only, so it is loaded lazily from this CommonJS config.
const postcss = require('postcss');
const prettier = require('@prettier/sync');

const nest = {
	postcssPlugin: 'db-ux-nest-lazy',
	async OnceExit(root, helpers) {
		const { dbUxNest } = await import('@db-ux/core-postcss-plugin');
		await dbUxNest().OnceExit(root, helpers);
	}
};

// `dbUxNest` writes compact CSS, so the readable per-component files are
// formatted again afterwards (repository Prettier config, CSS parser).
const format = {
	postcssPlugin: 'db-ux-format',
	OnceExit(root, { result }) {
		const file = result.opts.from;
		const css = prettier.format(root.toString(), {
			...prettier.resolveConfig(file, { editorconfig: true }),
			parser: 'css'
		});
		const formatted = postcss.parse(css, { from: file });
		root.removeAll();
		root.append(formatted.nodes);
		root.raws = formatted.raws;
	}
};

// The bundles in build/styles/ are minified, the per-component files in
// build/components/ stay readable and are only nested.
module.exports = (ctx) =>
	ctx.file?.dirname?.includes(
		require('node:path').join('build', 'components')
	)
		? { plugins: [nest, format] }
		: { plugins: [require('cssnano')(), nest] };
