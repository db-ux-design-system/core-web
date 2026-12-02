import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{h as t,l as n,n as r,r as i,u as a}from"./blocks-CyhKpkRb.js";import{t as o}from"./jsx-runtime-MKhVqBIO.js";import{i as s,r as c}from"./react-DITjJg24.js";import{n as l,t as u}from"./accordion-item-header-DirXvh0y.js";import{n as ee,t as te}from"./accordion-item-Bt9drjxy.js";import{i as ne,n as re,t as d}from"./example.example.stories-DCpl8gBS.js";import{a as f,n as p,r as m,t as h}from"./icons.example.stories-_V04b6sd.js";import{n as g,r as _,t as v}from"./slots.example.stories-DcTlsfPU.js";import{a as y,n as b,r as x,t as S}from"./density.example.stories-CZJAKZ7N.js";import{i as C,n as w,t as T}from"./disabled.example.stories-BDO1xoaJ.js";import{a as E,n as D,r as O,t as k}from"./header.example.stories-bVkxwTVb.js";import{n as A,r as ie,t as j}from"./open.example.stories-DhgA723i.js";import{i as M,n as N,t as P}from"./behavior.example.stories-B2EtCzh2.js";import{i as F,n as I,t as L}from"./chevron-position.example.stories-BwTAF2cE.js";import{a as R,n as z,r as B,t as V}from"./density.example.stories-CDhrkglu.js";import{n as H,r as U,t as W}from"./variant.example.stories-Gy7gNDH4.js";import{n as G,t as K}from"./accordion.overview.stories-CAScK6Gj.js";var q;function J(){return(J=e((()=>{q=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var Y;function X(){return(X=e((()=>{Y="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After    | Description                                                                                                                                                    |\n| ---------- | :----: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header` | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌       | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌       | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `text`   | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n\nThere is no disabled state: `disabled` is deprecated, because `<summary>` has no native disabled state. Don't render content that is not available, or explain inside the item why it isn't.\n"})))()}function Z(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[`
`,(0,Q.jsx)(a,{of:K}),`
`,(0,Q.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,Q.jsx)(n,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,Q.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Q.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Q.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Q.jsx)(`strong`,{children:`Accordion guidelines`}),(0,Q.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Q.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Q.jsxs)(t.p,{children:[`Setup: `,(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/react-setup`,rel:`nofollow`,children:`Add the components to React`}),` on the Design System Platform.`]}),`
`,(0,Q.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Q.jsxs)(t.p,{children:[`Open `,(0,Q.jsx)(t.strong,{children:`Show code`}),` below a preview for a snippet you can copy, including the imports. The example pages linked below each group have controls.`]}),`
`,(0,Q.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,Q.jsx)(i,{of:H}),`
`,(0,Q.jsx)(i,{of:W}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,Q.jsx)(i,{of:P}),`
`,(0,Q.jsx)(i,{of:N}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,Q.jsx)(i,{of:L}),`
`,(0,Q.jsx)(i,{of:I}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Q.jsx)(i,{of:z}),`
`,(0,Q.jsx)(i,{of:B}),`
`,(0,Q.jsx)(i,{of:V}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,Q.jsx)(i,{of:x}),`
`,(0,Q.jsx)(i,{of:S}),`
`,(0,Q.jsx)(i,{of:b}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,Q.jsx)(i,{of:T}),`
`,(0,Q.jsx)(i,{of:w}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,Q.jsx)(i,{of:k}),`
`,(0,Q.jsx)(i,{of:O}),`
`,(0,Q.jsx)(i,{of:D}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,Q.jsx)(i,{of:j}),`
`,(0,Q.jsx)(i,{of:A}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitemheader-example`,children:`DBAccordionItemHeader: Example`}),`
`,(0,Q.jsx)(i,{of:d}),`
`,(0,Q.jsx)(i,{of:re}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitemheader-example--docs`,children:`Open the DBAccordionItemHeader: Example examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitemheader-icons`,children:`DBAccordionItemHeader: Icons`}),`
`,(0,Q.jsx)(i,{of:h}),`
`,(0,Q.jsx)(i,{of:m}),`
`,(0,Q.jsx)(i,{of:p}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitemheader-icons--docs`,children:`Open the DBAccordionItemHeader: Icons examples`})}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitemheader-slots`,children:`DBAccordionItemHeader: Slots`}),`
`,(0,Q.jsx)(i,{of:g}),`
`,(0,Q.jsx)(i,{of:v}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitemheader-slots--docs`,children:`Open the DBAccordionItemHeader: Slots examples`})}),`
`,(0,Q.jsx)(t.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,Q.jsx)(n,{children:`### Chevron position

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
				header: { text: "Item 1", iconLeading: "account" },
				text: "Content 1"
			},
			{ header: { text: "Item 2" }, text: "Content 2" }
		]}
	/>
);
export default App;
\`\`\``}),`
`,(0,Q.jsx)(t.h3,{id:`using-dbaccordionitem`,children:`Using DBAccordionItem`}),`
`,(0,Q.jsx)(n,{children:`#### Use component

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

##### Deprecated: \`disabled\`

\`disabled\` still works, but is deprecated and will be removed in the next major version. \`<summary>\` has no native disabled state, so keyboard, find in page and \`behavior="single"\` still toggle the item. Don't render content that is not available, or explain inside the item why it isn't.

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
`,(0,Q.jsx)(n,{children:`#### Use component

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
				iconLeading="account"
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
`,(0,Q.jsx)(r,{of:K}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,Q.jsx)(r,{of:te}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,Q.jsx)(r,{of:u}),`
`,(0,Q.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Q.jsx)(n,{children:q.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Q.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,Q.jsx)(n,{children:Y.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,Q.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Q.jsxs)(t.li,{children:[`npm: `,(0,Q.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/react-core-components`,rel:`nofollow`,children:`@db-ux/react-core-components`})]}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function ae(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=o(),c(),t(),G(),ee(),l(),U(),M(),F(),R(),y(),C(),E(),ie(),ne(),f(),_(),J(),X()})))()}$();export{ae as default};