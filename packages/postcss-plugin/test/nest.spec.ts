import postcss, { type Container } from 'postcss';
import { describe, expect, it } from 'vitest';
import { dbUxNest } from '../src';

const run = async (input: string, opts = {}) =>
	(await postcss([dbUxNest(opts)]).process(input, { from: undefined })).css;

/** Expands nested rules back to `selector|declarations` pairs in source order. */
const flatten = (css: string) => {
	const out: string[] = [];
	const walk = (node: Container, parents: string[] | undefined) => {
		for (const child of node.nodes ?? []) {
			if (child.type === 'rule') {
				const full = child.selectors.flatMap((selector) => {
					if (!parents) return [selector];
					if (parents.length !== 1) throw new Error('multi parent');
					if (selector === '&') return [parents[0]];
					return [
						/^[>+~]/.test(selector)
							? parents[0] + selector
							: `${parents[0]} ${selector}`
					];
				});
				const decls = child.nodes
					.filter((n) => n.type === 'decl')
					.map((n) => n.toString())
					.join(';');
				if (decls) out.push(...full.map((s) => `${s}|${decls}`));
				walk(child, full);
			} else if (child.type === 'atrule' && child.nodes) {
				const inner: string[] = [];
				const before = out.length;
				walk(child, undefined);
				out.splice(
					before,
					out.length - before,
					...inner,
					...out
						.slice(before)
						.map((l) => `@${child.name} ${child.params}:${l}`)
				);
			}
		}
	};
	walk(postcss.parse(css), undefined);
	return out;
};
const sorted = (l: string[]) => [...l].sort();

describe('postcss-nest-db-selectors', () => {
	it('nests selectors sharing a prefix', async () => {
		const input = '.a>b>c,.a>b>d{color:red}';
		expect(await run(input)).toBe('.a>b{>c,>d{color:red}}');
	});

	it('keeps a rule unchanged when nesting is not smaller', async () => {
		const input = '.a,.b{color:red}';
		expect(await run(input)).toBe(input);
	});

	it('does not touch keyframes or single selectors', async () => {
		const input = '@keyframes x{from,to{opacity:0}}.a>b{color:red}';
		expect(await run(input)).toBe(input);
	});

	it('uses & when an arm equals the shared prefix', async () => {
		const out = await run(
			'.long-parent-selector,.long-parent-selector .child{color:red}'
		);
		expect(out).toBe('.long-parent-selector{&,.child{color:red}}');
	});

	it('does not split inside :has(), :is() or attribute values', async () => {
		const input =
			'.p:has(>a,>b) .x:after,.p:has(>a,>b) .y:after,[data-a="b c"] .z{color:red}';
		const out = await run(input);
		expect(out).toContain('.p:has(>a,>b)');
		expect(sorted(flatten(out))).toEqual(sorted(flatten(input)));
	});

	it('keeps the cascade of the original arms (cross product from Sass)', async () => {
		const input = [
			'.shell[data-p=left]>.panel .nav>menu>.item[aria-current=page]>a:after,',
			'.shell[data-p=left]>.panel .nav>menu>.item[aria-current=page]>button:after,',
			'.shell[data-p=left]>.panel .nav>menu>.item[data-active=true]>a:after,',
			'.shell[data-p=left]>.panel .nav>menu>.item[data-active=true]>button:after,',
			'.panel[data-o=v] .nav>menu>.item[aria-current=page]>a:after{block-size:1px}',
			'.other{color:red}'
		].join('');
		const out = await run(input);
		expect(out.length).toBeLessThan(input.length);
		expect(sorted(flatten(out))).toEqual(sorted(flatten(input)));
	});

	it('works inside at-rules', async () => {
		const input = '@media (min-width:1px){.a>b>c,.a>b>d{color:red}}';
		const out = await run(input);
		expect(out).toBe('@media (min-width:1px){.a>b{>c,>d{color:red}}}');
	});

	it('collapses whitespace in custom properties', async () => {
		const out = await run(':root{--a:var(\n\t--b\n);--c:"x  y"}');
		expect(out).toBe(':root{--a:var(--b);--c:"x  y"}');
	});

	it('can disable the custom property collapse', async () => {
		const input = ':root{--a:var(\n\t--b\n)}';
		expect(
			await run(input, { collapseCustomPropertyWhitespace: false })
		).toBe(input);
	});

	it('is idempotent', async () => {
		const once = await run('.a>b>c,.a>b>d{color:red}');
		expect(await run(once)).toBe(once);
	});
});
