import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,L as n,R as r,d as i,f as a,p as o,s}from"./iframe-MyX1yvHH.js";import{a as c,n as l,r as u,t as d}from"./density.example.stories-DtSF9Bmb.js";import{i as f,n as p,t as m}from"./disabled.example.stories-D3alpt_H.js";import{i as h,n as g,o as _,r as v,t as y}from"./header.example.stories-Bu5BrI9L.js";import{n as b,r as x,t as S}from"./open.example.stories-BiWsAbVj.js";import{i as C,n as w,t as T}from"./behavior.example.stories-Bsl6A0SZ.js";import{i as E,n as D,t as O}from"./chevron-position.example.stories-C3p0vmyy.js";import{a as k,n as A,r as j,t as M}from"./density.example.stories-3mIQoP_a.js";import{n as N,r as P,t as F}from"./variant.example.stories-f2W2jwfB.js";import{n as I,t as L}from"./accordion.overview.stories-CeXjYAHk.js";var R;function z(){return(z=e((()=>{R=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var B;function V(){return(V=e((()=>{B="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After    | Description                                                                                                                                                    |\n| ---------- | :----: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header` | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌       | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌       | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `text`   | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n\nThere is no disabled state: `disabled` is deprecated, because `<summary>` has no native disabled state. Don't render content that is not available, or explain inside the item why it isn't.\n"})))()}function H(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,W.jsxs)(W.Fragment,{children:[`
`,(0,W.jsx)(a,{of:L}),`
`,(0,W.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,W.jsx)(i,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,W.jsxs)(t.p,{children:[(0,W.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,W.jsxs)(t.p,{children:[(0,W.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,W.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,W.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,W.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,W.jsx)(`strong`,{children:`Accordion guidelines`}),(0,W.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,W.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,W.jsxs)(t.p,{children:[`Setup: `,(0,W.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/web-components-setup`,rel:`nofollow`,children:`Use the components as Web Components`}),` on the Design System Platform.`]}),`
`,(0,W.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,W.jsxs)(t.p,{children:[`Open `,(0,W.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,W.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,W.jsx)(s,{of:N}),`
`,(0,W.jsx)(s,{of:F}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,W.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,W.jsx)(s,{of:T}),`
`,(0,W.jsx)(s,{of:w}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,W.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,W.jsx)(s,{of:O}),`
`,(0,W.jsx)(s,{of:D}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,W.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,W.jsx)(s,{of:A}),`
`,(0,W.jsx)(s,{of:j}),`
`,(0,W.jsx)(s,{of:M}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,W.jsx)(s,{of:u}),`
`,(0,W.jsx)(s,{of:d}),`
`,(0,W.jsx)(s,{of:l}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,W.jsx)(s,{of:m}),`
`,(0,W.jsx)(s,{of:p}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,W.jsx)(s,{of:y}),`
`,(0,W.jsx)(s,{of:v}),`
`,(0,W.jsx)(s,{of:g}),`
`,(0,W.jsx)(s,{of:h}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,W.jsx)(s,{of:S}),`
`,(0,W.jsx)(s,{of:b}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,W.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,W.jsx)(i,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `name` | `string` | Set details name for exclusive accordions, see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details#name |\n| `behavior` | `"single" \\| "multiple"` | To allow multiple items open at the same time or only 1 item |\n| `init-open-index` | `number[] \\| string` | The index of items which should be open when loading the accordion. Accepts an array or a JSON string (e.g. `"[0, 2]"`) for HTML attributes. |\n| `variant` | `"divider" \\| "card"` | Defines the display of the accordion and the items: "divider": with a dividing line between the items "card": w/o dividing line, but items are shown in the card variant |\n| `chevron-position` | `"start" \\| "end"` | Position of the chevron that indicates the open state. Default: `end`. |\n| `items` | `DBAccordionItemData[] \\| string` | Alternative to pass in a simple representation of accordion items. Use `header` (properties of `DBAccordionItemHeader`) for the summary content. |'}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,W.jsx)(i,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `default-open` | `string` | Initial state for the accordion item |\n| `name` | `string` | The name attribute gives the name of the element to group it. |\n| `open` | `string` | State for the accordion item. A controlled item has to follow `onToggle`, because the browser also closes it natively, e.g. when a sibling of an accordion with `behavior="single"` opens. |\n| `disabled` | `string` | The disabled attribute can be set to keep a user from clicking on the element. |\n| `headline-plain` | `string` | Title of the accordion-item as plain text |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |'}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,W.jsx)(i,{children:"| Attribute | Type | Description |\n| --- | --- | --- |\n| `icon-leading` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-icon-leading` | `boolean \\| string` | Enables or disables the visibility of the leading icon. For many components this property is optional to reflect Figma properties. |\n| `icon-trailing` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-icon-trailing` | `boolean \\| string` | Enables or disables the visibility of the trailing icon. For many components this property is optional to reflect Figma properties. |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |"}),`
`,(0,W.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,W.jsx)(i,{children:R.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,W.jsx)(i,{children:B.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,W.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,W.jsxs)(t.ul,{children:[`
`,(0,W.jsx)(t.li,{children:(0,W.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,W.jsxs)(t.li,{children:[`npm: `,(0,W.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/wc-core-components`,rel:`nofollow`,children:`@db-ux/wc-core-components`})]}),`
`,(0,W.jsx)(t.li,{children:(0,W.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,W.jsx)(t.li,{children:(0,W.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function U(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,W.jsx)(t,{...e,children:(0,W.jsx)(H,{...e})}):H(e)}var W;function G(){return(G=e((()=>{W=t(),n(),o(),I(),P(),C(),E(),k(),c(),f(),_(),x(),z(),V()})))()}G();export{U as default};