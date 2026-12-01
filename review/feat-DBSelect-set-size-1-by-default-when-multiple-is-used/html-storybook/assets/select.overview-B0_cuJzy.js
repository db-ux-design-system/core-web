import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as ee,m as n,n as r}from"./blocks-CnVnQM3z.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{i as a,r as te}from"./react-DITjJg24.js";import{n as ne,t as re}from"./select.overview.stories-zW1izH5h.js";import{n as ie,r as o,t as s}from"./variant.example.stories-CLB_2HOR.js";import{i as c,n as l,t as u}from"./content.example.stories-CJ6vPutF.js";import{a as d,n as f,r as p,t as m}from"./density.example.stories-Dg334fIv.js";import{i as h,n as g,t as _}from"./disabled.example.stories-GmXXUmKk.js";import{i as v,n as y,o as b,r as x,t as S}from"./examples-floating-label.example.stories-DEb6ekPm.js";import{i as C,r as w,t as T}from"./examples-show-empty-option.example.stories-k2pjRXAT.js";import{n as E,r as D,t as O}from"./multiple.example.stories-BTi80GHD.js";import{n as k,r as ae,t as A}from"./option-groups.example.stories-BHIOGwYW.js";import{n as j,r as M,t as N}from"./required.example.stories-vrTl3g1Z.js";import{n as P,r as F,t as I}from"./show-label.example.stories-Ci03Ji4t.js";import{n as L,r as R,t as z}from"./show-message.example.stories-CREV-g5p.js";import{n as B,r as V,t as H}from"./show-required-asterisk.example.stories-DyWhl2-6.js";import{n as U,r as W,t as G}from"./state.example.stories-B1Q5RMrG.js";import{i as K,n as q,r as J,t as oe}from"./validation.example.stories-ByaZc7UT.js";var Y;function X(){return(X=e((()=>{Y=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

### class

