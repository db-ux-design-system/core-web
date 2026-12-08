import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,I as n,L as r,c as i,l as a,r as o,s}from"./iframe-DMyzo07A.js";import{n as c,t as l}from"./accordion.overview.stories-KuLlDqpY.js";import{n as u,r as d,t as f}from"./variant.example.stories-D13nG1ly.js";import{i as p,n as m,t as h}from"./behavior.example.stories-BYn2TW1k.js";import{i as g,n as _,t as v}from"./chevron-position.example.stories-D3DkE78m.js";import{a as y,n as b,r as x,t as S}from"./density.example.stories-DYQKDhxq.js";import{a as C,n as w,r as T,t as E}from"./density.example.stories-DGIpYi2B.js";import{i as D,n as O,t as k}from"./disabled.example.stories-CXcCTkci.js";import{i as A,n as j,o as M,r as N,t as P}from"./header.example.stories-Cfjf1p9o.js";import{n as F,r as I,t as L}from"./open.example.stories-D8NG89AS.js";var R;function z(){return(z=e((()=>{R=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var B;function V(){return(V=e((()=>{B="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After    | Description                                                                                                                                                    |\n| ---------- | :----: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header` | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌       | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌       | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `text`   | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n\nThere is no disabled state: `disabled` is deprecated, because `<summary>` has no native disabled state. Don't render content that is not available, or explain inside the item why it isn't.\n"})))()}function H(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,W.jsxs)(W.Fragment,{children:[`
`,(0,W.jsx)(i,{of:l}),`
`,(0,W.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,W.jsx)(s,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,W.jsxs)(t.p,{children:[(0,W.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,W.jsxs)(t.p,{children:[(0,W.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,W.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,W.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,W.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,W.jsx)(`strong`,{children:`Accordion guidelines`}),(0,W.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,W.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,W.jsxs)(t.p,{children:[`Setup: `,(0,W.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/html-css-setup`,rel:`nofollow`,children:`Use the components with HTML and CSS`}),` on the Design System Platform.`]}),`
`,(0,W.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,W.jsxs)(t.p,{children:[`Open `,(0,W.jsx)(t.strong,{children:`Show code`}),` below a preview for the markup you can copy, including what it needs to load.`]}),`
`,(0,W.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,W.jsx)(o,{of:u}),`
`,(0,W.jsx)(o,{of:f}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,W.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,W.jsx)(o,{of:h}),`
`,(0,W.jsx)(o,{of:m}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,W.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,W.jsx)(o,{of:v}),`
`,(0,W.jsx)(o,{of:_}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,W.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,W.jsx)(o,{of:b}),`
`,(0,W.jsx)(o,{of:x}),`
`,(0,W.jsx)(o,{of:S}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,W.jsx)(o,{of:T}),`
`,(0,W.jsx)(o,{of:E}),`
`,(0,W.jsx)(o,{of:w}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,W.jsx)(o,{of:k}),`
`,(0,W.jsx)(o,{of:O}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,W.jsx)(o,{of:P}),`
`,(0,W.jsx)(o,{of:N}),`
`,(0,W.jsx)(o,{of:j}),`
`,(0,W.jsx)(o,{of:A}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,W.jsx)(o,{of:L}),`
`,(0,W.jsx)(o,{of:F}),`
`,(0,W.jsx)(t.p,{children:(0,W.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,W.jsx)(t.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,W.jsx)(s,{children:`### Use component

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
`,(0,W.jsx)(t.h3,{id:`using-dbaccordionitem`,children:`Using DBAccordionItem`}),`
`,(0,W.jsx)(s,{children:`#### Use component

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
`,(0,W.jsx)(t.h3,{id:`using-dbaccordionitemheader`,children:`Using DBAccordionItemHeader`}),`
`,(0,W.jsx)(s,{children:`#### Use component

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
`,(0,W.jsx)(t.h2,{id:`attributes`,children:`Attributes`}),`
`,(0,W.jsxs)(t.p,{children:[`In HTML the component is a `,(0,W.jsx)(t.code,{children:`<ul>`}),` with the class `,(0,W.jsx)(t.code,{children:`db-accordion`}),`. Options are `,(0,W.jsx)(t.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,W.jsx)(s,{children:'| Attribute | Values | Description |\n| --- | --- | --- |\n| `data-variant` | `"divider" \\| "card"` | Defines the display of the accordion and the items: "divider": with a dividing line between the items "card": w/o dividing line, but items are shown in the card variant |\n| `data-chevron-position` | `"start" \\| "end"` | Position of the chevron that indicates the open state. Default: `end`. |'}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,W.jsxs)(t.p,{children:[`In HTML DBAccordionItem is a `,(0,W.jsx)(t.code,{children:`<li>`}),` with the class `,(0,W.jsx)(t.code,{children:`db-accordion-item`}),`. Options are `,(0,W.jsx)(t.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,W.jsx)(t.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,W.jsxs)(t.p,{children:[`In HTML DBAccordionItemHeader is a `,(0,W.jsx)(t.code,{children:`<span>`}),` with the class `,(0,W.jsx)(t.code,{children:`db-accordion-item-header`}),`. Options are `,(0,W.jsx)(t.code,{children:`data-`}),` attributes next to the native attributes of the element.`]}),`
`,(0,W.jsx)(t.p,{children:`No attributes of its own; the native attributes of the element apply.`}),`
`,(0,W.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,W.jsx)(s,{children:R.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,W.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,W.jsx)(s,{children:B.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,W.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,W.jsxs)(t.ul,{children:[`
`,(0,W.jsx)(t.li,{children:(0,W.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,W.jsxs)(t.li,{children:[`npm: `,(0,W.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/core-components`,rel:`nofollow`,children:`@db-ux/core-components`})]}),`
`,(0,W.jsx)(t.li,{children:(0,W.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,W.jsx)(t.li,{children:(0,W.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function U(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,W.jsx)(t,{...e,children:(0,W.jsx)(H,{...e})}):H(e)}var W;function G(){return(G=e((()=>{W=r(),t(),a(),c(),d(),p(),g(),y(),C(),D(),M(),I(),z(),V()})))()}G();export{U as default};