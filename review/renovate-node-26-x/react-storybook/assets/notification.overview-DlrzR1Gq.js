import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,R as n,c as r,i,l as a,r as o,u as ee,z as te}from"./iframe-D0KeUWNJ.js";import{i as ne,n as re,t as ie}from"./closeable.example.stories-Ds7Jcoe6.js";import{a as ae,i as s,n as c,r as l}from"./density.example.stories-BF4uQR6i.js";import{a as u,c as d,i as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./examples-variant-docked.example.stories-DYYfWToh.js";import{a as y,c as b,d as x,f as S,h as C,i as w,l as T,n as E,o as D,p as O,r as k,s as A,t as j,u as M}from"./examples-variant-overlay.example.stories-Dak3G3to.js";import{a as N,c as P,i as F,n as I,o as L,r as R,s as z,t as B,u as V}from"./examples-variant-standalone.example.stories-BQaxcOrn.js";import{n as oe,r as H,t as U}from"./link-variant.example.stories-ChucHFvr.js";import{a as W,i as G,n as K,o as q,r as se,s as ce,t as le}from"./semantic.example.stories-auMGqIym.js";import{n as ue,r as de,t as fe}from"./show-headline.example.stories-DjT6Mb6z.js";import{n as pe,r as me,t as he}from"./show-icon.example.stories-Bt71R4ZO.js";import{n as ge,r as _e,t as ve}from"./show-timestamp.example.stories-CNnWrMuI.js";import{i as ye,n as be,r as xe,t as Se}from"./variant.example.stories-DHwC8pGu.js";import{n as Ce,r as we,t as Te}from"./visual.example.stories-CaxX8vcr.js";import{n as J,t as Ee}from"./notification.overview.stories-j35wdkzF.js";var Y;function X(){return(X=e((()=>{Y='## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before             | Status | After             | Description                                                                                             |\n| ------------------ | :----: | ----------------- | ------------------------------------------------------------------------------------------------------- |\n| `cmp-notification` |   🔁   | `db-notification` | `@db-ui/core` 3.x styles the notification as `cmp-notification`. Older docs name it `elm-notification`. |\n\n### data-type ➡ semantic\n\nGeneration 2 set the status colour with `data-type` on the element. It becomes the `semantic` prop (see the table below).\n\n### wrapper ➡ variant\n\nGeneration 2 framed an in-content notification with a wrapping `<section data-variant="hovering">`. Drop the wrapper and use `variant="standalone"`. The default `docked` is meant for global alerts between header and main content.\n\nKeep a visually hidden prefix such as `<em>Information:</em>` unless the text already names the status. The component does not announce its `semantic` as text: `critical` and `warning` both get `role="alert"`, `informational` and `successful` both get `role="status"`, and the icon is hidden from screen readers.\n\n### variant (layout)\n\nThe `variant` prop now controls the layout only. Status colours moved to the `semantic` prop (see below).\n\n| Before | Status | After        | Description                                                       |\n| ------ | :----: | ------------ | ----------------------------------------------------------------- |\n|        |   🆕   | `docked`     | Docked notification, e.g. between header and main content.        |\n|        |   🆕   | `standalone` | Standalone notification, e.g. inside a form for a specific field. |\n|        |   🆕   | `overlay`    | Absolute, floating notification (snackbar style).                 |\n\n### type ➡ semantic\n\nStatus colours are set via the `semantic` prop, not via `variant`.\n\n| Before        | Status | After                      | Description                                              |\n| ------------- | :----: | -------------------------- | -------------------------------------------------------- |\n|               |   🆕   | `semantic="adaptive"`      | Default: change colors based on background               |\n| `error`       |   🔁   | `semantic="critical"`      | \'Red\' colored notification to show error messages        |\n| `informative` |   🔁   | `semantic="informational"` | \'Blue\' colored notification to show information messages |\n| `warning`     |   🔁   | `semantic="warning"`       | \'Yellow\' colored notification to show warning messages   |\n| `success`     |   🔁   | `semantic="successful"`    | \'Green\' colored notification to show success messages    |\n'})))()}function Z(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(a,{of:J}),`
`,(0,Q.jsx)(t.h1,{id:`dbnotification`,children:`DBNotification`}),`
`,(0,Q.jsx)(r,{children:`Notification communicates a brief message about an event, state change, or system feedback without blocking the user. It should be timely, concise, and clearly indicate intent (info, success, warning, error) with predictable dismissal behavior.`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Status:`}),` Stable · `,(0,Q.jsx)(t.strong,{children:`Accessibility review:`}),` done (2023-11-23)`]}),`
`,(0,Q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/notification`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Notification guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(t.p,{children:[`Setup: `,(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/react-setup`,rel:`nofollow`,children:`Add the components to React`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(t.p,{children:[`Open `,(0,Q.jsx)(t.strong,{children:`Show code`}),` below a preview for a snippet you can copy, including the imports. The example pages linked below each group have controls.`]}),`
`,(0,Q.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(i,{of:Se}),`
`,(0,Q.jsx)(i,{of:xe}),`
`,(0,Q.jsx)(i,{of:be}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`closeable`,children:`Closeable`}),`
`,(0,Q.jsx)(i,{of:ie}),`
`,(0,Q.jsx)(i,{of:re}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-closeable--docs`,children:`Open the Closeable examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(i,{of:l}),`
`,(0,Q.jsx)(i,{of:ae}),`
`,(0,Q.jsx)(i,{of:c}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`examples---variantdocked`,children:`Examples - Variant:Docked`}),`
`,(0,Q.jsx)(i,{of:_}),`
`,(0,Q.jsx)(i,{of:f}),`
`,(0,Q.jsx)(i,{of:m}),`
`,(0,Q.jsx)(i,{of:p}),`
`,(0,Q.jsx)(i,{of:g}),`
`,(0,Q.jsx)(i,{of:d}),`
`,(0,Q.jsx)(i,{of:h}),`
`,(0,Q.jsx)(i,{of:u}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-examples-variant-docked--docs`,children:`Open the Examples - Variant:Docked examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`examples---variantoverlay`,children:`Examples - Variant:Overlay`}),`
`,(0,Q.jsx)(i,{of:j}),`
`,(0,Q.jsx)(i,{of:y}),`
`,(0,Q.jsx)(i,{of:b}),`
`,(0,Q.jsx)(i,{of:E}),`
`,(0,Q.jsx)(i,{of:x}),`
`,(0,Q.jsx)(i,{of:T}),`
`,(0,Q.jsx)(i,{of:M}),`
`,(0,Q.jsx)(i,{of:k}),`
`,(0,Q.jsx)(i,{of:D}),`
`,(0,Q.jsx)(i,{of:S}),`
`,(0,Q.jsx)(i,{of:O}),`
`,(0,Q.jsx)(i,{of:w}),`
`,(0,Q.jsx)(i,{of:A}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-examples-variant-overlay--docs`,children:`Open the Examples - Variant:Overlay examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`examples---variantstandalone`,children:`Examples - Variant:Standalone`}),`
`,(0,Q.jsx)(i,{of:B}),`
`,(0,Q.jsx)(i,{of:F}),`
`,(0,Q.jsx)(i,{of:L}),`
`,(0,Q.jsx)(i,{of:I}),`
`,(0,Q.jsx)(i,{of:z}),`
`,(0,Q.jsx)(i,{of:P}),`
`,(0,Q.jsx)(i,{of:R}),`
`,(0,Q.jsx)(i,{of:N}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-examples-variant-standalone--docs`,children:`Open the Examples - Variant:Standalone examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`link-variant`,children:`Link Variant`}),`
`,(0,Q.jsx)(i,{of:U}),`
`,(0,Q.jsx)(i,{of:oe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-link-variant--docs`,children:`Open the Link Variant examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`semantic`,children:`Semantic`}),`
`,(0,Q.jsx)(i,{of:K}),`
`,(0,Q.jsx)(i,{of:G}),`
`,(0,Q.jsx)(i,{of:le}),`
`,(0,Q.jsx)(i,{of:se}),`
`,(0,Q.jsx)(i,{of:W}),`
`,(0,Q.jsx)(i,{of:q}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-semantic--docs`,children:`Open the Semantic examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-headline`,children:`Show Headline`}),`
`,(0,Q.jsx)(i,{of:fe}),`
`,(0,Q.jsx)(i,{of:ue}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-show-headline--docs`,children:`Open the Show Headline examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-icon`,children:`Show Icon`}),`
`,(0,Q.jsx)(i,{of:he}),`
`,(0,Q.jsx)(i,{of:pe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-show-icon--docs`,children:`Open the Show Icon examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-timestamp`,children:`Show Timestamp`}),`
`,(0,Q.jsx)(i,{of:ve}),`
`,(0,Q.jsx)(i,{of:ge}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-show-timestamp--docs`,children:`Open the Show Timestamp examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`visual`,children:`Visual`}),`
`,(0,Q.jsx)(i,{of:Te}),`
`,(0,Q.jsx)(i,{of:Ce}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbnotification-visual--docs`,children:`Open the Visual examples`})}),`
`,(0,Q.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,Q.jsx)(o,{of:J}),`
`,(0,Q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(r,{children:Y.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/notification`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(t.li,{children:[`npm: `,(0,Q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/react-core-components`,rel:`nofollow`,children:`@db-ux/react-core-components`})]}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/notification`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function De(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=te(),t(),ee(),Ee(),ye(),ne(),s(),v(),C(),V(),H(),ce(),de(),me(),_e(),we(),X()})))()}$();export{De as default};