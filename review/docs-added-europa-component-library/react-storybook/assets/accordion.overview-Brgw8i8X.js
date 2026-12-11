import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,R as n,c as r,i,l as a,r as o,u as s,z as c}from"./iframe-CmsYem6T.js";import{i as l,n as u,r as d,t as f}from"./accordion-item-BmCY3OFv.js";import{a as p,n as m,r as h,t as g}from"./density.example.stories-DzA0Ea5g.js";import{i as _,n as v,t as y}from"./disabled.example.stories-DT6azDTU.js";import{i as b,n as x,o as S,r as C,t as w}from"./header.example.stories-CfuMKkkZ.js";import{n as T,r as E,t as D}from"./open.example.stories-CTcpqrhe.js";import{i as O,n as k,t as A}from"./behavior.example.stories-CnKOSlp9.js";import{i as j,n as M,t as N}from"./chevron-position.example.stories-XHw15z0J.js";import{a as P,n as F,r as I,t as L}from"./density.example.stories-DDkoJ86E.js";import{i as R,n as z,t as B}from"./disabled.example.stories-C88aoQfs.js";import{n as V,r as H,t as U}from"./variant.example.stories-I40uqcfc.js";import{n as W,t as G}from"./accordion.overview.stories-BZbG9mZ9.js";var K;function q(){return(q=e((()=>{K=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var J;function Y(){return(Y=e((()=>{J="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After      | Description                                                                                                                                                    |\n| ---------- | :----: | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header`   | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌         | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌         | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `disabled` | Disable the component.                                                                                                                                         |\n|            |   🆕   | `text`     | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n"})))()}function X(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(a,{of:G}),`
`,(0,Q.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,Q.jsx)(r,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,Q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Accordion guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(t.p,{children:[`Setup: `,(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/react-setup`,rel:`nofollow`,children:`Add the components to React`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(t.p,{children:[`Open `,(0,Q.jsx)(t.strong,{children:`Show code`}),` below a preview for a snippet you can copy, including the imports. The example pages linked below each group have controls.`]}),`
`,(0,Q.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(i,{of:V}),`
`,(0,Q.jsx)(i,{of:U}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,Q.jsx)(i,{of:A}),`
`,(0,Q.jsx)(i,{of:k}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,Q.jsx)(i,{of:N}),`
`,(0,Q.jsx)(i,{of:M}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(i,{of:F}),`
`,(0,Q.jsx)(i,{of:I}),`
`,(0,Q.jsx)(i,{of:L}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,Q.jsx)(i,{of:z}),`
`,(0,Q.jsx)(i,{of:B}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-disabled--docs`,children:`Open the Disabled examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,Q.jsx)(i,{of:h}),`
`,(0,Q.jsx)(i,{of:g}),`
`,(0,Q.jsx)(i,{of:m}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,Q.jsx)(i,{of:y}),`
`,(0,Q.jsx)(i,{of:v}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,Q.jsx)(i,{of:w}),`
`,(0,Q.jsx)(i,{of:C}),`
`,(0,Q.jsx)(i,{of:x}),`
`,(0,Q.jsx)(i,{of:b}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,Q.jsx)(i,{of:D}),`
`,(0,Q.jsx)(i,{of:T}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,Q.jsx)(t.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,Q.jsx)(r,{children:`### Chevron position

\`chevronPosition="start"\` on \`DBAccordion\` shows the chevron in front of the header for all items (default: \`end\`), keeping its open/close rotation.

\`\`\`tsx
<DBAccordion chevronPosition="start">
	<DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
		Content 1
	</DBAccordionItem>
</DBAccordion>
\`\`\`

### With \`items\`

Pass a \`header\` object with the properties of \`DBAccordionItemHeader\`. \`headlinePlain\` still works, but is deprecated.

\`\`\`tsx App.tsx
// App.tsx
import { DBAccordion } from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion
		items={[
			{
				header: { text: "Item 1", iconLeading: "person" },
				text: "Content 1"
			},
			{ header: { text: "Item 2" }, text: "Content 2" }
		]}
	/>
);
export default App;
\`\`\``}),`
`,(0,Q.jsx)(t.h3,{id:`using-dbaccordionitem`,children:`Using DBAccordionItem`}),`
`,(0,Q.jsx)(r,{children:`#### Use component

##### With header

Use the \`header\` slot with \`DBAccordionItemHeader\`. It only allows phrasing content: no headings and no interactive elements.

\`\`\`tsx App.tsx
// App.tsx
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/react-core-components";

const App = () => (
	<DBAccordion>
		<DBAccordionItem
			header={<DBAccordionItemHeader>Title</DBAccordionItemHeader>}
		>
			Content
		</DBAccordionItem>
	</DBAccordion>
);
export default App;
\`\`\`

##### Deprecated: \`headline\` and \`headlinePlain\`

\`headline\` and \`headlinePlain\` still work, but are deprecated and will be removed in the next major version. Replace them with \`header\`, e.g. \`headlinePlain="Title"\` with \`header={<DBAccordionItemHeader text="Title" />}\`.

##### Disabled

\`disabled\` keeps the item from being opened by mouse, keyboard, find in page or \`initOpenIndex\`. The header is skipped in the tab order (\`tabindex="-1"\`), but stays in the accessibility tree and is announced as unavailable; the content is inert. An open item (\`open\` / \`defaultOpen\`) stays open, and \`behavior="single"\` can still close it. Explain inside the item or next to the accordion why it isn't available.

##### Controlled

If you pass \`open\`, the item is controlled and has to follow \`onToggle\`. The browser also changes the open state natively, e.g. when a sibling closes the item in an accordion with \`behavior="single"\`, and \`onToggle\` reports these changes as well. For items opened via \`initOpenIndex\`, \`onToggle\` is called once on load.

\`\`\`tsx App.tsx
// App.tsx
import { useState } from "react";
import {
	DBAccordion,
	DBAccordionItem,
	DBAccordionItemHeader
} from "@db-ux/react-core-components";

const App = () => {
	const [open, setOpen] = useState(false);

	return (
		<DBAccordion>
			<DBAccordionItem
				header={<DBAccordionItemHeader text="Title" />}
				open={open}
				onToggle={setOpen}
			>
				Content
			</DBAccordionItem>
		</DBAccordion>
	);
};
export default App;
\`\`\``}),`
`,(0,Q.jsx)(t.h3,{id:`using-dbaccordionitemheader`,children:`Using DBAccordionItemHeader`}),`
`,(0,Q.jsx)(r,{children:`#### Use component

The header is placed inside the \`<summary>\` of an accordion item. Use phrasing content only: no headings and no interactive elements (buttons, links, inputs).

- \`iconLeading\` / \`iconTrailing\` show an icon before / after the text (toggle with \`showIconLeading\` / \`showIconTrailing\`)
- The chevron position is set for all items with \`chevronPosition\` on \`DBAccordion\`

\`\`\`tsx App.tsx
// App.tsx
import {
	DBAccordionItem,
	DBAccordionItemHeader,
	DBBadge
} from "@db-ux/react-core-components";

const App = () => (
	<DBAccordionItem
		header={
			<DBAccordionItemHeader
				iconLeading="person"
				endSlot={<DBBadge>New</DBBadge>}
			>
				Title
			</DBAccordionItemHeader>
		}
	>
		Content
	</DBAccordionItem>
);

export default App;
\`\`\``}),`
`,(0,Q.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,Q.jsx)(o,{of:G}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,Q.jsx)(o,{of:f}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,Q.jsx)(o,{of:d}),`
`,(0,Q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(r,{children:K.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,Q.jsx)(r,{children:J.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,Q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(t.li,{children:[`npm: `,(0,Q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/react-core-components`,rel:`nofollow`,children:`@db-ux/react-core-components`})]}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function Z(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(X,{...e})}):X(e)}var Q;function $(){return($=e((()=>{Q=c(),t(),s(),W(),u(),l(),H(),O(),j(),P(),R(),p(),_(),S(),E(),q(),Y()})))()}$();export{Z as default};