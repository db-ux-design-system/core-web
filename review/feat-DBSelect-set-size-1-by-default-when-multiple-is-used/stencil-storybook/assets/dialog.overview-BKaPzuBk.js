import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,L as n,R as r,d as i,f as a,p as o,s}from"./iframe-Di6XDA4f.js";import{a as c,n as l,r as u,t as d}from"./backdrop.example.stories-C9FQt8cY.js";import{i as f,n as p,o as m,r as h,t as g}from"./container-size.example.stories-tZ9zIbNs.js";import{a as _,n as v,r as y,t as b}from"./density.example.stories-CfYf4-LY.js";import{a as x,c as S,i as C,n as w,o as T,r as E,s as D,t as O,u as k}from"./examples.example.stories-Cv3SRlpE.js";import{n as A,t as j}from"./dialog.overview.stories-D8dWUYIQ.js";function M(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,P.jsxs)(P.Fragment,{children:[`
`,(0,P.jsx)(a,{of:j}),`
`,(0,P.jsx)(t.h1,{id:`dbdialog`,children:`DBDialog`}),`
`,(0,P.jsx)(i,{children:`The dialog focuses attention on a single task and lets people complete or discard it before moving on.`}),`
`,(0,P.jsxs)(t.p,{children:[(0,P.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,P.jsxs)(t.p,{children:[(0,P.jsx)(t.strong,{children:`Parts:`}),` DBDialogFooter, DBDialogHeader – documented on this page.`]}),`
`,(0,P.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,P.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/dialog/dialog`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,P.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,P.jsx)(`strong`,{children:`Dialog guidelines`}),(0,P.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,P.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,P.jsxs)(t.p,{children:[`Setup: `,(0,P.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/web-components-setup`,rel:`nofollow`,children:`Use the components as Web Components`}),` on the Design System Platform.`]}),`
`,(0,P.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,P.jsxs)(t.p,{children:[`Open `,(0,P.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,P.jsx)(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,(0,P.jsx)(s,{of:d}),`
`,(0,P.jsx)(s,{of:u}),`
`,(0,P.jsx)(s,{of:l}),`
`,(0,P.jsx)(t.p,{children:(0,P.jsx)(t.a,{href:`?path=/docs/components-dbdialog-backdrop--docs`,children:`Open the Backdrop examples`})}),`
`,(0,P.jsx)(t.h3,{id:`container-size`,children:`Container Size`}),`
`,(0,P.jsx)(s,{of:f}),`
`,(0,P.jsx)(s,{of:g}),`
`,(0,P.jsx)(s,{of:h}),`
`,(0,P.jsx)(s,{of:p}),`
`,(0,P.jsx)(t.p,{children:(0,P.jsx)(t.a,{href:`?path=/docs/components-dbdialog-container-size--docs`,children:`Open the Container Size examples`})}),`
`,(0,P.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,P.jsx)(s,{of:y}),`
`,(0,P.jsx)(s,{of:b}),`
`,(0,P.jsx)(s,{of:v}),`
`,(0,P.jsx)(t.p,{children:(0,P.jsx)(t.a,{href:`?path=/docs/components-dbdialog-density--docs`,children:`Open the Density examples`})}),`
`,(0,P.jsx)(t.h3,{id:`examples`,children:`Examples`}),`
`,(0,P.jsx)(s,{of:O}),`
`,(0,P.jsx)(s,{of:E}),`
`,(0,P.jsx)(s,{of:w}),`
`,(0,P.jsx)(s,{of:S}),`
`,(0,P.jsx)(s,{of:x}),`
`,(0,P.jsx)(s,{of:C}),`
`,(0,P.jsx)(s,{of:D}),`
`,(0,P.jsx)(s,{of:T}),`
`,(0,P.jsx)(t.p,{children:(0,P.jsx)(t.a,{href:`?path=/docs/components-dbdialog-examples--docs`,children:`Open the Examples examples`})}),`
`,(0,P.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,P.jsx)(i,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `open` | `boolean \\| string` | The open attribute opens or closes the dialog based on the state. |\n| `backdrop` | `"none" \\| "strong" \\| "weak"` | The backdrop attribute changes the opacity of the backdrop. The backdrop \'none\' will use `dialog.show()` instead of `dialog.showModal()` |\n| `container-size` | `"small" \\| "medium" \\| "large" \\| "full"` | Change the maximum inline size of the dialog. Defaults to `medium`. |'}),`
`,(0,P.jsx)(t.h3,{id:`dbdialogfooter`,children:`DBDialogFooter`}),`
`,(0,P.jsx)(t.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,P.jsx)(t.h3,{id:`dbdialogheader`,children:`DBDialogHeader`}),`
`,(0,P.jsx)(i,{children:"| Attribute | Type | Description |\n| --- | --- | --- |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |\n| `close-button-id` | `string` | The closeButtonId attribute changes the id inside the close button. |\n| `close-button-text` | `string` | The closeButtonText attribute changes the text inside the close button. |"}),`
`,(0,P.jsx)(t.h2,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,(0,P.jsxs)(t.p,{children:[`Set them on the component element to adjust its styling, e.g. with the `,(0,P.jsx)(t.code,{children:`style`}),` attribute.`]}),`
`,(0,P.jsx)(i,{children:"| Property | Description | Default |\n| --- | --- | --- |\n| `--db-dialog-max-width` | Maximum inline size of the dialog, at every `containerSize`, capped by `--db-dialog-viewport-inset`. | depends on `containerSize` |\n| `--db-dialog-min-width` | Minimum inline size of the dialog. | `auto` |\n| `--db-dialog-viewport-inset` | Gap between the dialog and the viewport edges, so a backdrop area stays clickable. `0px` gives an edge-to-edge dialog. The dialog sets its own value, so set it on the dialog itself. | `40px` |"}),`
`,(0,P.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,P.jsxs)(t.ul,{children:[`
`,(0,P.jsx)(t.li,{children:(0,P.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/dialog/dialog`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,P.jsxs)(t.li,{children:[`npm: `,(0,P.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/wc-core-components`,rel:`nofollow`,children:`@db-ux/wc-core-components`})]}),`
`,(0,P.jsx)(t.li,{children:(0,P.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/dialog`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,P.jsx)(t.li,{children:(0,P.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function N(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,P.jsx)(t,{...e,children:(0,P.jsx)(M,{...e})}):M(e)}var P;function F(){return(F=e((()=>{P=t(),n(),o(),A(),c(),m(),_(),k()})))()}F();export{N as default};