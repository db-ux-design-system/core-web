import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{z as n}from"./iframe-CIZRUXDj.js";import{i as r,n as i,r as a,t as o}from"./accordion-item-ClMiT3oZ.js";import{n as s,t as c}from"./accordion-Buirgtml.js";import{n as l,t as u}from"./infotext-Bzw0MxDi.js";var d=t({Expressive:()=>_,Functional:()=>h,Regular:()=>g,__namedExportsOrder:()=>v,default:()=>m}),f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),i(),l(),s(),f=n(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/DBAccordion/Density`,component:c,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{behavior:{control:`select`,options:[`multiple`,`single`]},variant:{control:`select`,options:[`divider`,`card`]},chevronPosition:{control:`select`,options:[`start`,`end`]},initOpenIndex:{control:`object`},items:{control:`object`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},h={args:{children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 2`}),children:`Content 2`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 3`}),children:`Content 3`})]})},render:e=>(0,f.jsxs)(`div`,{"data-density":`functional`,children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`Functional`}),(0,f.jsx)(c,{...e})]})},g={args:{children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 2`}),children:`Content 2`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 3`}),children:`Content 3`})]})},render:e=>(0,f.jsxs)(`div`,{"data-density":`regular`,children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`(Default) Regular`}),(0,f.jsx)(c,{...e})]})},_={args:{children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 2`}),children:`Content 2`}),(0,f.jsx)(o,{header:(0,f.jsx)(a,{text:`Item 3`}),children:`Content 3`})]})},render:e=>(0,f.jsxs)(`div`,{"data-density":`expressive`,children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`Expressive`}),(0,f.jsx)(c,{...e})]})},v=[`Functional`,`Regular`,`Expressive`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 2" />}>
                        Content 2
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 3" />}>
                        Content 3
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div data-density="functional"><DBInfotext size="small" semantic="informational" icon="none">
                    Functional
                </DBInfotext><DBAccordion {...properties} /></div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 2" />}>
                        Content 2
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 3" />}>
                        Content 3
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div data-density="regular"><DBInfotext size="small" semantic="informational" icon="none">
                    (Default) Regular
                </DBInfotext><DBAccordion {...properties} /></div>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 2" />}>
                        Content 2
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 3" />}>
                        Content 3
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div data-density="expressive"><DBInfotext size="small" semantic="informational" icon="none">
                    Expressive
                </DBInfotext><DBAccordion {...properties} /></div>
}`,..._.parameters?.docs?.source}}}})))()}export{y as a,d as i,h as n,g as r,_ as t};