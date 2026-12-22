---
"@db-ux/core-components": minor
"@db-ux/ngx-core-components": minor
"@db-ux/react-core-components": minor
"@db-ux/wc-core-components": minor
"@db-ux/v-core-components": minor
---

perf(styles): ship the compiled CSS with native CSS nesting instead of long comma separated selector lists

- `build/styles/bundle.css` shrinks from about 1.20 MB to 0.97 MB (gzip 80.9 KB to 76.0 KB); `index.css`, `rollup.css`, `webpack.css`, `relative.css` and `absolute.css` shrink alike
- the per-component files in `build/components/` stay unminified and readable, they use native CSS nesting as well (all 86 files together: 2.01 MB to 1.73 MB)
- specificity and cascade order of every selector are unchanged, only the notation differs
- tools that read the CSS as flat rules (e.g. own PostCSS plugins, CSS-in-JS extraction, or regex based post-processing) need to support CSS nesting
