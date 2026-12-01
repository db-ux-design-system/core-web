import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./accordion-item-header-DirXvh0y.js";import{n as a,t as o}from"./accordion-item-Bt9drjxy.js";import{n as s,t as c}from"./accordion-De_fCFIm.js";import{n as l,t as u}from"./infotext-BrqREugs.js";var d=t({DefaultEnd:()=>h,Start:()=>g,__namedExportsOrder:()=>_,default:()=>m}),f,p,m,h,g,_;function v(){return(v=e((()=>{r(),a(),l(),s(),f=n(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/DBAccordion/Chevron Position`,component:c,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{behavior:{control:`select`,options:[`multiple`,`single`]},variant:{control:`select`,options:[`divider`,`card`]},chevronPosition:{control:`select`,options:[`start`,`end`]},initOpenIndex:{control:`object`},items:{control:`object`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},h={args:{children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(i,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{header:(0,f.jsx)(i,{text:`Item 2`}),children:`Content 2`})]})},render:e=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`(Default) End`}),(0,f.jsx)(c,{...e})]})},g={args:{chevronPosition:`start`,children:(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{header:(0,f.jsx)(i,{text:`Item 1`}),children:`Content 1`}),(0,f.jsx)(o,{header:(0,f.jsx)(i,{text:`Item 2`}),children:`Content 2`})]})},render:e=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(u,{size:`small`,semantic:`informational`,icon:`none`,children:`Start`}),(0,f.jsx)(c,{...e})]})},_=[`DefaultEnd`,`Start`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 2" />}>
                        Content 2
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div><DBInfotext size="small" semantic="informational" icon="none">
                    (Default) End
                </DBInfotext><DBAccordion {...properties} /></div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    "chevronPosition": "start",
    "children": <><DBAccordionItem header={<DBAccordionItemHeader text="Item 1" />}>
                        Content 1
                    </DBAccordionItem><DBAccordionItem header={<DBAccordionItemHeader text="Item 2" />}>
                        Content 2
                    </DBAccordionItem></>
  },
  render: (properties: any) => <div><DBInfotext size="small" semantic="informational" icon="none">
                    Start
                </DBInfotext><DBAccordion {...properties} /></div>
}`,...g.parameters?.docs?.source}}}})))()}export{v as i,g as n,d as r,h as t};