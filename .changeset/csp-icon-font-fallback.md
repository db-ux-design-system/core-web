---
"@db-ux/core-foundations": patch
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(icons): keep the external woff2 as second source of the fallback icon font, so restrictive CSP settings (e.g. no `data:` in `font-src`) no longer block the fallback

- the `icon-font-fallback` font-face lists the base64 font first and `fonts/fallback/icon-font-fallback.woff2` second, the file is copied into the assets of `@db-ux/core-foundations` and `@db-ux/core-components`
- `bundle.css` of both packages now points at that file with its own relative path (`../../assets/` in foundations, `../assets/` in components)
