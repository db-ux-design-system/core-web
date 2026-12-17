import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,L as ee,R as n,d as r,f as te,p as ne,s as i}from"./iframe-DiXVb5AG.js";import{a as re,i as ie,l as ae,n as a,o,r as s,s as c,t as l}from"./behavior.example.stories-BZ9aCzna.js";import{i as u,n as d,t as f}from"./checked.example.stories-CDloSxyi.js";import{a as p,n as m,r as h,t as g}from"./density.example.stories-KAT_8Z6N.js";import{i as _,n as v,t as y}from"./disabled.example.stories-B0Dztw8T.js";import{i as b,n as x,t as S}from"./emphasis.example.stories-MF98ct_v.js";import{a as C,i as w,n as T,r as E,s as D,t as O}from"./example-strong.example.stories-NCBy2MTV.js";import{n as k,r as A,t as j}from"./no-text.example.stories-pcvPZfzy.js";import{n as M,r as N,t as P}from"./overflow.example.stories-BbkX9g9h.js";import{i as F,n as I,r as L,t as R}from"./remove-button-tooltip.example.stories-B23C2BgO.js";import{a as z,c as B,d as oe,f as V,i as H,l as U,n as W,o as G,p as K,r as q,s as se,t as ce,u as le}from"./semantic.example.stories-BFUUM9i1.js";import{n as ue,r as de,t as fe}from"./show-check-state.example.stories-BRt_qrF3.js";import{n as pe,r as me,t as he}from"./show-icon.example.stories-CHiSypDA.js";import{n as ge,r as _e,t as ve}from"./show-slot.example.stories-Bwmna0Zc.js";import{n as J,t as ye}from"./tag.overview.stories-Df3Rr5v8.js";var Y;function X(){return(X=e((()=>{Y=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

### tag vs. chip

We simplified the components by reducing the amount from tag + chip to only tag.

You can use different types of tags by adding another component into it:

\`\`\`html
<db-tag><db-button>Tag as Button</db-button></db-tag>
<db-tag><db-link>Tag as Link</db-link></db-tag>
<db-tag><db-checkbox>Tag as Checkbox</db-checkbox></db-tag>
<db-tag><db-radio>Tag as Radio</db-radio></db-tag>
<db-tag>Static Tag</db-tag>
\`\`\`

### class

| Before    | Status | After    | Description |
| --------- | :----: | -------- | ----------- |
| \`elm-tag\` |   🔁   | \`db-tag\` |             |

### sizes

| Before  | Status | After | Description                                                                                                                                     |
| ------- | :----: | :---: | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| \`small\` |   ❌   |  ❌   | We removed small tags because of density. But you can use the \`emphasis\` property with value \`strong\` to emphasize a tag for a differentiation. |

### variants ➡ semantic

Status colours are set via the \`semantic\` prop.

| Before        | Status | After                      | Description                                      |
| ------------- | :----: | -------------------------- | ------------------------------------------------ |
| \`poi-*\`       |   ❌   | ❌                         | We removed all point of interest colors for now. |
| \`track\`       |   ❌   | ❌                         | We removed track for now.                        |
| \`error\`       |   🔁   | \`semantic="critical"\`      |                                                  |
| \`informative\` |   🔁   | \`semantic="informational"\` |                                                  |
| \`success\`     |   🔁   | \`semantic="successful"\`    |                                                  |

### icons

| Before      | Status | After | Description                                                    |
| ----------- | :----: | ----- | -------------------------------------------------------------- |
| \`iconAfter\` |   ❌   | ❌    | not valid anymore, for tags only icons before text are allowed |
`})))()}function Z(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(te,{of:J}),`
`,(0,Q.jsx)(t.h1,{id:`dbtag`,children:`DBTag`}),`
`,(0,Q.jsx)(r,{children:`Tag is a compact label used to categorize, highlight attributes, or represent selections. It can be static for display or interactive for filtering and selection, with optional removal where appropriate.`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Status:`}),` Stable · `,(0,Q.jsx)(t.strong,{children:`Accessibility review:`}),` done (2025-02-28)`]}),`
`,(0,Q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/tag`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Tag guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(t.p,{children:[`Setup: `,(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/web-components-setup`,rel:`nofollow`,children:`Use the components as Web Components`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(t.p,{children:[`Open `,(0,Q.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,Q.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,Q.jsx)(i,{of:l}),`
`,(0,Q.jsx)(i,{of:c}),`
`,(0,Q.jsx)(i,{of:a}),`
`,(0,Q.jsx)(i,{of:ie}),`
`,(0,Q.jsx)(i,{of:s}),`
`,(0,Q.jsx)(i,{of:re}),`
`,(0,Q.jsx)(i,{of:o}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`checked`,children:`Checked`}),`
`,(0,Q.jsx)(i,{of:f}),`
`,(0,Q.jsx)(i,{of:d}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-checked--docs`,children:`Open the Checked examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(i,{of:h}),`
`,(0,Q.jsx)(i,{of:g}),`
`,(0,Q.jsx)(i,{of:m}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,Q.jsx)(i,{of:y}),`
`,(0,Q.jsx)(i,{of:v}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-disabled--docs`,children:`Open the Disabled examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`emphasis`,children:`Emphasis`}),`
`,(0,Q.jsx)(i,{of:S}),`
`,(0,Q.jsx)(i,{of:x}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-emphasis--docs`,children:`Open the Emphasis examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`example-strong`,children:`Example Strong`}),`
`,(0,Q.jsx)(i,{of:O}),`
`,(0,Q.jsx)(i,{of:E}),`
`,(0,Q.jsx)(i,{of:T}),`
`,(0,Q.jsx)(i,{of:w}),`
`,(0,Q.jsx)(i,{of:C}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-example-strong--docs`,children:`Open the Example Strong examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`no-text`,children:`No Text`}),`
`,(0,Q.jsx)(i,{of:j}),`
`,(0,Q.jsx)(i,{of:k}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-no-text--docs`,children:`Open the No Text examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`overflow`,children:`Overflow`}),`
`,(0,Q.jsx)(i,{of:P}),`
`,(0,Q.jsx)(i,{of:M}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-overflow--docs`,children:`Open the Overflow examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`remove-button-tooltip`,children:`Remove Button Tooltip`}),`
`,(0,Q.jsx)(i,{of:R}),`
`,(0,Q.jsx)(i,{of:I}),`
`,(0,Q.jsx)(i,{of:L}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-remove-button-tooltip--docs`,children:`Open the Remove Button Tooltip examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`semantic`,children:`Semantic`}),`
`,(0,Q.jsx)(i,{of:H}),`
`,(0,Q.jsx)(i,{of:W}),`
`,(0,Q.jsx)(i,{of:z}),`
`,(0,Q.jsx)(i,{of:se}),`
`,(0,Q.jsx)(i,{of:U}),`
`,(0,Q.jsx)(i,{of:oe}),`
`,(0,Q.jsx)(i,{of:ce}),`
`,(0,Q.jsx)(i,{of:q}),`
`,(0,Q.jsx)(i,{of:G}),`
`,(0,Q.jsx)(i,{of:B}),`
`,(0,Q.jsx)(i,{of:le}),`
`,(0,Q.jsx)(i,{of:V}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-semantic--docs`,children:`Open the Semantic examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-check-state`,children:`Show Check State`}),`
`,(0,Q.jsx)(i,{of:fe}),`
`,(0,Q.jsx)(i,{of:ue}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-show-check-state--docs`,children:`Open the Show Check State examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-icon`,children:`Show Icon`}),`
`,(0,Q.jsx)(i,{of:he}),`
`,(0,Q.jsx)(i,{of:pe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-show-icon--docs`,children:`Open the Show Icon examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`show-slot`,children:`Show Slot`}),`
`,(0,Q.jsx)(i,{of:ve}),`
`,(0,Q.jsx)(i,{of:ge}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtag-show-slot--docs`,children:`Open the Show Slot examples`})}),`
`,(0,Q.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,Q.jsx)(r,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `remove-button` | `string` | Text of the remove button, shown with `behavior="removable"`. Used as its accessible name and as the text of its tooltip. Default: `Remove`. |\n| `semantic` | `"adaptive" \\| "neutral" \\| "critical" \\| "informational" \\| "warning" \\| "successful"` | The semantic defines the default variants for most components. |\n| `emphasis` | `"weak" \\| "strong"` | The emphasis attribute divides in between a weak or strong importance. |\n| `icon` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-check-state` | `boolean \\| string` | Enable/Disable icon for checkbox/radio inside tag. |\n| `show-icon` | `boolean \\| string` | Enables or disables the visibility of the icon. The default value depends on the component. For many components this property is optional to reflect Figma properties. |\n| `no-text` | `boolean \\| string` | Define the text next to the icon specified via the icon Property to get hidden. |\n| `overflow` | `boolean \\| string` | The overflow attribute sets a max-width and longer text will be dotted. |\n| `text` | `string` | Alternative for children to set content as property. |\n| `behavior` | `"static" \\| "removable" \\| string` | Defines the behavior of the component: - static: default behavior without remove button - removable: add a remove button at the end of the tag |'}),`
`,(0,Q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(r,{children:Y.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/tag`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(t.li,{children:[`npm: `,(0,Q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/wc-core-components`,rel:`nofollow`,children:`@db-ux/wc-core-components`})]}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/tag`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function be(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=t(),ee(),ne(),ye(),ae(),u(),p(),_(),b(),D(),A(),N(),F(),K(),de(),me(),_e(),X()})))()}$();export{be as default};