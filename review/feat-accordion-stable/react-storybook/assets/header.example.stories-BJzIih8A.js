import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./accordion-item-header-DirXvh0y.js";import{n as a,t as o}from"./accordion-item-Bt9drjxy.js";import{n as s,t as c}from"./badge-DjgFuiB1.js";var l=t({Text:()=>p,Withendslot:()=>h,Withicons:()=>m,__namedExportsOrder:()=>g,default:()=>f}),u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),s(),a(),u=n(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/DBAccordionItem/Header`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{headlinePlain:{control:`text`},disabled:{control:`boolean`},defaultOpen:{control:`boolean`},text:{control:`text`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},p={args:{header:(0,u.jsx)(i,{text:`Text`}),children:`Content`},render:e=>(0,u.jsx)(`div`,{children:(0,u.jsx)(o,{...e})})},m={args:{header:(0,u.jsx)(i,{iconLeading:`account`,iconTrailing:`information_circle`,children:`With icons`}),children:`Content`},render:e=>(0,u.jsx)(`div`,{children:(0,u.jsx)(o,{...e})})},h={args:{header:(0,u.jsx)(i,{endSlot:(0,u.jsx)(c,{children:`New`}),children:`With end slot`}),children:`Content`},render:e=>(0,u.jsx)(`div`,{children:(0,u.jsx)(o,{...e})})},g=[`Text`,`Withicons`,`Withendslot`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "header": <DBAccordionItemHeader text="Text" />,
    "children": "Content"
  },
  render: (properties: any) => <div><DBAccordionItem {...properties} /></div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    "header": <DBAccordionItemHeader iconLeading="account" iconTrailing="information_circle">
                            With icons
                        </DBAccordionItemHeader>,
    "children": "Content"
  },
  render: (properties: any) => <div><DBAccordionItem {...properties} /></div>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    "header": <DBAccordionItemHeader endSlot={<DBBadge>New</DBBadge>}>
                            With end slot
                        </DBAccordionItemHeader>,
    "children": "Content"
  },
  render: (properties: any) => <div><DBAccordionItem {...properties} /></div>
}`,...h.parameters?.docs?.source}}}})))()}export{_ as a,l as i,h as n,m as r,p as t};