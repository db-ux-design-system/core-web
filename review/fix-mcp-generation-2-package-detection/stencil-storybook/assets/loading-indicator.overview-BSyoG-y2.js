import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,L as ee,R as n,d as r,f as te,p as ne,s as i}from"./iframe-aSm4qXha.js";import{C as re,E as ie,S as ae,_ as oe,a,b as o,c as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n as h,o as g,p as _,r as v,s as y,t as b,u as x,v as S,w as C,x as w,y as T}from"./button.example.stories-MJgBTRR4.js";import{a as E,c as D,d as O,i as k,l as A,n as j,o as M,r as N,s as P,t as F}from"./delay.example.stories-B6Qv1ts1.js";import{a as I,c as L,d as R,i as z,l as B,n as V,o as H,r as U,s as W,t as G}from"./density.example.stories--Htqruf5.js";import{a as K,c as q,i as se,n as ce,o as le,r as ue,t as de}from"./indeterminate.example.stories-D7Oe6mst.js";import{a as fe,i as pe,n as me,r as he,t as ge}from"./overlay.example.stories-DXY79HbH.js";import{a as _e,i as ve,n as ye,t as be}from"./role.example.stories-BNf-JOZX.js";import{a as xe,i as Se,n as Ce,o as J,r as we,s as Te,t as Ee}from"./show-label.example.stories-GzH3ayn7.js";import{a as De,i as Oe,n as ke,o as Ae,r as je,s as Me,t as Ne}from"./show-progress-text.example.stories-CfYmcWx_.js";import{a as Pe,c as Fe,i as Ie,l as Le,n as Re,o as ze,r as Be,s as Ve,t as He,u as Ue}from"./size.example.stories-C5INsxpf.js";import{a as We,c as Ge,d as Ke,f as qe,i as Je,l as Ye,n as Xe,o as Ze,p as Qe,r as $e,s as et,t as tt,u as nt}from"./state.determinate.example.stories-C7W4q6vy.js";import{a as rt,c as it,d as at,f as ot,i as st,l as ct,n as lt,o as ut,p as dt,r as ft,s as pt,t as mt,u as ht}from"./state.example.stories-BZ4zNu72.js";import{n as gt,t as _t}from"./timeout.example.stories-BIOwfjdK.js";import{n as vt,t as yt}from"./loading-indicator.overview.stories-C9Ulk6SH.js";var Y;function X(){return(X=e((()=>{Y='## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before                 | Status | After                  | Description                                                                                                                                                        |\n| ---------------------- | :----: | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| `elm-loadingindicator` |   🔁   | `db-loading-indicator` | Use `variant="circular"` for the former spinner. It is indeterminate by default.                                                                                   |\n| `elm-progress`         |   🔁   | `db-loading-indicator` | Use `variant="bar"` with `indeterminate={false}`, `value` and `max` for determinate progress. `indeterminate` defaults to `true`, which ignores `value` and `max`. |\n\n### announcement\n\nGeneration 2 rendered the spinner as an SVG and needed a separate status text, for example a paragraph with `role="status"`.\n\nThe component is a live region and announces its `label`. Which pattern fits depends on whether the indicator stays in the page:\n\n| Before                        | Status | After                | Description                                                                                                                                                                                                                                                                                                                                                                                                           |\n| ----------------------------- | :----: | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| separate `role="status"` text |   ❌   | `label`              | The indicator stays rendered and changes its `state`, or sits inside a button. Remove the separate text, otherwise it is announced twice.                                                                                                                                                                                                                                                                             |\n| separate `role="status"` text |   🔁   | keep the status text | The indicator is only rendered while loading. A live region that appears together with its text is not announced reliably, and an inactive indicator still shows its track and keeps its label. Keep a `role="status"` element that is always rendered. While loading, place the indicator inside it with `aria-hidden="true"` and a hidden label (`showLabel` set to `false`), and write the status text next to it. |\n\nKeep behavior that the spinner did not provide itself, for example a disabled submit button that prevents a second search.\n'})))()}function Z(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(te,{of:vt}),`
`,(0,Q.jsx)(t.h1,{id:`dbloadingindicator`,children:`DBLoadingIndicator`}),`
`,(0,Q.jsx)(r,{children:`The Loading Indicator provides visual feedback that content or a process is loading. It is available as a circular indicator and as a bar, each in a determinate and an indeterminate variant.`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,Q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/loading-indicator`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`LoadingIndicator guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(t.p,{children:[`Setup: `,(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/web-components-setup`,rel:`nofollow`,children:`Use the components as Web Components`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(t.p,{children:[`Open `,(0,Q.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,Q.jsx)(t.h3,{id:`delay`,children:`Delay`}),`
`,(0,Q.jsx)(i,{of:j}),`
`,(0,Q.jsx)(i,{of:N}),`
`,(0,Q.jsx)(i,{of:F}),`
`,(0,Q.jsx)(i,{of:D}),`
`,(0,Q.jsx)(i,{of:A}),`
`,(0,Q.jsx)(i,{of:P}),`
`,(0,Q.jsx)(i,{of:E}),`
`,(0,Q.jsx)(i,{of:M}),`
`,(0,Q.jsx)(i,{of:k}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-delay--docs`,children:`Open the Delay examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(i,{of:L}),`
`,(0,Q.jsx)(i,{of:B}),`
`,(0,Q.jsx)(i,{of:W}),`
`,(0,Q.jsx)(i,{of:V}),`
`,(0,Q.jsx)(i,{of:U}),`
`,(0,Q.jsx)(i,{of:G}),`
`,(0,Q.jsx)(i,{of:I}),`
`,(0,Q.jsx)(i,{of:H}),`
`,(0,Q.jsx)(i,{of:z}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`examples-button`,children:`Examples: Button`}),`
`,(0,Q.jsx)(i,{of:o}),`
`,(0,Q.jsx)(i,{of:oe}),`
`,(0,Q.jsx)(i,{of:S}),`
`,(0,Q.jsx)(i,{of:T}),`
`,(0,Q.jsx)(i,{of:C}),`
`,(0,Q.jsx)(i,{of:w}),`
`,(0,Q.jsx)(i,{of:ae}),`
`,(0,Q.jsx)(i,{of:re}),`
`,(0,Q.jsx)(i,{of:l}),`
`,(0,Q.jsx)(i,{of:p}),`
`,(0,Q.jsx)(i,{of:x}),`
`,(0,Q.jsx)(i,{of:c}),`
`,(0,Q.jsx)(i,{of:u}),`
`,(0,Q.jsx)(i,{of:_}),`
`,(0,Q.jsx)(i,{of:m}),`
`,(0,Q.jsx)(i,{of:d}),`
`,(0,Q.jsx)(i,{of:f}),`
`,(0,Q.jsx)(i,{of:b}),`
`,(0,Q.jsx)(i,{of:h}),`
`,(0,Q.jsx)(i,{of:v}),`
`,(0,Q.jsx)(i,{of:s}),`
`,(0,Q.jsx)(i,{of:a}),`
`,(0,Q.jsx)(i,{of:g}),`
`,(0,Q.jsx)(i,{of:y}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-examples-button--docs`,children:`Open the Examples: Button examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`examples-timeout`,children:`Examples: Timeout`}),`
`,(0,Q.jsx)(i,{of:_t}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-examples-timeout--docs`,children:`Open the Examples: Timeout examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`indeterminate`,children:`Indeterminate`}),`
`,(0,Q.jsx)(i,{of:ce}),`
`,(0,Q.jsx)(i,{of:ue}),`
`,(0,Q.jsx)(i,{of:de}),`
`,(0,Q.jsx)(i,{of:K}),`
`,(0,Q.jsx)(i,{of:le}),`
`,(0,Q.jsx)(i,{of:se}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-indeterminate--docs`,children:`Open the Indeterminate examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`overlay`,children:`Overlay`}),`
`,(0,Q.jsx)(i,{of:me}),`
`,(0,Q.jsx)(i,{of:he}),`
`,(0,Q.jsx)(i,{of:ge}),`
`,(0,Q.jsx)(i,{of:pe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-overlay--docs`,children:`Open the Overlay examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`role`,children:`Role`}),`
`,(0,Q.jsx)(i,{of:be}),`
`,(0,Q.jsx)(i,{of:_e}),`
`,(0,Q.jsx)(i,{of:ve}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-role--docs`,children:`Open the Role examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-label`,children:`Show Label`}),`
`,(0,Q.jsx)(i,{of:Ce}),`
`,(0,Q.jsx)(i,{of:we}),`
`,(0,Q.jsx)(i,{of:Ee}),`
`,(0,Q.jsx)(i,{of:xe}),`
`,(0,Q.jsx)(i,{of:J}),`
`,(0,Q.jsx)(i,{of:Se}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-show-label--docs`,children:`Open the Show Label examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-progress-text`,children:`Show Progress Text`}),`
`,(0,Q.jsx)(i,{of:ke}),`
`,(0,Q.jsx)(i,{of:je}),`
`,(0,Q.jsx)(i,{of:Ne}),`
`,(0,Q.jsx)(i,{of:De}),`
`,(0,Q.jsx)(i,{of:Ae}),`
`,(0,Q.jsx)(i,{of:Oe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-show-progress-text--docs`,children:`Open the Show Progress Text examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`size`,children:`Size`}),`
`,(0,Q.jsx)(i,{of:Fe}),`
`,(0,Q.jsx)(i,{of:Le}),`
`,(0,Q.jsx)(i,{of:Ve}),`
`,(0,Q.jsx)(i,{of:Re}),`
`,(0,Q.jsx)(i,{of:Be}),`
`,(0,Q.jsx)(i,{of:He}),`
`,(0,Q.jsx)(i,{of:Pe}),`
`,(0,Q.jsx)(i,{of:ze}),`
`,(0,Q.jsx)(i,{of:Ie}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-size--docs`,children:`Open the Size examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`state`,children:`State`}),`
`,(0,Q.jsx)(i,{of:it}),`
`,(0,Q.jsx)(i,{of:ct}),`
`,(0,Q.jsx)(i,{of:pt}),`
`,(0,Q.jsx)(i,{of:lt}),`
`,(0,Q.jsx)(i,{of:ft}),`
`,(0,Q.jsx)(i,{of:mt}),`
`,(0,Q.jsx)(i,{of:at}),`
`,(0,Q.jsx)(i,{of:ot}),`
`,(0,Q.jsx)(i,{of:ht}),`
`,(0,Q.jsx)(i,{of:rt}),`
`,(0,Q.jsx)(i,{of:ut}),`
`,(0,Q.jsx)(i,{of:st}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-state--docs`,children:`Open the State examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`state-determinate`,children:`State: Determinate`}),`
`,(0,Q.jsx)(i,{of:Ge}),`
`,(0,Q.jsx)(i,{of:Ye}),`
`,(0,Q.jsx)(i,{of:et}),`
`,(0,Q.jsx)(i,{of:Xe}),`
`,(0,Q.jsx)(i,{of:$e}),`
`,(0,Q.jsx)(i,{of:tt}),`
`,(0,Q.jsx)(i,{of:Ke}),`
`,(0,Q.jsx)(i,{of:qe}),`
`,(0,Q.jsx)(i,{of:nt}),`
`,(0,Q.jsx)(i,{of:We}),`
`,(0,Q.jsx)(i,{of:Ze}),`
`,(0,Q.jsx)(i,{of:Je}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbloadingindicator-state-determinate--docs`,children:`Open the State: Determinate examples`})}),`
`,(0,Q.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,Q.jsx)(r,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `state` | `"inactive" \\| "active" \\| "successful" \\| "critical" \\| string` | The current loading state. Controls the animation and the announced live-region role. |\n| `auto-disable` | `boolean \\| string` | Disable the parent component (e.g. a DBButton) when loading indicator is inside it |\n| `overlay` | `boolean \\| string` | If enabled the loading indicator is rendered as an overlay covering its positioned parent. |\n| `timeout-active-duration` | `number \\| string` | The timeoutActiveDuration attribute specifies the time in milliseconds before the loading indicator triggers the onTimeout event when the state is "active". Default is 5000ms. |\n| `timeout-duration` | `number \\| string` | The timeoutDuration attribute specifies the time in milliseconds before the loading indicator triggers the onTimeout event. Default is 2000ms. |\n| `indeterminate` | `boolean \\| string` | If enabled the loading indicator shows an ongoing animation without a known completion (spinner/indeterminate progress). Set to false to show a determinate value via value/max. |\n| `value` | `string \\| number` | The current value of the determinate progress (used together with max). |\n| `max` | `number \\| string` | The maximum value of the determinate progress (used together with value). Defaults to 100. |\n| `role` | `\'alert\' \\| \'status\'` | Overrides the automatically derived ARIA live-region role. By default the role is derived from the state ("alert" for critical, otherwise "status"). |\n| `size` | `"small" \\| "medium" \\| \'large\'` | The size attribute changes the font-size and other related sizes of the component. |\n| `variant` | `"bar" \\| "circular"` | The variant changes the visual appearance of the loading indicator between a circular spinner and a horizontal bar. |\n| `orientation` | `"horizontal" \\| "vertical"` | Change the orientation. Defaults to horizontal. |\n| `delay` | `"none" \\| "slow" \\| "fast"` | Add a delay before showing the component |\n| `show-label` | `boolean \\| string` | Enables/disables the visibility of the label |\n| `label` | `string` | The label associated with the progress element. Alternative to passing children. |\n| `progress-text` | `string` | The text describing the current progress (e.g. "42 of 100"), shown next to the indicator. |\n| `show-progress-text` | `boolean \\| string` | Enables/disables the visibility of the progressText |'}),`
`,(0,Q.jsx)(t.h2,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,(0,Q.jsxs)(t.p,{children:[`Set them on the component element to adjust its styling, e.g. with the `,(0,Q.jsx)(t.code,{children:`style`}),` attribute.`]}),`
`,(0,Q.jsx)(r,{children:"| Property | Description | Default |\n| --- | --- | --- |\n| `--db-loading-indicator-percentage` | Progress of a determinate indicator as a fraction between 0 and 1, e.g. `0.42`. Only needed in plain HTML: the framework components set it themselves. | `0` |"}),`
`,(0,Q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(r,{children:Y.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/loading-indicator`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(t.li,{children:[`npm: `,(0,Q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/wc-core-components`,rel:`nofollow`,children:`@db-ux/wc-core-components`})]}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/loading-indicator`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function bt(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=t(),ee(),ne(),yt(),O(),R(),ie(),gt(),q(),fe(),ye(),Te(),Me(),Ue(),dt(),Qe(),X()})))()}$();export{bt as default};