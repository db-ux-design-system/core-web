import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{h as n,l as r,n as i,r as a,u as ee}from"./blocks-BmiftM75.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as te}from"./react-DITjJg24.js";import{C as ne,T as re,_ as ie,r as ae,w as oe}from"./utils-u-Vdavx5.js";import{a as se,c as ce,d as le,f as ue,i as de,l as c,m as l,o as u,p as d,r as f,s as p,u as m}from"./table-D0v5Y6bD.js";import{i as h,n as g,t as _}from"./column-count.example.stories-BMVtm4qu.js";import{i as v,n as y,o as b,r as x,t as S}from"./complex.example.stories-D2d7CuMZ.js";import{i as C,n as w,t as T}from"./content.example.stories-BE6oHtC9.js";import{a as E,n as D,r as O,t as k}from"./density.example.stories-DJZwUvIs.js";import{i as A,n as j,o as M,r as N,t as P}from"./divider.example.stories-CpcFKgnq.js";import{i as F,n as I,o as L,r as R,t as z}from"./expandable-row.example.stories-CMFrWqpd.js";import{a as B,n as V,r as H,t as fe}from"./horizontal-alignment.example.stories-1EIsiU1g.js";import{n as pe,r as me,t as he}from"./interactive-row.example.stories-C3nPqjJN.js";import{a as ge,i as _e,n as ve,r as ye,t as be}from"./mobile-variant-list-divider.example.stories-DvG8t05x.js";import{n as xe,r as Se,t as Ce}from"./mobile-variant.example.stories-DTJ-aiDn.js";import{n as we,r as Te,t as Ee}from"./show-caption.example.stories-CoCgSIWu.js";import{a as De,i as Oe,n as ke,r as Ae,t as je}from"./size.example.stories-DyC7I-UA.js";import{a as Me,c as Ne,i as Pe,l as Fe,n as Ie,o as Le,r as Re,s as ze,t as Be}from"./sticky-header.example.stories-B5LGlYC5.js";import{i as Ve,n as He,r as Ue,t as We}from"./sub-header-emphasis.example.stories-BzFM9Odj.js";import{n as Ge,t as Ke}from"./table-in-drawer.example.stories-CKE2suzr.js";import{n as qe,r as Je,t as Ye}from"./text.example.stories-DNslNHWu.js";import{i as Xe,n as Ze,r as Qe,t as $e}from"./variant.example.stories-Nif7KfWU.js";import{i as et,n as tt,r as nt,t as rt}from"./vertical-alignment.example.stories-DXrJyBr6.js";import{n as it,r as U,t as at}from"./width.example.stories-CyZgJ5Z6.js";import{n as W,t as ot}from"./table.overview.stories-tcL9Hrku.js";function st(e,t){let n=(0,G.useRef)(null);return(0,K.jsx)(`caption`,{ref:t||n,...ne(e,[`data-icon-variant`,`data-icon-variant-before`,`data-icon-variant-after`,`data-icon-weight`,`data-icon-weight-before`,`data-icon-weight-after`,`data-interactive`,`data-force-mobile`,`data-color`,`data-container-color`,`data-bg-color`,`data-on-bg-color`,`data-color-scheme`,`data-font-size`,`data-headline-size`,`data-divider`,`data-focus`,`data-font`,`data-density`]),id:e.id??e.propOverrides?.id,...oe(e,[`data-icon-variant`,`data-icon-variant-before`,`data-icon-variant-after`,`data-icon-weight`,`data-icon-weight-before`,`data-icon-weight-after`,`data-interactive`,`data-force-mobile`,`data-color`,`data-container-color`,`data-bg-color`,`data-on-bg-color`,`data-color-scheme`,`data-font-size`,`data-headline-size`,`data-divider`,`data-focus`,`data-font`,`data-density`]),className:ae(`db-table-caption`,e.className),children:e.children})}var G,K,q;function J(){return(J=e((()=>{t(),re(),G=t(),ie(),K=o(),q=(0,G.forwardRef)(st),q.__docgenInfo={description:``,methods:[],displayName:`DBTableCaption`,props:{children:{required:!1,tsType:{name:`any`},description:`default slot`},className:{required:!1,tsType:{name:`string`},description:`React specific for adding className to the component.`},class:{required:!1,tsType:{name:`union`,raw:`string | any`,elements:[{name:`string`},{name:`any`}]},description:`Workaround for TypeScript using class for all components.`},id:{required:!1,tsType:{name:`string`},description:`[ID](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id) of the component, generated automatically for some components as a fallback if unset.`},autofocus:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`Before using please check for the [accessibility concerns](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus#accessibility_concerns)`},propOverrides:{required:!1,tsType:{name:`Pick`,elements:[{name:`GlobalProps`},{name:`literal`,value:`'id'`}],raw:`Pick<GlobalProps, 'id'>`},description:`Allows overriding specific props on nested elements or internal component structure. Currently only supports propOverrides.id`}}}})))()}var Y;function X(){return(X=e((()=>{Y=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

### class

