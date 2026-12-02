import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/*
 * Behavioural regression test for #8359 (revert of #6916).
 *
 * The icon-font-fallback @font-face ships two sources: an inline base64
 * `data:` URL and the external `.woff2` file. Each is subject to the page's
 * Content Security Policy `font-src` directive, so neither alone covers every
 * configuration. Providing both lets the browser use whichever the active
 * policy permits. #6916 went base64-only, which stopped the fallback from
 * loading under a policy that allows the asset origin but not `data:`.
 *
 * This test enforces a real CSP in the browser and asserts the fallback font
 * actually loads across the configurations the fix is meant to cover:
 *   1. no `font-src` (non-restrictive) -> both allowed, base64 (first) used
 *   2. `font-src data:`                -> external .woff2 blocked, base64 used
 *   3. `font-src 'self'`               -> base64 blocked, external .woff2 used
 *
 * It serves everything from one intercepted origin so the result depends only
 * on the CSP, not on the dev server layout. The CSS and the woff2 bytes are the
 * real compiled artifacts, so a build step that drops a source fails this too.
 * Requires `pnpm --filter=@db-ux/core-foundations run build` to have run first.
 */

const fallbackFontFace = (() => {
	const css = readFileSync(
		fileURLToPath(new URL('../build/styles/bundle.css', import.meta.url)),
		'utf8'
	);
	const match = css.match(
		/@font-face\s*\{[^}]*font-family:\s*["']?icon-font-fallback["']?\s*[;}][^}]*\}/
	);
	if (!match) {
		throw new Error(
			'icon-font-fallback @font-face not found in compiled bundle.css'
		);
	}
	// Point the external source at a fixed same-origin path we serve below, so
	// `font-src 'self'` allows it. The data: source is left untouched.
	return match[0].replace(
		/url\((?:"|')?[^)]*icon-font-fallback\.woff2(?:"|')?\)/,
		'url("/icon-font-fallback.woff2")'
	);
})();

const woff2 = readFileSync(
	fileURLToPath(
		new URL(
			'../assets/icons/fonts/fallback/icon-font-fallback.woff2',
			import.meta.url
		)
	)
);

const html = (head) => `<!doctype html>
<html>
<head>${head}</head>
<body>
<script>
	window.__violations = [];
	document.addEventListener('securitypolicyviolation', (event) => {
		window.__violations.push(event.blockedURI);
	});
	window.__fontLoaded = (async () => {
		try {
			const faces = await document.fonts.load('16px icon-font-fallback');
			return faces.length > 0;
		} catch {
			return false;
		}
	})();
</script>
</body>
</html>`;

/**
 * Serves the test page and the real woff2 bytes from the same origin, then
 * returns whether the fallback family loaded, which URIs the CSP blocked, and
 * whether the external woff2 was actually fetched. Pass `csp` to enforce a
 * `Content-Security-Policy`; omit it for the non-restrictive baseline (no CSP).
 */
const runUnderCsp = async (page, csp) => {
	let woff2Requested = false;
	await page.route('https://db-ux.test/**', (route) => {
		const url = route.request().url();
		if (url.endsWith('/icon-font-fallback.woff2')) {
			woff2Requested = true;
			return route.fulfill({
				contentType: 'font/woff2',
				body: woff2
			});
		}
		return route.fulfill({
			contentType: 'text/html',
			headers: csp ? { 'content-security-policy': csp } : {},
			body: html(`<style>${fallbackFontFace}</style>`)
		});
	});

	await page.goto('https://db-ux.test/');
	const loaded = await page.evaluate(() => window.__fontLoaded);
	const violations = await page.evaluate(() => window.__violations);
	return { loaded, violations, woff2Requested };
};

test.describe('icon-font-fallback under CSP', () => {
	test('uses the inline base64 source on a non-restrictive page (no font-src)', async ({
		page
	}) => {
		const { loaded, violations, woff2Requested } = await runUnderCsp(page);
		expect(loaded, 'fallback font should load with no CSP in place').toBe(
			true
		);
		expect(violations, 'no source should be refused without a CSP').toEqual(
			[]
		);
		// base64 is first in `src` and allowed, so the browser never reaches
		// the external file: it is the inline source that gets used.
		expect(
			woff2Requested,
			'the external woff2 should not be fetched when base64 is usable'
		).toBe(false);
	});

	test('loads from the base64 source when the external file is blocked (font-src data:)', async ({
		page
	}) => {
		const { loaded } = await runUnderCsp(page, 'font-src data:;');
		expect(loaded, 'fallback font should load from the base64 source').toBe(
			true
		);
	});

	test('loads from the external woff2 when base64 is blocked (font-src self)', async ({
		page
	}) => {
		const { loaded, violations } = await runUnderCsp(
			page,
			"font-src 'self';"
		);
		expect(
			loaded,
			'fallback font should load from the external woff2'
		).toBe(true);
		// The data: source is first in `src`, so a strict `font-src 'self'`
		// policy must refuse it before falling through to the external file.
		expect(
			violations.some((uri) => uri.startsWith('data')),
			'the base64 data: source should be refused under font-src self'
		).toBe(true);
	});
});

/*
 * Same CSP check, but with the real relative URL: the compiled bundle.css is
 * served from its real location and the browser resolves the external source
 * itself, so a wrong `../` depth fails here (the test above rewrites the URL).
 *
 * - foundations: `<root>/build/styles/bundle.css` -> `<root>/assets/...`
 * - components:  `<root>/build/styles/bundle.css` -> `<root>/build/assets/...`.
 *   `build/assets` is copied from foundations by the `prepack` step, so it is
 *   emulated here by mapping it to the foundations assets when not present.
 */
const foundationsRoot = fileURLToPath(new URL('..', import.meta.url));
const componentsRoot = fileURLToPath(
	new URL('../../components', import.meta.url)
);
const mimeTypes = { '.css': 'text/css', '.woff2': 'font/woff2' };
const packages = [
	{ name: 'foundations', root: foundationsRoot, assetsPrefix: '/assets/' },
	{
		name: 'components',
		root: componentsRoot,
		assetsPrefix: '/build/assets/'
	}
];
const resolveFile = (pkg, pathname) => {
	const direct = join(pkg.root, pathname);
	if (existsSync(direct)) {
		return direct;
	}
	if (pathname.startsWith(pkg.assetsPrefix)) {
		return join(
			foundationsRoot,
			'assets',
			pathname.slice(pkg.assetsPrefix.length)
		);
	}
	return undefined;
};
for (const pkg of packages) {
	test.describe(`icon-font-fallback from ${pkg.name} bundle.css on disk`, () => {
		test.skip(
			!existsSync(join(pkg.root, 'build/styles/bundle.css')),
			`${pkg.name} build/styles/bundle.css is missing, run its build first`
		);
		for (const [csp, expectedUrlPart] of [
			["font-src 'self';", 'icon-font-fallback.woff2'],
			['font-src data:;', undefined]
		]) {
			test(`resolves the font under "${csp}"`, async ({ page }) => {
				const fontResponses = [];
				await page.route('https://db-ux.test/**', (route) => {
					const { pathname: fullPath } = new URL(
						route.request().url()
					);
					// mounted below /pkg/ so a too deep `../` is not clamped at the URL root
					const pathname = fullPath.replace(/^\/pkg(?=\/)/, '');
					if (fullPath === '/') {
						return route.fulfill({
							contentType: 'text/html',
							headers: { 'content-security-policy': csp },
							body: html(
								'<link rel="stylesheet" href="/pkg/build/styles/bundle.css">'
							)
						});
					}
					const file = fullPath.startsWith('/pkg/')
						? resolveFile(pkg, pathname)
						: undefined;
					if (!file || !existsSync(file)) {
						if (fullPath.endsWith('.woff2')) {
							fontResponses.push({ pathname, status: 404 });
						}
						return route.fulfill({ status: 404, body: '' });
					}
					if (pathname.endsWith('.woff2')) {
						fontResponses.push({ pathname, status: 200 });
					}
					return route.fulfill({
						contentType: mimeTypes[extname(file)],
						body: readFileSync(file)
					});
				});
				await page.goto('https://db-ux.test/');
				const loaded = await page.evaluate(() => window.__fontLoaded);
				expect(loaded, 'fallback font should load').toBe(true);
				if (expectedUrlPart) {
					// base64 is blocked, so the external file must be requested and found
					expect(
						fontResponses,
						'the external woff2 should be requested and resolve'
					).toEqual([
						{
							pathname: `${pkg.assetsPrefix}icons/fonts/fallback/icon-font-fallback.woff2`,
							status: 200
						}
					]);
				}
			});
		}
	});
}
