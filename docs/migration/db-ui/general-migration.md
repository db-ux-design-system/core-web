# DB UI → DB UX General Migration

Scan files: `.css`, `.scss`, `.html`, `.tsx`, `.jsx`, `.ts`, `.js`, `.vue`

## Typography

Replace hardcoded `font-size` with `font` shorthand using `--db-type-*` tokens. Use `font:` not `font-size:`. Remove redundant `line-height`/`font-weight`/`font-family` — the token sets all four.

Body tokens: `--db-type-body-3xs` through `--db-type-body-3xl`. Headline tokens: `--db-type-headline-3xs` through `--db-type-headline-3xl`. SCSS: `$db-type-body-md`, etc.

Size mapping: `10px`/`0.625rem`→`body-3xs`, `12px`/`0.75rem`→`body-2xs`, `14px`/`0.875rem`/`small`→`body-sm`, `16px`/`1rem`/`medium`→`body-md`, `18px`/`1.125rem`→`body-lg`, `20px`/`1.25rem`/`large`→`body-xl`, `24px`/`1.5rem`→`headline-sm`, `32px`/`2rem`→`headline-md`, `40px`/`2.5rem`→`headline-lg`, `48px`/`3rem`→`headline-xl`.

## Colors

See `db-ui-color-migration.md` for full mapping. Token names are bare (no `var(--)` / `$`). CSS: `var(--token)`, SCSS: `$token`.

BG column for: `background-color`, `background`. FG column for: `color`, `border-color`, `border`, `outline-color`, `text-decoration-color`, `fill`, `stroke`, `caret-color`, `column-rule-color`.

NEVER use `opacity` to simulate lighter colors. NEVER use `--db-elevation-*` as color values.

## box-shadow → elevation tokens

Do NOT use color tokens for `box-shadow`. Use: `--db-elevation-sm` (subtle/pressed), `--db-elevation-md` (default/cards), `--db-elevation-lg` (prominent/hover). SCSS: `$db-elevation-sm`/`md`/`lg`. Interactive: `data-interactive="elevation"` or `.db-interactive-elevation` (auto `md`→`lg` hover→`sm` active).

## Inline Styles

Replace all inline `style` attributes, as they bypass theming, density, and dark mode. Follow this strict priority: 1) use component props, 2) use external CSS/SCSS classes with tokens, 3) use inline styles with tokens only as an absolute last resort.

## Required CSS Imports

Every variant imports the component bundle `@db-ux/core-components/build/styles/bundle.css`. It contains the foundations (semantic tokens, fonts, icon fonts, defaults) and all components. What changes is the theme that provides the palette. Pick one variant, not both:

- **DB brand (DB Theme):** the usual case for applications of Deutsche Bahn, see "DB Theme" below.
- **Whitelabel:** for applications without the DB brand, see "Whitelabel" below.

Don't import `@db-ux/core-components/build/styles/rollup.css`, `relative.css`, `absolute.css` or `webpack.css`. They were removed in version 6.0.0; use `bundle.css` instead.

Without a theme, components render without colors. Without the bundle, they have no styling at all.

## DB Theme (DB brand look)

Import the bundle, then `@db-ux/db-theme`. The DB Theme replaces the whitelabel theme with DB fonts, icons and colors:

```tsx
// main.tsx: order matters
import "@db-ux/core-components/build/styles/bundle.css"; // foundations and components
import "@db-ux/db-theme/build/styles/rollup.css"; // DB Theme
```

`@db-ux/db-theme` has no `bundle.css`. Choose its file for your bundler: `rollup.css` for Vite and Rollup, `webpack.css` for webpack and Next.js, `relative.css` or `absolute.css` without a bundler.

**Encrypted assets:** `@db-ux/db-theme`, `@db-ux/db-theme-fonts` and `@db-ux/db-theme-icons` ship fonts, icons and images encrypted (`*.enc`). Their `postinstall` scripts decrypt them:

1. Get `ASSET_PASSWORD` and `ASSET_INIT_VECTOR` from the [Marketingportal](https://marketingportal.extranet.deutschebahn.com/marketingportal/Design-Anwendungen/db-ux-design-system/resources/db-theme) and put them into a `.env` file in the project root. Add `.env` to `.gitignore`. Agents ask the user to create the file and never read, print or commit its values.
2. Allow the install scripts of the three packages. pnpm blocks install scripts of dependencies by default. From npm 11.19 on, npm checks them against `allowScripts` in `package.json`: depending on the version it skips or only lists unapproved scripts. Approve them in either case:
    - npm 11.19 and later: `npm install-scripts approve @db-ux/db-theme @db-ux/db-theme-fonts @db-ux/db-theme-icons`, then `npm rebuild @db-ux/db-theme @db-ux/db-theme-fonts @db-ux/db-theme-icons` to run the approved scripts. A second `npm install` does not run them.
    - pnpm: `pnpm approve-builds` and allow the three packages.
3. If the `.env` was added after the install, run the decryption again: `npm rebuild @db-ux/db-theme @db-ux/db-theme-fonts @db-ux/db-theme-icons`.

To check the decryption, look into `node_modules/@db-ux/db-theme-fonts/build/assets/`: it must contain `.woff2` files, not only `.woff2.enc`. Without decryption, fonts and icons are missing at runtime, or the build fails with `ENOENT` for a file under `node_modules/@db-ux/db-theme*/build/`.

**Vite:** The theme CSS references its assets as `@db-ux/...` module paths. Add an alias so Vite resolves them:

```ts
// vite.config.ts
import * as path from "node:path";

export default defineConfig({
	resolve: {
		alias: { "@db-ux": path.resolve("node_modules/@db-ux") }
	}
});
```

## Whitelabel

Without the DB brand, import the whitelabel theme instead of `@db-ux/db-theme`. It defines the palette tokens:

```tsx
// main.tsx: order matters
import "@db-ux/core-foundations/build/styles/theme/rollup.css"; // whitelabel theme (palette tokens)
import "@db-ux/core-components/build/styles/bundle.css"; // foundations and components
```

## Spacing

Replace hardcoded `px`/`rem` in `padding`, `margin`, `gap`, `inset`, `top`/`right`/`bottom`/`left` with `--db-spacing-fixed-*` tokens. For responsive spacing use `--db-spacing-responsive-*`.

Fixed tokens (regular density): `3xs`=2px, `2xs`=4px, `xs`=8px, `sm`=12px, `md`=16px, `lg`=24px, `xl`=32px, `2xl`=48px, `3xl`=80px. Values adapt to active density automatically. SCSS: `$db-spacing-fixed-md`, etc.

## Sizes without a token

Layout sizes such as a minimum column width, an image height or a maximum text width have no token. Keep them, but write them in `rem` instead of `px`, so they scale with the font size the user sets (`240px` → `15rem`). Add a short comment that the value is a design decision. Don't map them to spacing tokens: those are for distances, not for sizes of elements.