| Before       | Status | After       | Description |
| ------------ | :----: | ----------- | ----------- |
| \`elm-select\` |   🔁   | \`db-select\` |             |

### select

| Before     | Status | After      | Description                                                                                                     |
| ---------- | :----: | ---------- | --------------------------------------------------------------------------------------------------------------- |
| \`multiple\` |   🔁   | \`multiple\` | Still supported, but the native multi-select is unstyled - prefer \`db-custom-select\` for a styled multi-select. |
| \`size\`     |   ❌   |            | We removed this attribute for now, there are no valid designs for this use case.                                |
`})))()}function Z(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(ee,{of:ne}),`
`,(0,Q.jsx)(n.h1,{id:`dbselect`,children:`DBSelect`}),`
`,(0,Q.jsx)(t,{children:`Select lets users choose one option from a predefined list via a dropdown. It is best when options are mutually exclusive and users don't need to see all choices at once, while still providing clear labeling, guidance, and validation.`}),`
`,(0,Q.jsxs)(n.p,{children:[(0,Q.jsx)(n.strong,{children:`Status:`}),` Stable · `,(0,Q.jsx)(n.strong,{children:`Accessibility review:`}),` done (2023-11-23)`]}),`
`,(0,Q.jsx)(n.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/select`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Select guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(n.p,{children:[`Setup: `,(0,Q.jsx)(n.a,{href:`https://design-system.deutschebahn.com/documentation/learn/html-css-setup`,rel:`nofollow`,children:`Use the components with HTML and CSS`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(n.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(n.p,{children:[`Open `,(0,Q.jsx)(n.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,Q.jsx)(n.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(r,{of:s}),`
`,(0,Q.jsx)(r,{of:ie}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`content`,children:`Content`}),`
`,(0,Q.jsx)(r,{of:u}),`
`,(0,Q.jsx)(r,{of:l}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-content--docs`,children:`Open the Content examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(r,{of:p}),`
`,(0,Q.jsx)(r,{of:m}),`
`,(0,Q.jsx)(r,{of:f}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,Q.jsx)(r,{of:_}),`
`,(0,Q.jsx)(r,{of:g}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-disabled--docs`,children:`Open the Disabled examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`examples-floating-label`,children:`Examples Floating Label`}),`
`,(0,Q.jsx)(r,{of:S}),`
`,(0,Q.jsx)(r,{of:x}),`
`,(0,Q.jsx)(r,{of:y}),`
`,(0,Q.jsx)(r,{of:v}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-examples-floating-label--docs`,children:`Open the Examples Floating Label examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`examples-showemptyoption-property`,children:`Examples showEmptyOption property`}),`
`,(0,Q.jsx)(r,{of:T}),`
`,(0,Q.jsx)(r,{of:C}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-examples-showemptyoption-property--docs`,children:`Open the Examples showEmptyOption property examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`multiple`,children:`Multiple`}),`
`,(0,Q.jsx)(r,{of:O}),`
`,(0,Q.jsx)(r,{of:E}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-multiple--docs`,children:`Open the Multiple examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`option-groups`,children:`Option Groups`}),`
`,(0,Q.jsx)(r,{of:k}),`
`,(0,Q.jsx)(r,{of:A}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-option-groups--docs`,children:`Open the Option Groups examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`required`,children:`Required`}),`
`,(0,Q.jsx)(r,{of:N}),`
`,(0,Q.jsx)(r,{of:j}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-required--docs`,children:`Open the Required examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`show-label`,children:`Show Label`}),`
`,(0,Q.jsx)(r,{of:I}),`
`,(0,Q.jsx)(r,{of:P}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-show-label--docs`,children:`Open the Show Label examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`show-message`,children:`Show Message`}),`
`,(0,Q.jsx)(r,{of:z}),`
`,(0,Q.jsx)(r,{of:L}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-show-message--docs`,children:`Open the Show Message examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`show-required-asterisk`,children:`Show Required Asterisk`}),`
`,(0,Q.jsx)(r,{of:H}),`
`,(0,Q.jsx)(r,{of:B}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-show-required-asterisk--docs`,children:`Open the Show Required Asterisk examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`state`,children:`State`}),`
`,(0,Q.jsx)(r,{of:G}),`
`,(0,Q.jsx)(r,{of:U}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-state--docs`,children:`Open the State examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`validation`,children:`Validation`}),`
`,(0,Q.jsx)(r,{of:oe}),`
`,(0,Q.jsx)(r,{of:q}),`
`,(0,Q.jsx)(r,{of:J}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbselect-validation--docs`,children:`Open the Validation examples`})}),`
`,(0,Q.jsx)(n.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML the component is a `,(0,Q.jsx)(n.code,{children:`<div>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-select`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element. Some options belong on the native control inside it; the column "Element" names it.`]}),`
`,(0,Q.jsx)(t,{children:'| Element | Attribute | Values | Description |\n| --- | --- | --- | --- |\n| `div` | `data-variant` | `"above" \\| "floating"` | Change the variant of the label to float or hidden |\n| `div` | `data-hide-label` | `true` \\| `false` | Inverse of the `showLabel` property. |\n| `div` | `data-hide-asterisk` | `true` \\| `false` | Inverse of the `showRequiredAsterisk` property. |\n| `div` | `data-icon` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `div` | `data-show-icon` | `true` \\| `false` | Enables or disables the visibility of the icon. The default value depends on the component. For many components this property is optional to reflect Figma properties. |\n| `select` | `data-custom-validity` | `"invalid" \\| "valid" \\| "no-validation"` | Marks an input element as invalid (red) / valid (green) / no-validation (grey). Overwrites the :user-valid selector. |'}),`
`,(0,Q.jsx)(n.h2,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,(0,Q.jsxs)(n.p,{children:[`Set them on the component element to adjust its styling, e.g. with the `,(0,Q.jsx)(n.code,{children:`style`}),` attribute.`]}),`
`,(0,Q.jsx)(t,{children:"| Property | Description | Default |\n| --- | --- | --- |\n| `--db-form-component-min-inline-size` | Minimum inline size of the form field, e.g. `20rem`. | `var(--db-sizing-lg)`; DBSelect and DBCustomSelect `var(--db-sizing-xl)`; larger with icons |\n| `--db-label-max-size` | Maximum inline size of the label, e.g. `20rem`. Longer labels are truncated with an ellipsis. | `100%` |"}),`
`,(0,Q.jsx)(n.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(t,{children:Y.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(n.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(n.ul,{children:[`
`,(0,Q.jsx)(n.li,{children:(0,Q.jsx)(n.a,{href:`https://design-system.deutschebahn.com/documentation/components/select`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(n.li,{children:[`npm: `,(0,Q.jsx)(n.a,{href:`https://www.npmjs.com/package/@db-ux/core-components`,rel:`nofollow`,children:`@db-ux/core-components`})]}),`
`,(0,Q.jsx)(n.li,{children:(0,Q.jsx)(n.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/select`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(n.li,{children:(0,Q.jsx)(n.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function se(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=i(),te(),n(),re(),o(),c(),d(),h(),b(),w(),D(),ae(),M(),F(),R(),V(),W(),K(),X()})))()}$();export{se as default};