| Before      | Status | After      | Description                                                                                               |
| ----------- | :----: | ---------- | --------------------------------------------------------------------------------------------------------- |
| \`elm-table\` |   🔁   | \`db-table\` | The table component has been redesigned with new sub-components for header, body, footer, rows, and cells |

## DB UI Elements ➡ DB UX Design System Core components

### class

| Before     | Status | After      | Description                                                                                                                                                                                                          |
| ---------- | :----: | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`db-table\` |   🔁   | \`db-table\` | The table component has been restructured with dedicated sub-components (\`db-table-head\`, \`db-table-body\`, \`db-table-footer\`, \`db-table-row\`, \`db-table-header-cell\`, \`db-table-data-cell\`) for better composability |
`})))()}function Z(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(ee,{of:W}),`
`,(0,Q.jsx)(t.h1,{id:`dbtable`,children:`DBTable`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Status:`}),` Concept`]}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Parts:`}),` DBTableBody, DBTableCaption, DBTableDataCell, DBTableFooter, DBTableHead, DBTableHeaderCell, DBTableRow – documented on this page.`]}),`
`,(0,Q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/table`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Table guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(t.p,{children:[`Setup: `,(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/react-setup`,rel:`nofollow`,children:`Add the components to React`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(t.p,{children:[`Open `,(0,Q.jsx)(t.strong,{children:`Show code`}),` below a preview for a snippet you can copy, including the imports. The example pages linked below each group have controls.`]}),`
`,(0,Q.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(a,{of:$e}),`
`,(0,Q.jsx)(a,{of:Ze}),`
`,(0,Q.jsx)(a,{of:Qe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`column-count`,children:`Column Count`}),`
`,(0,Q.jsx)(a,{of:_}),`
`,(0,Q.jsx)(a,{of:g}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-column-count--docs`,children:`Open the Column Count examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`complex`,children:`Complex`}),`
`,(0,Q.jsx)(a,{of:S}),`
`,(0,Q.jsx)(a,{of:v}),`
`,(0,Q.jsx)(a,{of:x}),`
`,(0,Q.jsx)(a,{of:y}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-complex--docs`,children:`Open the Complex examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`content`,children:`Content`}),`
`,(0,Q.jsx)(a,{of:w}),`
`,(0,Q.jsx)(a,{of:T}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-content--docs`,children:`Open the Content examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(a,{of:D}),`
`,(0,Q.jsx)(a,{of:O}),`
`,(0,Q.jsx)(a,{of:k}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`divider`,children:`Divider`}),`
`,(0,Q.jsx)(a,{of:N}),`
`,(0,Q.jsx)(a,{of:P}),`
`,(0,Q.jsx)(a,{of:j}),`
`,(0,Q.jsx)(a,{of:A}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-divider--docs`,children:`Open the Divider examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`expandable-row`,children:`Expandable Row`}),`
`,(0,Q.jsx)(a,{of:z}),`
`,(0,Q.jsx)(a,{of:F}),`
`,(0,Q.jsx)(a,{of:R}),`
`,(0,Q.jsx)(a,{of:I}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-expandable-row--docs`,children:`Open the Expandable Row examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`horizontal-alignment`,children:`Horizontal Alignment`}),`
`,(0,Q.jsx)(a,{of:V}),`
`,(0,Q.jsx)(a,{of:fe}),`
`,(0,Q.jsx)(a,{of:H}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-horizontal-alignment--docs`,children:`Open the Horizontal Alignment examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`interactive-row`,children:`Interactive Row`}),`
`,(0,Q.jsx)(a,{of:he}),`
`,(0,Q.jsx)(a,{of:pe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-interactive-row--docs`,children:`Open the Interactive Row examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`mobile-variant`,children:`Mobile Variant`}),`
`,(0,Q.jsx)(a,{of:Ce}),`
`,(0,Q.jsx)(a,{of:xe}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-mobile-variant--docs`,children:`Open the Mobile Variant examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`mobile-variant-list-divider`,children:`Mobile Variant List Divider`}),`
`,(0,Q.jsx)(a,{of:ye}),`
`,(0,Q.jsx)(a,{of:be}),`
`,(0,Q.jsx)(a,{of:ve}),`
`,(0,Q.jsx)(a,{of:_e}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-mobile-variant-list-divider--docs`,children:`Open the Mobile Variant List Divider examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`showcaption`,children:`ShowCaption`}),`
`,(0,Q.jsx)(a,{of:Ee}),`
`,(0,Q.jsx)(a,{of:we}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-showcaption--docs`,children:`Open the ShowCaption examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`size`,children:`Size`}),`
`,(0,Q.jsx)(a,{of:Oe}),`
`,(0,Q.jsx)(a,{of:Ae}),`
`,(0,Q.jsx)(a,{of:je}),`
`,(0,Q.jsx)(a,{of:ke}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-size--docs`,children:`Open the Size examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`sticky-header`,children:`Sticky Header`}),`
`,(0,Q.jsx)(a,{of:Re}),`
`,(0,Q.jsx)(a,{of:Le}),`
`,(0,Q.jsx)(a,{of:Be}),`
`,(0,Q.jsx)(a,{of:Ie}),`
`,(0,Q.jsx)(a,{of:Pe}),`
`,(0,Q.jsx)(a,{of:Me}),`
`,(0,Q.jsx)(a,{of:ze}),`
`,(0,Q.jsx)(a,{of:Ne}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-sticky-header--docs`,children:`Open the Sticky Header examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`subheaderemphasis`,children:`SubHeaderEmphasis`}),`
`,(0,Q.jsx)(a,{of:We}),`
`,(0,Q.jsx)(a,{of:Ue}),`
`,(0,Q.jsx)(a,{of:He}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-subheaderemphasis--docs`,children:`Open the SubHeaderEmphasis examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`table-in-drawer`,children:`Table in Drawer`}),`
`,(0,Q.jsx)(a,{of:Ke}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-table-in-drawer--docs`,children:`Open the Table in Drawer examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`text`,children:`Text`}),`
`,(0,Q.jsx)(a,{of:qe}),`
`,(0,Q.jsx)(a,{of:Ye}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-text--docs`,children:`Open the Text examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`vertical-alignment`,children:`Vertical Alignment`}),`
`,(0,Q.jsx)(a,{of:nt}),`
`,(0,Q.jsx)(a,{of:rt}),`
`,(0,Q.jsx)(a,{of:tt}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-vertical-alignment--docs`,children:`Open the Vertical Alignment examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`width`,children:`Width`}),`
`,(0,Q.jsx)(a,{of:it}),`
`,(0,Q.jsx)(a,{of:at}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbtable-width--docs`,children:`Open the Width examples`})}),`
`,(0,Q.jsx)(t.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,Q.jsx)(r,{children:'### More than 20 columns\n\nThe table detects up to 20 columns automatically. For wider tables, set the column count with `--db-table-columns` on an ancestor of `DBTable`:\n\n```tsx App.tsx\n<div style={{ "--db-table-columns": columnCount } as React.CSSProperties}>\n	<DBTable data={data} />\n</div>\n```'}),`
`,(0,Q.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,Q.jsx)(i,{of:W}),`
`,(0,Q.jsx)(t.h3,{id:`dbtablebody`,children:`DBTableBody`}),`
`,(0,Q.jsx)(i,{of:p}),`
`,(0,Q.jsx)(t.h3,{id:`dbtablecaption`,children:`DBTableCaption`}),`
`,(0,Q.jsx)(i,{of:q}),`
`,(0,Q.jsx)(t.h3,{id:`dbtabledatacell`,children:`DBTableDataCell`}),`
`,(0,Q.jsx)(i,{of:d}),`
`,(0,Q.jsx)(t.h3,{id:`dbtablefooter`,children:`DBTableFooter`}),`
`,(0,Q.jsx)(i,{of:se}),`
`,(0,Q.jsx)(t.h3,{id:`dbtablehead`,children:`DBTableHead`}),`
`,(0,Q.jsx)(i,{of:f}),`
`,(0,Q.jsx)(t.h3,{id:`dbtableheadercell`,children:`DBTableHeaderCell`}),`
`,(0,Q.jsx)(i,{of:le}),`
`,(0,Q.jsx)(t.h3,{id:`dbtablerow`,children:`DBTableRow`}),`
`,(0,Q.jsx)(i,{of:c}),`
`,(0,Q.jsx)(t.h2,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,(0,Q.jsxs)(t.p,{children:[`Set them on the component element to adjust its styling, e.g. with the `,(0,Q.jsx)(t.code,{children:`style`}),` attribute.`]}),`
`,(0,Q.jsx)(r,{children:'| Property | Description | Default |\n| --- | --- | --- |\n| `--db-table-columns` | Number of equally wide columns. Needed for tables with more than 20 columns, which the table cannot detect. Can be set on an ancestor. | detected column count |\n| `--db-table-columns-size` | Width of every column. Without `--db-table-columns`, a single column takes its own size instead: `--db-table-column-size-0` for the first, `--db-table-column-size-1` for the second and so on, e.g. `2fr`. The `columnSizes` property sets them. | `1fr`, `auto` with `width="auto"` |\n| `--db-table-grid-template-columns` | Columns with different widths: any `grid-template-columns` value, e.g. `2fr 1fr 1fr`. Wins over `--db-table-columns`. Not used by `mobileVariant="list"` on small screens, which shows one column. | – |\n| `--db-table-mobile-variant-list-grid-columns` | Columns of a cell with `mobileVariant="list"` on small screens: any `grid-template-columns` value for the header label and the content, e.g. `30% 1fr`. Only applies to cells with a header label. | `40% 1fr` |'}),`
`,(0,Q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(r,{children:Y.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/table`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(t.li,{children:[`npm: `,(0,Q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/react-core-components`,rel:`nofollow`,children:`@db-ux/react-core-components`})]}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/table`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function ct(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=o(),te(),n(),ot(),ce(),J(),l(),u(),de(),ue(),m(),Xe(),h(),b(),C(),E(),M(),L(),B(),me(),Se(),ge(),Te(),De(),Fe(),Ve(),Ge(),Je(),et(),U(),X()})))()}$();export{ct as default};