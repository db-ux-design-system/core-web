import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,R as n,c as r,i,l as a,r as o,u as s,z as c}from"./iframe-CCBy8Tr8.js";import{i as l,n as u,r as d,t as f}from"./accordion-item-C1DAlF7P.js";import{a as p,n as m,r as h,t as g}from"./density.example.stories-vHR1xsJT.js";import{i as _,n as v,t as y}from"./disabled.example.stories-CsHYimW3.js";import{i as b,n as x,o as S,r as C,t as w}from"./header.example.stories-DTqZCEsO.js";import{n as T,r as E,t as D}from"./open.example.stories-BdrUpC1_.js";import{i as O,n as k,t as A}from"./behavior.example.stories-D65n6N16.js";import{i as j,n as M,t as N}from"./chevron-position.example.stories-CkhsYa6K.js";import{a as P,n as F,r as I,t as L}from"./density.example.stories-BoqPArOY.js";import{n as R,r as z,t as B}from"./variant.example.stories-CMJcny0u.js";import{n as V,t as H}from"./accordion.overview.stories-BdcrTT1N.js";var U;function W(){return(W=e((()=>{U=`## General

> **Note**
> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).

## DB UI Core ➡ DB UX Design System Core components

New Component 🥳
`})))()}var G;function K(){return(K=e((()=>{G="## General\n\n> **Note**\n> For a general installation or migration process check out this [documentation](https://www.npmjs.com/package/@db-ux/core-components).\n\n## DB UI Core ➡ DB UX Design System Core components\n\n### class\n\n| Before          | Status | After               | Description                                                                                                                      |\n| --------------- | :----: | ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |\n| `cmp-accordion` |   🔁   | `db-accordion-item` | The old accordion was just 1 item, we split it to combine multiple accordion-items into 1 accordion (which is another component) |\n\n### props\n\n| Before     | Status | After    | Description                                                                                                                                                    |\n| ---------- | :----: | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `summary`  |   🔁   | `header` | The summary as slot with `DBAccordionItemHeader` (`text`, `iconLeading`, `iconTrailing`, `startSlot`, `endSlot`). `headline` / `headlinePlain` are deprecated. |\n| `emphasis` |   ❌   | ❌       | There is no emphasis anymore.                                                                                                                                  |\n| `size`     |   ❌   | ❌       | Controlled by the density.                                                                                                                                     |\n|            |   🆕   | `text`   | Pass in a simple string as fallback to normal children/slot                                                                                                    |\n\nThere is no disabled state: `disabled` is deprecated, because `<summary>` has no native disabled state. Don't render content that is not available, or explain inside the item why it isn't.\n"})))()}function q(e){let t={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,Y.jsxs)(Y.Fragment,{children:[`
`,(0,Y.jsx)(a,{of:H}),`
`,(0,Y.jsx)(t.h1,{id:`dbaccordion`,children:`DBAccordion`}),`
`,(0,Y.jsx)(r,{children:`Accordions group content into collapsible sections to save space and let users reveal details progressively. It is best for optional information and structured content where users do not need to see everything at once.`}),`
`,(0,Y.jsxs)(t.p,{children:[(0,Y.jsx)(t.strong,{children:`Status:`}),` Beta`]}),`
`,(0,Y.jsxs)(t.p,{children:[(0,Y.jsx)(t.strong,{children:`Parts:`}),` DBAccordionItem, DBAccordionItemHeader – documented on this page.`]}),`
`,(0,Y.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,Y.jsxs)(`a`,{className:`db-card db-sb-platform-card`,"data-behavior":`interactive`,"data-spacing":`small`,href:`https://design-system.deutschebahn.com/documentation/components/accordion`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,Y.jsx)(`i`,{className:`db-sb-platform-card-logo`,"aria-hidden":`true`}),(0,Y.jsx)(`strong`,{children:`Accordion guidelines`}),(0,Y.jsx)(`span`,{children:`When to use it, variants, Do and Don’t and the design rules for accessibility.`}),(0,Y.jsx)(`strong`,{"data-icon-trailing":`arrow_up_right`,children:`Design System Platform`})]}),`
`,(0,Y.jsxs)(t.p,{children:[`Setup: `,(0,Y.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/learn/react-setup`,rel:`nofollow`,children:`Add the components to React`}),` on the Design System Platform.`]}),`
`,(0,Y.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,Y.jsxs)(t.p,{children:[`Open `,(0,Y.jsx)(t.strong,{children:`Show code`}),` below a preview for a snippet you can copy, including the imports. The example pages linked below each group have controls.`]}),`
`,(0,Y.jsx)(t.h3,{id:`variant`,children:`Variant`}),`
`,(0,Y.jsx)(i,{of:R}),`
`,(0,Y.jsx)(i,{of:B}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-variant--docs`,children:`Open the Variant examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`behavior`,children:`Behavior`}),`
`,(0,Y.jsx)(i,{of:A}),`
`,(0,Y.jsx)(i,{of:k}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-behavior--docs`,children:`Open the Behavior examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`chevron-position`,children:`Chevron Position`}),`
`,(0,Y.jsx)(i,{of:N}),`
`,(0,Y.jsx)(i,{of:M}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-chevron-position--docs`,children:`Open the Chevron Position examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`density`,children:`Density`}),`
`,(0,Y.jsx)(i,{of:F}),`
`,(0,Y.jsx)(i,{of:I}),`
`,(0,Y.jsx)(i,{of:L}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordion-density--docs`,children:`Open the Density examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitem-density`,children:`DBAccordionItem: Density`}),`
`,(0,Y.jsx)(i,{of:h}),`
`,(0,Y.jsx)(i,{of:g}),`
`,(0,Y.jsx)(i,{of:m}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-density--docs`,children:`Open the DBAccordionItem: Density examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitem-disabled`,children:`DBAccordionItem: Disabled`}),`
`,(0,Y.jsx)(i,{of:y}),`
`,(0,Y.jsx)(i,{of:v}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-disabled--docs`,children:`Open the DBAccordionItem: Disabled examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitem-header`,children:`DBAccordionItem: Header`}),`
`,(0,Y.jsx)(i,{of:w}),`
`,(0,Y.jsx)(i,{of:C}),`
`,(0,Y.jsx)(i,{of:x}),`
`,(0,Y.jsx)(i,{of:b}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-header--docs`,children:`Open the DBAccordionItem: Header examples`})}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitem-open`,children:`DBAccordionItem: Open`}),`
`,(0,Y.jsx)(i,{of:D}),`
`,(0,Y.jsx)(i,{of:T}),`
`,(0,Y.jsx)(t.p,{children:(0,Y.jsx)(t.a,{href:`?path=/docs/components-dbaccordionitem-open--docs`,children:`Open the DBAccordionItem: Open examples`})}),`
`,(0,Y.jsx)(t.h2,{id:`usage-notes`,children:`Usage notes`}),`
`,(0,Y.jsx)(r,{children:`### Chevron position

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
`,(0,Y.jsx)(t.h3,{id:`using-dbaccordionitem`,children:`Using DBAccordionItem`}),`
`,(0,Y.jsx)(r,{children:`#### Use component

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
`,(0,Y.jsx)(t.h3,{id:`using-dbaccordionitemheader`,children:`Using DBAccordionItemHeader`}),`
`,(0,Y.jsx)(r,{children:`#### Use component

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
`,(0,Y.jsx)(t.h2,{id:`properties`,children:`Properties`}),`
`,(0,Y.jsx)(o,{of:H}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitem`,children:`DBAccordionItem`}),`
`,(0,Y.jsx)(o,{of:f}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitemheader`,children:`DBAccordionItemHeader`}),`
`,(0,Y.jsx)(o,{of:d}),`
`,(0,Y.jsx)(t.h2,{id:`migration`,children:`Migration`}),`
`,(0,Y.jsx)(r,{children:U.replace(/^(#{2,4}) /gm,`#$1 `)}),`
`,(0,Y.jsx)(t.h3,{id:`dbaccordionitem-1`,children:`DBAccordionItem`}),`
`,(0,Y.jsx)(r,{children:G.replace(/^(#{2,4}) /gm,`##$1 `)}),`
`,(0,Y.jsx)(t.h2,{id:`resources`,children:`Resources`}),`
`,(0,Y.jsxs)(t.ul,{children:[`
`,(0,Y.jsx)(t.li,{children:(0,Y.jsx)(t.a,{href:`https://design-system.deutschebahn.com/documentation/components/accordion`,rel:`nofollow`,children:`Guidelines on the Design System Platform`})}),`
`,(0,Y.jsxs)(t.li,{children:[`npm: `,(0,Y.jsx)(t.a,{href:`https://www.npmjs.com/package/@db-ux/react-core-components`,rel:`nofollow`,children:`@db-ux/react-core-components`})]}),`
`,(0,Y.jsx)(t.li,{children:(0,Y.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/tree/main/packages/components/src/components/accordion`,rel:`nofollow`,children:`Source code on GitHub`})}),`
`,(0,Y.jsx)(t.li,{children:(0,Y.jsx)(t.a,{href:`https://github.com/db-ux-design-system/core-web/blob/main/packages/components/CHANGELOG.md`,rel:`nofollow`,children:`Changelog`})}),`
`]})]})}function J(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,Y.jsx)(t,{...e,children:(0,Y.jsx)(q,{...e})}):q(e)}var Y;function X(){return(X=e((()=>{Y=c(),t(),s(),V(),u(),l(),z(),O(),j(),P(),p(),_(),S(),E(),W(),K()})))()}X();export{J as default};