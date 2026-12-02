import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as ee,m as n,n as r}from"./blocks-C9Cpgef8.js";import{t as te}from"./jsx-runtime-MKhVqBIO.js";import{i,r as ne}from"./react-DITjJg24.js";import{n as re,t as ie}from"./table.overview.stories-B7FGQqLd.js";import{i as ae,n as oe,r as a,t as o}from"./variant.example.stories-BPMBxzGp.js";import{i as s,n as c,t as l}from"./column-count.example.stories-BMVtm4qu.js";import{i as u,n as d,o as f,r as p,t as m}from"./complex.example.stories-WeRvbpH0.js";import{i as h,n as g,t as _}from"./content.example.stories-BE6oHtC9.js";import{a as v,n as y,r as b,t as x}from"./density.example.stories-DJZwUvIs.js";import{i as S,n as C,o as w,r as T,t as E}from"./divider.example.stories-CpcFKgnq.js";import{i as D,n as O,o as k,r as A,t as j}from"./expandable-row.example.stories-Dusr_dce.js";import{a as M,n as N,r as P,t as F}from"./horizontal-alignment.example.stories-1EIsiU1g.js";import{n as I,r as L,t as R}from"./interactive-row.example.stories-C5YteZIn.js";import{n as z,r as B,t as V}from"./mobile-variant.example.stories-DTJ-aiDn.js";import{a as H,i as U,n as W,r as G,t as K}from"./mobile-variant-list-divider.example.stories-DvG8t05x.js";import{n as q,r as se,t as ce}from"./show-caption.example.stories-CoCgSIWu.js";import{a as le,i as ue,n as de,r as fe,t as pe}from"./size.example.stories-DyC7I-UA.js";import{a as me,c as he,i as ge,l as _e,n as ve,o as ye,r as be,s as xe,t as Se}from"./sticky-header.example.stories-B5LGlYC5.js";import{i as Ce,n as we,r as Te,t as Ee}from"./sub-header-emphasis.example.stories-BzFM9Odj.js";import{n as De,t as Oe}from"./table-in-drawer.example.stories-C5xflDvY.js";import{n as ke,r as Ae,t as je}from"./text.example.stories-DNslNHWu.js";import{i as Me,n as J,r as Ne,t as Pe}from"./vertical-alignment.example.stories-DXrJyBr6.js";import{n as Fe,r as Ie,t as Le}from"./width.example.stories-CyZgJ5Z6.js";var Y;function X(){return(X=e((()=>{Y=`## General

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
`})))()}function Z(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(ee,{of:re}),`
`,(0,Q.jsx)(n.h1,{id:`dbtable`,children:`DBTable`}),`
`,(0,Q.jsxs)(n.p,{children:[(0,Q.jsx)(n.strong,{children:`Status:`}),` Concept`]}),`
`,(0,Q.jsxs)(n.p,{children:[(0,Q.jsx)(n.strong,{children:`Parts:`}),` DBTableBody, DBTableCaption, DBTableDataCell, DBTableFooter, DBTableHead, DBTableHeaderCell, DBTableRow – documented on this page.`]}),`
`,(0,Q.jsx)(n.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/table`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Table guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(n.p,{children:[`Setup: `,(0,Q.jsx)(n.a,{href:`https://design-system.deutschebahn.com/documentation/learn/html-css-setup`,rel:`nofollow`,children:`Use the components with HTML and CSS`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(n.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(n.p,{children:[`Open `,(0,Q.jsx)(n.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,Q.jsx)(n.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(r,{of:o}),`
`,(0,Q.jsx)(r,{of:oe}),`
`,(0,Q.jsx)(r,{of:a}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`column-count`,children:`Column Count`}),`
`,(0,Q.jsx)(r,{of:l}),`
`,(0,Q.jsx)(r,{of:c}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-column-count--docs`,children:`Open the Column Count examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`complex`,children:`Complex`}),`
`,(0,Q.jsx)(r,{of:m}),`
`,(0,Q.jsx)(r,{of:u}),`
`,(0,Q.jsx)(r,{of:p}),`
`,(0,Q.jsx)(r,{of:d}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-complex--docs`,children:`Open the Complex examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`content`,children:`Content`}),`
`,(0,Q.jsx)(r,{of:g}),`
`,(0,Q.jsx)(r,{of:_}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-content--docs`,children:`Open the Content examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(r,{of:y}),`
`,(0,Q.jsx)(r,{of:b}),`
`,(0,Q.jsx)(r,{of:x}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`divider`,children:`Divider`}),`
`,(0,Q.jsx)(r,{of:T}),`
`,(0,Q.jsx)(r,{of:E}),`
`,(0,Q.jsx)(r,{of:C}),`
`,(0,Q.jsx)(r,{of:S}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-divider--docs`,children:`Open the Divider examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`expandable-row`,children:`Expandable Row`}),`
`,(0,Q.jsx)(r,{of:j}),`
`,(0,Q.jsx)(r,{of:D}),`
`,(0,Q.jsx)(r,{of:A}),`
`,(0,Q.jsx)(r,{of:O}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-expandable-row--docs`,children:`Open the Expandable Row examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`horizontal-alignment`,children:`Horizontal Alignment`}),`
`,(0,Q.jsx)(r,{of:N}),`
`,(0,Q.jsx)(r,{of:F}),`
`,(0,Q.jsx)(r,{of:P}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-horizontal-alignment--docs`,children:`Open the Horizontal Alignment examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`interactive-row`,children:`Interactive Row`}),`
`,(0,Q.jsx)(r,{of:R}),`
`,(0,Q.jsx)(r,{of:I}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-interactive-row--docs`,children:`Open the Interactive Row examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`mobile-variant`,children:`Mobile Variant`}),`
`,(0,Q.jsx)(r,{of:V}),`
`,(0,Q.jsx)(r,{of:z}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-mobile-variant--docs`,children:`Open the Mobile Variant examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`mobile-variant-list-divider`,children:`Mobile Variant List Divider`}),`
`,(0,Q.jsx)(r,{of:G}),`
`,(0,Q.jsx)(r,{of:K}),`
`,(0,Q.jsx)(r,{of:W}),`
`,(0,Q.jsx)(r,{of:U}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-mobile-variant-list-divider--docs`,children:`Open the Mobile Variant List Divider examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`showcaption`,children:`ShowCaption`}),`
`,(0,Q.jsx)(r,{of:ce}),`
`,(0,Q.jsx)(r,{of:q}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-showcaption--docs`,children:`Open the ShowCaption examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`size`,children:`Size`}),`
`,(0,Q.jsx)(r,{of:ue}),`
`,(0,Q.jsx)(r,{of:fe}),`
`,(0,Q.jsx)(r,{of:pe}),`
`,(0,Q.jsx)(r,{of:de}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-size--docs`,children:`Open the Size examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`sticky-header`,children:`Sticky Header`}),`
`,(0,Q.jsx)(r,{of:be}),`
`,(0,Q.jsx)(r,{of:ye}),`
`,(0,Q.jsx)(r,{of:Se}),`
`,(0,Q.jsx)(r,{of:ve}),`
`,(0,Q.jsx)(r,{of:ge}),`
`,(0,Q.jsx)(r,{of:me}),`
`,(0,Q.jsx)(r,{of:xe}),`
`,(0,Q.jsx)(r,{of:he}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-sticky-header--docs`,children:`Open the Sticky Header examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`subheaderemphasis`,children:`SubHeaderEmphasis`}),`
`,(0,Q.jsx)(r,{of:Ee}),`
`,(0,Q.jsx)(r,{of:Te}),`
`,(0,Q.jsx)(r,{of:we}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-subheaderemphasis--docs`,children:`Open the SubHeaderEmphasis examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`table-in-drawer`,children:`Table in Drawer`}),`
`,(0,Q.jsx)(r,{of:Oe}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-table-in-drawer--docs`,children:`Open the Table in Drawer examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`text`,children:`Text`}),`
`,(0,Q.jsx)(r,{of:ke}),`
`,(0,Q.jsx)(r,{of:je}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-text--docs`,children:`Open the Text examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`vertical-alignment`,children:`Vertical Alignment`}),`
`,(0,Q.jsx)(r,{of:Ne}),`
`,(0,Q.jsx)(r,{of:Pe}),`
`,(0,Q.jsx)(r,{of:J}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-vertical-alignment--docs`,children:`Open the Vertical Alignment examples`})}),`
`,(0,Q.jsx)(n.h3,{id:`width`,children:`Width`}),`
`,(0,Q.jsx)(r,{of:Fe}),`
`,(0,Q.jsx)(r,{of:Le}),`
`,(0,Q.jsx)(n.p,{children:(0,Q.jsx)(n.a,{href:`?path=/docs/components-dbtable-width--docs`,children:`Open the Width examples`})}),`
`,(0,Q.jsx)(n.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,Q.jsx)(t,{children:'### More than 20 columns\n\nThe table detects up to 20 columns automatically. For wider tables, set the column count with the `--db-table-columns` custom property on `.db-table` or one of its ancestors:\n\n```html index.html\n<!-- 25 equally wide columns -->\n<div class="db-table" style="--db-table-columns: 25">\n	<table>\n		...\n	</table>\n</div>\n```\n\nAll columns share the width from `--db-table-columns-size` (default `1fr`). If the column count changes at runtime, update the custom property with JavaScript:\n\n```js\nconst table = document.querySelector(".db-table");\ntable.style.setProperty("--db-table-columns", columnCount);\n```\n\nFor columns with different widths, use `--db-table-grid-template-columns` instead. It accepts any [`grid-template-columns`](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns) value, e.g. `200px repeat(24, 1fr)`, and takes precedence over `--db-table-columns`.'}),`
`,(0,Q.jsx)(n.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML the component is a `,(0,Q.jsx)(n.code,{children:`<div>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(t,{children:'| Attribute | Values | Description |\n| --- | --- | --- |\n| `style` | `string` |  |\n| `data-width` | `"full" \\| "auto" \\| string` | Width of the component. Auto width based on children size, full width based on parent elements width. |\n| `data-size` | `"x-small" \\| "small" \\| "medium" \\| "large"` | Size of the table rows |\n| `data-divider` | `"none" \\| "both" \\| "horizontal" \\| "vertical"` | Show the divider between the rows and cells |\n| `data-variant` | `"flat" \\| "zebra" \\| "spaced"` | Change the layout of the table spaced: card style table flat: classic table |\n| `data-mobile-variant` | `"table" \\| "list"` | Change the layout of the table on mobile list: list style table: classic table |\n| `data-show-caption` | `true` \\| `false` | Show caption above table default is hidden |\n| `data-sticky-header` | `"none" \\| "both" \\| "horizontal" \\| "vertical"` | Change the header cells to be sticky when scrolling the table |'}),`
`,(0,Q.jsx)(n.h3,{id:`dbtablebody`,children:`DBTableBody`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableBody is a `,(0,Q.jsx)(n.code,{children:`<tbody>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-body`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(n.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,Q.jsx)(n.h3,{id:`dbtablecaption`,children:`DBTableCaption`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableCaption is a `,(0,Q.jsx)(n.code,{children:`<caption>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-caption`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(n.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,Q.jsx)(n.h3,{id:`dbtabledatacell`,children:`DBTableDataCell`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableDataCell is a `,(0,Q.jsx)(n.code,{children:`<td>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-data-cell`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(t,{children:'| Attribute | Values | Description |\n| --- | --- | --- |\n| `data-horizontal-alignment` | `"start" \\| "center" \\| "end"` | Set the horizontal alignment of the cell content. |\n| `data-vertical-alignment` | `"start" \\| "center" \\| "end"` | Set the vertical alignment of the cell content. |\n| `colspan` | `number \\| string` | The **`colSpan`** read-only property of the HTMLTableCellElement interface represents the number of columns this cell must span; this lets the cell occupy space across multiple columns of the table. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/colSpan) |\n| `rowspan` | `number \\| string` | The **`rowSpan`** read-only property of the HTMLTableCellElement interface represents the number of rows this cell must span; this lets the cell occupy space across multiple rows of the table. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/rowSpan) |\n| `headers` | `string` | The **`headers`** property of the HTMLTableCellElement interface contains a list of IDs of th elements that are _headers_ for this specific cell. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/headers) |'}),`
`,(0,Q.jsx)(n.h3,{id:`dbtablefooter`,children:`DBTableFooter`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableFooter is a `,(0,Q.jsx)(n.code,{children:`<tfoot>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-footer`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(n.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,Q.jsx)(n.h3,{id:`dbtablehead`,children:`DBTableHead`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableHead is a `,(0,Q.jsx)(n.code,{children:`<thead>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-head`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(n.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,Q.jsx)(n.h3,{id:`dbtableheadercell`,children:`DBTableHeaderCell`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableHeaderCell is a `,(0,Q.jsx)(n.code,{children:`<th>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-header-cell`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(t,{children:'| Attribute | Values | Description |\n| --- | --- | --- |\n| `data-horizontal-alignment` | `"start" \\| "center" \\| "end"` | Set the horizontal alignment of the cell content. |\n| `data-vertical-alignment` | `"start" \\| "center" \\| "end"` | Set the vertical alignment of the cell content. |\n| `data-no-text` | `true` \\| `false` | Hide the text content of the cell. |\n| `scope` | `"row" \\| "col" \\| "rowgroup" \\| "colgroup"` | The **`scope`** property of the HTMLTableCellElement interface indicates the scope of a th cell. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/scope) |\n| `colspan` | `number \\| string` | The **`colSpan`** read-only property of the HTMLTableCellElement interface represents the number of columns this cell must span; this lets the cell occupy space across multiple columns of the table. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/colSpan) |\n| `rowspan` | `number \\| string` | The **`rowSpan`** read-only property of the HTMLTableCellElement interface represents the number of rows this cell must span; this lets the cell occupy space across multiple rows of the table. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/rowSpan) |\n| `headers` | `string` | The **`headers`** property of the HTMLTableCellElement interface contains a list of IDs of th elements that are _headers_ for this specific cell. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/headers) |\n| `abbr` | `string` | The **`abbr`** property of the HTMLTableCellElement interface indicates an abbreviation associated with the cell. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTableCellElement/abbr) |'}),`
`,(0,Q.jsx)(n.h3,{id:`dbtablerow`,children:`DBTableRow`}),`
`,(0,Q.jsxs)(n.p,{children:[`In HTML DBTableRow is a `,(0,Q.jsx)(n.code,{children:`<tr>`}),` with the class `,(0,Q.jsx)(n.code,{children:`db-table-row`}),`. Options are `,(0,Q.jsx)(n.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,Q.jsx)(t,{children:'| Attribute | Values | Description |\n| --- | --- | --- |\n| `data-interactive` | `true` \\| `false` | If true marks the row as interactive, which checks for child with data-table-row-trigger="true" |\n| `data-sub-header-emphasis` | `"none" \\| "weak" \\| "strong"` | Change styling of row only if it is inside thead |'}),`
`,(0,Q.jsx)(n.h2,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,(0,Q.jsxs)(n.p,{children:[`Set them on the component element to adjust its styling, e.g. with the `,(0,Q.jsx)(n.code,{children:`style`}),` attribute.`]}),`
`,(0,Q.jsx)(t,{children:'| Property | Description | Default |\n| --- | --- | --- |\n| `--db-table-columns` | Number of equally wide columns. Needed for tables with more than 20 columns, which the table cannot detect. Can be set on an ancestor. | detected column count |\n| `--db-table-columns-size` | Width of every column. Without `--db-table-columns`, a single column takes its own size instead: `--db-table-column-size-0` for the first, `--db-table-column-size-1` for the second and so on, e.g. `2fr`. The `columnSizes` property sets them. | `1fr`, `auto` with `width="auto"` |\n| `--db-table-grid-template-columns` | Columns with different widths: any `grid-template-columns` value, e.g. `2fr 1fr 1fr`. Wins over `--db-table-columns`. Not used by `mobileVariant="list"` on small screens, which shows one column. | – |\n| `--db-table-mobile-variant-list-grid-columns` | Columns of a cell with `mobileVariant="list"` on small screens: any `grid-template-columns` value for the header label and the content, e.g. `30% 1fr`. Only applies to cells with a header label. | `40% 1fr` |'}),`
`,(0,Q.jsx)(n.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(t,{children:Y.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(n.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(n.ul,{children:[`
`,(0,Q.jsx)(n.li,{children:(0,Q.jsx)(n.a,{href:`https://design-system.deutschebahn.com/documentation/components/table`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(n.li,{children:[`npm: `,(0,Q.jsx)(n.a,{href:`https://www.npmjs.com/package/@db-ux/core-components`,rel:`nofollow`,children:`@db-ux/core-components`})]}),`
`,(0,Q.jsx)(n.li,{children:(0,Q.jsx)(n.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/table`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(n.li,{children:(0,Q.jsx)(n.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function Re(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=te(),ne(),n(),ie(),ae(),s(),f(),h(),v(),w(),k(),M(),L(),B(),H(),se(),le(),_e(),Ce(),De(),Ae(),Me(),Ie(),X()})))()}$();export{Re as default};