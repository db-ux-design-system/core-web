import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-BHbxupi0.js";import{i,n as a,t as o}from"./apply-web-component-args-LnjYuPrf.js";var s=t({DefaultFalse:()=>u,True:()=>d,__namedExportsOrder:()=>f,default:()=>l}),c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBAccordionItem/Open`,component:`db-accordion-item`,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},defaultOpen:{control:`boolean`},text:{control:`text`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},u={args:{defaultOpen:!1},render:({children:e,...t})=>r`<div><db-accordion-item ${a(t)}>${i(`<db-accordion-item-header slot="header" text="(Default) False"></db-accordion-item-header>(Default) False`)}</db-accordion-item></div>`},d={args:{defaultOpen:!0},render:({children:e,...t})=>r`<div><db-accordion-item ${a(t)}>${i(`<db-accordion-item-header slot="header" text="True"></db-accordion-item-header>True`)}</db-accordion-item></div>`},f=[`DefaultFalse`,`True`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "defaultOpen": false
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-accordion-item \${spreadArgs(args)}>\${unsafeHTML(\`<db-accordion-item-header slot="header" text="(Default) False"></db-accordion-item-header>(Default) False\`)}</db-accordion-item></div>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "defaultOpen": true
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-accordion-item \${spreadArgs(args)}>\${unsafeHTML(\`<db-accordion-item-header slot="header" text="True"></db-accordion-item-header>True\`)}</db-accordion-item></div>\`
}`,...d.parameters?.docs?.source}}}})))()}export{s as i,d as n,p as r,u as t};