import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,L as r,c as i,l as a,r as o,s}from"./iframe-CAovD-5x.js";import{n as c,t as l}from"./accordion.overview.stories-CA1JYTkP.js";import{n as u,r as d,t as f}from"./variant.example.stories-BL1xSLam.js";import{i as p,n as m,t as h}from"./behavior.example.stories-DoTfzmLo.js";import{i as g,n as _,t as v}from"./chevron-position.example.stories-AnlmIOUL.js";import{a as y,n as b,r as x,t as S}from"./density.example.stories-B_Pd2vpP.js";import{i as C,n as w,t as T}from"./disabled.example.stories-BrN2qMtE.js";import{a as E,n as D,r as O,t as k}from"./density.example.stories-Dz3mjTgy.js";import{i as A,n as j,t as M}from"./disabled.example.stories-DZNhArsQ.js";import{i as N,n as P,o as F,r as I,t as L}from"./header.example.stories-8uqrEY73.js";import{n as R,r as z,t as B}from"./open.example.stories-BGOFMbHS.js";var V;function H(){return(H=e((()=>{V=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var U;function W(){return(W=e((()=>{U="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After      | Description                                                                                                                                                    |\n| ---------- | :----: | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header`   | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌         | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌         | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `disabled` | Disable the component.                                                                                                                                         |\n|            |   🆕   | `text`     | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n"})))()}function G(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,q.jsxs)(q.Fragment,{children:[`
`,(0,q.jsx)(i,{of:l}),`
`,(0,q.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,q.jsx)(s,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,q.jsxs)(t.p,{children:[(0,q.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,q.jsxs)(t.p,{children:[(0,q.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,q.jsx)(`strong`,{children:`Accordion guidelines`}),(0,q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,q.jsxs)(t.p,{children:[`Setup: `,(0,q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/html-css-setup`,rel:`nofollow`,children:`Use the components with HTML and CSS`}),` on the Design System Platform.`]}),`
`,(0,q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,q.jsxs)(t.p,{children:[`Open `,(0,q.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,q.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,q.jsx)(o,{of:u}),`
`,(0,q.jsx)(o,{of:f}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,q.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,q.jsx)(o,{of:h}),`
`,(0,q.jsx)(o,{of:m}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,q.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,q.jsx)(o,{of:v}),`
`,(0,q.jsx)(o,{of:_}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,q.jsx)(o,{of:b}),`
`,(0,q.jsx)(o,{of:x}),`
`,(0,q.jsx)(o,{of:S}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,q.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,q.jsx)(o,{of:w}),`
`,(0,q.jsx)(o,{of:T}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-disabled--docs`,children:`Open the Disabled examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,q.jsx)(o,{of:O}),`
`,(0,q.jsx)(o,{of:k}),`
`,(0,q.jsx)(o,{of:D}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,q.jsx)(o,{of:M}),`
`,(0,q.jsx)(o,{of:j}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,q.jsx)(o,{of:L}),`
`,(0,q.jsx)(o,{of:I}),`
`,(0,q.jsx)(o,{of:P}),`
`,(0,q.jsx)(o,{of:N}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,q.jsx)(o,{of:B}),`
`,(0,q.jsx)(o,{of:R}),`
`,(0,q.jsx)(t.p,{children:(0,q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,q.jsx)(t.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,q.jsx)(s,{children:`### Use component

The accordion is a list of \`details\` elements. The summary content goes into a \`db-accordion-item-header\`, which only allows phrasing content: no headings and no interactive elements.

\`\`\`html index.html
<!-- index.html -->
...
<body>
	<ul class="db-accordion">
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title 1
						</span>
					</span>
				</summary>
				<div>Content 1</div>
			</details>
		</li>
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title 2
						</span>
					</span>
				</summary>
				<div>Content 2</div>
			</details>
		</li>
	</ul>
</body>
\`\`\`

For \`behavior="single"\`, give all \`details\` of one accordion the same, page-unique \`name\`.`}),`
`,(0,q.jsx)(t.h3,{id:`using-dbaccordionitem`,children:`Using DBAccordionItem`}),`
`,(0,q.jsx)(s,{children:`#### Use component

An accordion item is a list item inside a \`ul.db-accordion\`. The summary content goes into a \`db-accordion-item-header\`, which only allows phrasing content: no headings and no interactive elements.

\`\`\`html index.html
<!-- index.html -->
...
<body>
	<ul class="db-accordion">
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title
						</span>
					</span>
				</summary>
				<div>Content</div>
			</details>
		</li>
	</ul>
</body>
\`\`\``}),`
`,(0,q.jsx)(t.h3,{id:`using-dbaccordionitemheader`,children:`Using DBAccordionItemHeader`}),`
`,(0,q.jsx)(s,{children:`#### Use component

The header is placed inside the \`<summary>\` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

- Icons: \`data-icon\` / \`data-icon-trailing\` on \`db-accordion-item-header-content\`
- Start slot / end slot: place the element before / after \`db-accordion-item-header-content\` inside \`db-accordion-item-header\`
- Chevron in front for all items: \`data-chevron-position="start"\` on \`db-accordion\`

\`\`\`html index.html
<!-- index.html -->
...
<body>
	<ul class="db-accordion" data-chevron-position="start">
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span
							class="db-accordion-item-header-content"
							data-icon="person"
						>
							Title 1
						</span>
					</span>
				</summary>
				<div>Content 1</div>
			</details>
		</li>
		<li class="db-accordion-item">
			<details>
				<summary>
					<span class="db-accordion-item-header">
						<span class="db-accordion-item-header-content">
							Title 2
						</span>
						<!-- end slot -->
						<span class="db-badge">New</span>
					</span>
				</summary>
				<div>Content 2</div>
			</details>
		</li>
	</ul>
</body>
\`\`\``}),`
`,(0,q.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,q.jsxs)(t.p,{children:[`In HTML the component is a `,(0,q.jsx)(t.code,{children:`<ul>`}),` with the class `,(0,q.jsx)(t.code,{children:`db-accordion`}),`. Options are `,(0,q.jsx)(t.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,q.jsx)(s,{children:'| Attribute | Values | Description |\n| --- | --- | --- |\n| `data-variant` | `"divider" \\| "card"` | Defines the display of the accordion and the items: "divider": with a dividing line between the items "card": w/o dividing line, but items are shown in the card variant |\n| `data-chevron-position` | `"start" \\| "end"` | Position of the chevron that indicates the open state. Default: `end`. |'}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,q.jsxs)(t.p,{children:[`In HTML DBAccordionItem is a `,(0,q.jsx)(t.code,{children:`<li>`}),` with the class `,(0,q.jsx)(t.code,{children:`db-accordion-item`}),`. Options are `,(0,q.jsx)(t.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,q.jsx)(t.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,q.jsxs)(t.p,{children:[`In HTML DBAccordionItemHeader is a `,(0,q.jsx)(t.code,{children:`<span>`}),` with the class `,(0,q.jsx)(t.code,{children:`db-accordion-item-header`}),`. Options are `,(0,q.jsx)(t.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,q.jsx)(t.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,q.jsx)(s,{children:V.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,q.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,q.jsx)(s,{children:U.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,q.jsxs)(t.ul,{children:[`
`,(0,q.jsx)(t.li,{children:(0,q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,q.jsxs)(t.li,{children:[`npm: `,(0,q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/core-components`,rel:`nofollow`,children:`@db-ux/core-components`})]}),`
`,(0,q.jsx)(t.li,{children:(0,q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,q.jsx)(t.li,{children:(0,q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function K(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,q.jsx)(t,{...e,children:(0,q.jsx)(G,{...e})}):G(e)}var q;function J(){return(J=e((()=>{q=r(),t(),a(),c(),d(),p(),g(),y(),C(),E(),A(),F(),z(),H(),W()})))()}J();export{K as default};