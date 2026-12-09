import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-35wWaa-M.js";import{i,n as a,t as o}from"./apply-web-component-args-Bg2Syip_.js";var s=t({DefaultRegular:()=>d,Expressive:()=>f,Functional:()=>u,__namedExportsOrder:()=>p,default:()=>l}),c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBAccordionItem/Density`,component:`db-accordion-item`,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},defaultOpen:{control:`boolean`},text:{control:`text`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},u={args:{"data-density":`functional`},render:({children:e,...t})=>r`<div><db-accordion-item ${a(t)}>${i(`<db-accordion-item-header slot="header" text="Functional"></db-accordion-item-header>Functional`)}</db-accordion-item></div>`},d={args:{"data-density":`regular`},render:({children:e,...t})=>r`<div><db-accordion-item ${a(t)}>${i(`<db-accordion-item-header slot="header" text="(Default) Regular"></db-accordion-item-header>(Default) Regular`)}</db-accordion-item></div>`},f={args:{"data-density":`expressive`},render:({children:e,...t})=>r`<div><db-accordion-item ${a(t)}>${i(`<db-accordion-item-header slot="header" text="Expressive"></db-accordion-item-header>Expressive`)}</db-accordion-item></div>`},p=[`Functional`,`DefaultRegular`,`Expressive`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "data-density": "functional"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-accordion-item \${spreadArgs(args)}>\${unsafeHTML(\`<db-accordion-item-header slot="header" text="Functional"></db-accordion-item-header>Functional\`)}</db-accordion-item></div>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "data-density": "regular"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-accordion-item \${spreadArgs(args)}>\${unsafeHTML(\`<db-accordion-item-header slot="header" text="(Default) Regular"></db-accordion-item-header>(Default) Regular\`)}</db-accordion-item></div>\`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "data-density": "expressive"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-accordion-item \${spreadArgs(args)}>\${unsafeHTML(\`<db-accordion-item-header slot="header" text="Expressive"></db-accordion-item-header>Expressive\`)}</db-accordion-item></div>\`
}`,...f.parameters?.docs?.source}}}})))()}export{m as a,s as i,f as n,u as r,d as t};