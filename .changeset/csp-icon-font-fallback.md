---
"@db-ux/core-foundations": patch
"@db-ux/core-components": patch
"@db-ux/ngx-core-components": patch
"@db-ux/react-core-components": patch
"@db-ux/wc-core-components": patch
"@db-ux/v-core-components": patch
---

fix(icons): keep the external woff2 as second source of the fallback icon font, so restrictive CSP settings (e.g. no `data:` in `font-src`) no longer block the fallback
