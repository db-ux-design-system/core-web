import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{z as n}from"./iframe-CF4aLZBz.js";import{i as r,n as i,r as a,t as o}from"./accordion-item-CPb-RX9l.js";import{n as s,t as c}from"./accordion-CtFqIPD_.js";import{n as l,t as u}from"./infotext-CheBKrf8.js";var d=t({Card:()=>g,Divider:()=>h,__namedExportsOrder:()=>_,default:()=>m}),f,p,m,h,g,_;function v(){return(v=e((()=>{r(),i(),l(),s(),f=n(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/DBAccordion/Disabled`,component:c,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{behavior:{control:`select`,options:[`multiple`,`single`]},variant:{control:`select`,options:[`divider`,`card`]},chevronPosition:{control:`select`,options:[`start`,`end`]},initOpenIndex:{control:`object`},items:{control:`object`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},h={args:{variant:`divider`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{disabled:!0,header:(0,f.jsx)(a,{text:`Item 2 (disabled)`}),children:`Content 2`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 3`}),children:`Content 3`})]})},render:e=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`Divider`}),(0,f.jsx)(c,{...e})]})},g={args:{variant:`card`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{disabled:!0,header:(0,f.jsx)(a,{text:`Item 2 (disabled)`}),children:`Content 2`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 3`}),children:`Content 3`})]})},render:e=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`Card`}),(0,f.jsx)(c,{...e})]})},_=[`Divider`,`Card`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    "variant": "divider",
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem disabled header={<DBAccordionItemHeader text="Item 2 (disabled)" />}>
                        Content 2
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 3" />}>
                        Content 3
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div><DBInfotext size="small" semantic="informational" icon="none">
                    Divider
                </DBInfotext><DBAccordion {...properties} /></div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    "variant": "card",
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem disabled header={<DBAccordionItemHeader text="Item 2 (disabled)" />}>
                        Content 2
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 3" />}>
                        Content 3
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div><DBInfotext size="small" semantic="informational" icon="none">
                    Card
                </DBInfotext><DBAccordion {...properties} /></div>
}`,...g.parameters?.docs?.source}}}})))()}export{v as i,h as n,d as r,g as t};