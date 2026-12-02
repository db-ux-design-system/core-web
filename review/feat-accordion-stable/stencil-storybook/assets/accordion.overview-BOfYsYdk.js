import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,m as r,n as i}from"./blocks-CSKjrpEc.js";import{s as a}from"./chunk-W22LQPXL-BFH_Bymq.js";import{i as o,r as s}from"./react-DITjJg24.js";import{i as c,n as l,t as u}from"./example.example.stories-CjdDgOma.js";import{a as d,n as f,r as p,t as m}from"./icons.example.stories-C7QtATA-.js";import{n as h,r as g,t as _}from"./slots.example.stories-DnOJ5Jq0.js";import{a as v,n as y,r as b,t as x}from"./density.example.stories-BcHPTatX.js";import{i as S,n as C,t as w}from"./disabled.example.stories-0p3OF4Ee.js";import{a as T,n as E,r as D,t as O}from"./header.example.stories-C77BUTyb.js";import{n as k,r as A,t as j}from"./open.example.stories-B3znghc5.js";import{i as M,n as ee,t as N}from"./behavior.example.stories-xnpdkwzM.js";import{i as P,n as F,t as I}from"./chevron-position.example.stories-DHckk36Z.js";import{a as L,n as R,r as z,t as B}from"./density.example.stories-BGXN3Gpl.js";import{n as V,r as H,t as U}from"./variant.example.stories-BZTR1vlX.js";import{n as W,t as G}from"./accordion.overview.stories-DxIFRtN6.js";var K;function q(){return(q=e((()=>{K=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var J;function Y(){return(Y=e((()=>{J="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After    | Description                                                                                                                                                    |\n| ---------- | :----: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header` | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌       | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌       | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `text`   | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n\nThere is no disabled state: `disabled` is deprecated, because `<summary>` has no native disabled state. Don't render content that is not available, or explain inside the item why it isn't.\n"})))()}function X(e){let r={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(n,{of:G}),`
`,(0,Q.jsx)(r.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,Q.jsx)(t,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,Q.jsxs)(r.p,{children:[(0,Q.jsx)(r.strong,{children:`Status:`}),` Beta`]}),`
`,(0,Q.jsxs)(r.p,{children:[(0,Q.jsx)(r.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,Q.jsx)(r.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Accordion guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(r.p,{children:[`Setup: `,(0,Q.jsx)(r.a,{href:`https://design-system.deutschebahn.com/documentation/learn/web-components-setup`,rel:`nofollow`,children:`Use the components as Web Components`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(r.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(r.p,{children:[`Open `,(0,Q.jsx)(r.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,Q.jsx)(r.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(i,{of:V}),`
`,(0,Q.jsx)(i,{of:U}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,Q.jsx)(i,{of:N}),`
`,(0,Q.jsx)(i,{of:ee}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,Q.jsx)(i,{of:I}),`
`,(0,Q.jsx)(i,{of:F}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(i,{of:R}),`
`,(0,Q.jsx)(i,{of:z}),`
`,(0,Q.jsx)(i,{of:B}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,Q.jsx)(i,{of:b}),`
`,(0,Q.jsx)(i,{of:x}),`
`,(0,Q.jsx)(i,{of:y}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,Q.jsx)(i,{of:w}),`
`,(0,Q.jsx)(i,{of:C}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,Q.jsx)(i,{of:O}),`
`,(0,Q.jsx)(i,{of:D}),`
`,(0,Q.jsx)(i,{of:E}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,Q.jsx)(i,{of:j}),`
`,(0,Q.jsx)(i,{of:k}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitemheader-example`,children:`DBAccordionItemHeader: Example`}),`
`,(0,Q.jsx)(i,{of:u}),`
`,(0,Q.jsx)(i,{of:l}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitemheader-example--docs`,children:`Open the DBAccordionItemHeader: Example examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitemheader-icons`,children:`DBAccordionItemHeader: Icons`}),`
`,(0,Q.jsx)(i,{of:m}),`
`,(0,Q.jsx)(i,{of:p}),`
`,(0,Q.jsx)(i,{of:f}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitemheader-icons--docs`,children:`Open the DBAccordionItemHeader: Icons examples`})}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitemheader-slots`,children:`DBAccordionItemHeader: Slots`}),`
`,(0,Q.jsx)(i,{of:h}),`
`,(0,Q.jsx)(i,{of:_}),`
`,(0,Q.jsx)(r.p,{children:(0,Q.jsx)(r.a,{href:`?path=/docs/components-dbaccordionitemheader-slots--docs`,children:`Open the DBAccordionItemHeader: Slots examples`})}),`
`,(0,Q.jsx)(r.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,Q.jsx)(t,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `name` | `string` | Set details name for exclusive accordions, see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details#name |\n| `behavior` | `"single" \\| "multiple"` | To allow multiple items open at the same time or only 1 item |\n| `init-open-index` | `number[] \\| string` | The index of items which should be open when loading the accordion. Accepts an array or a JSON string (e.g. `"[0, 2]"`) for HTML attributes. |\n| `variant` | `"divider" \\| "card"` | Defines the display of the accordion and the items: "divider": with a dividing line between the items "card": w/o dividing line, but items are shown in the card variant |\n| `chevron-position` | `"start" \\| "end"` | Position of the chevron that indicates the open state. Default: `end`. |\n| `items` | `DBAccordionItemData[] \\| string` | Alternative to pass in a simple representation of accordion items. Use `header` (properties of `DBAccordionItemHeader`) for the summary content. |'}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,Q.jsx)(t,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `default-open` | `string` | Initial state for the accordion item |\n| `name` | `string` | The name attribute gives the name of the element to group it. |\n| `open` | `string` | State for the accordion item. A controlled item has to follow `onToggle`, because the browser also closes it natively, e.g. when a sibling of an accordion with `behavior="single"` opens. |\n| `disabled` | `string` | The disabled attribute can be set to keep a user from clicking on the element. |\n| `headline-plain` | `string` | Title of the accordion-item as plain text |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |'}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,Q.jsx)(t,{children:"| Attribute | Type | Description |\n| --- | --- | --- |\n| `icon-leading` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-icon-leading` | `boolean \\| string` | Enables or disables the visibility of the leading icon. For many components this property is optional to reflect Figma properties. |\n| `icon-trailing` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-icon-trailing` | `boolean \\| string` | Enables or disables the visibility of the trailing icon. For many components this property is optional to reflect Figma properties. |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |"}),`
`,(0,Q.jsx)(r.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(t,{children:K.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(r.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,Q.jsx)(t,{children:J.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,Q.jsx)(r.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(r.ul,{children:[`
`,(0,Q.jsx)(r.li,{children:(0,Q.jsx)(r.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(r.li,{children:[`npm: `,(0,Q.jsx)(r.a,{href:`https://www.npmjs.com/package/@db-ux/wc-core-components`,rel:`nofollow`,children:`@db-ux/wc-core-components`})]}),`
`,(0,Q.jsx)(r.li,{children:(0,Q.jsx)(r.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(r.li,{children:(0,Q.jsx)(r.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function Z(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(X,{...e})}):X(e)}var Q;function $(){return($=e((()=>{Q=a(),s(),r(),W(),H(),M(),P(),L(),v(),S(),T(),A(),c(),d(),g(),q(),Y()})))()}$();export{Z as default};