import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,L as n,R as r,d as i,f as a,p as o,s}from"./iframe-B5JXdRxf.js";import{a as c,n as l,r as u,t as d}from"./density.example.stories-CJmKNn9V.js";import{i as f,n as p,t as m}from"./disabled.example.stories-7AaFMEuD.js";import{i as h,n as g,o as _,r as v,t as y}from"./header.example.stories-BfnjylP1.js";import{n as b,r as x,t as S}from"./open.example.stories-BHLVmke9.js";import{i as C,n as w,t as T}from"./behavior.example.stories-DFpSG-4U.js";import{i as E,n as D,t as O}from"./chevron-position.example.stories-CX43RUSe.js";import{a as k,n as A,r as j,t as M}from"./density.example.stories-B2e3EGYT.js";import{i as N,n as P,t as F}from"./disabled.example.stories-BfrKLP9m.js";import{n as I,r as L,t as R}from"./variant.example.stories-CtxaQXeB.js";import{n as z,t as B}from"./accordion.overview.stories-D-lYG2y5.js";var V;function H(){return(H=e((()=>{V=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var U;function W(){return(W=e((()=>{U="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After      | Description                                                                                                                                                    |\n| ---------- | :----: | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header`   | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌         | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌         | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `disabled` | Disable the component.                                                                                                                                         |\n|            |   🆕   | `text`     | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n"})))()}function G(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,q.jsxs)(q.Fragment,{children:[`
`,(0,q.jsx)(a,{of:B}),`
`,(0,q.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,q.jsx)(i,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,q.jsxs)(t.p,{children:[(0,q.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,q.jsxs)(t.p,{children:[(0,q.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,q.jsx)(`strong`,{children:`Accordion guidelines`}),(0,q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,q.jsxs)(t.p,{children:[`Setup: `,(0,q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/web-components-setup`,rel:`nofollow`,children:`Use the components as Web Components`}),` on the Design System Platform.`]}),`
`,(0,q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,q.jsxs)(t.p,{children:[`Open `,(0,q.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,q.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,q.jsx)(s,{of:I}),`
`,(0,q.jsx)(s,{of:R}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,q.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,q.jsx)(s,{of:T}),`
`,(0,q.jsx)(s,{of:w}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,q.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,q.jsx)(s,{of:O}),`
`,(0,q.jsx)(s,{of:D}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,q.jsx)(s,{of:A}),`
`,(0,q.jsx)(s,{of:j}),`
`,(0,q.jsx)(s,{of:M}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,q.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,q.jsx)(s,{of:P}),`
`,(0,q.jsx)(s,{of:F}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-disabled--docs`,children:`Open the Disabled examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,q.jsx)(s,{of:u}),`
`,(0,q.jsx)(s,{of:d}),`
`,(0,q.jsx)(s,{of:l}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,q.jsx)(s,{of:m}),`
`,(0,q.jsx)(s,{of:p}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,q.jsx)(s,{of:y}),`
`,(0,q.jsx)(s,{of:v}),`
`,(0,q.jsx)(s,{of:g}),`
`,(0,q.jsx)(s,{of:h}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,q.jsx)(s,{of:S}),`
`,(0,q.jsx)(s,{of:b}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,q.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,q.jsx)(i,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `name` | `string` | Set details name for exclusive accordions, see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details#name |\n| `behavior` | `"single" \\| "multiple"` | To allow multiple items open at the same time or only 1 item |\n| `init-open-index` | `number[] \\| string` | The index of items which should be open when loading the accordion. Accepts an array or a JSON string (e.g. `"[0, 2]"`) for HTML attributes. |\n| `variant` | `"divider" \\| "card"` | Defines the display of the accordion and the items: "divider": with a dividing line between the items "card": w/o dividing line, but items are shown in the card variant |\n| `chevron-position` | `"start" \\| "end"` | Position of the chevron that indicates the open state. Default: `end`. |\n| `items` | `DBAccordionItemData[] \\| string` | Alternative to pass in a simple representation of accordion items. Use `header` (properties of `DBAccordionItemHeader`) for the summary content. |'}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,q.jsx)(i,{children:'| Attribute | Type | Description |\n| --- | --- | --- |\n| `default-open` | `string` | Initial state for the accordion item |\n| `name` | `string` | The name attribute gives the name of the element to group it. |\n| `open` | `string` | State for the accordion item. A controlled item has to follow `onToggle`, because the browser also closes it natively, e.g. when a sibling of an accordion with `behavior="single"` opens. |\n| `disabled` | `string` | Keeps the item from being opened by mouse, keyboard, find in page or `initOpenIndex`. The header is skipped in the tab order, but announced as unavailable; the content is inert. An open item (`open` / `defaultOpen`) stays open, and `behavior="single"` can still close it. Explain inside the item or next to the accordion why it isn\'t available. |\n| `headline-plain` | `string` | Title of the accordion-item as plain text |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |'}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,q.jsx)(i,{children:"| Attribute | Type | Description |\n| --- | --- | --- |\n| `icon-leading` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-icon-leading` | `boolean \\| string` | Enables or disables the visibility of the leading icon. For many components this property is optional to reflect Figma properties. |\n| `icon-trailing` | `IconTypes` | Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content. |\n| `show-icon-trailing` | `boolean \\| string` | Enables or disables the visibility of the trailing icon. For many components this property is optional to reflect Figma properties. |\n| `text` | `string` | Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels. |"}),`
`,(0,q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,q.jsx)(i,{children:V.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,q.jsx)(i,{children:U.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,q.jsxs)(t.ul,{children:[`
`,(0,q.jsx)(t.li,{children:(0,q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,q.jsxs)(t.li,{children:[`npm: `,(0,q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/wc-core-components`,rel:`nofollow`,children:`@db-ux/wc-core-components`})]}),`
`,(0,q.jsx)(t.li,{children:(0,q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,q.jsx)(t.li,{children:(0,q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function K(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,q.jsx)(t,{...e,children:(0,q.jsx)(G,{...e})}):G(e)}var q;function J(){return(J=e((()=>{q=t(),n(),o(),z(),L(),C(),E(),k(),N(),c(),f(),_(),x(),H(),W()})))()}J();export{K as default};