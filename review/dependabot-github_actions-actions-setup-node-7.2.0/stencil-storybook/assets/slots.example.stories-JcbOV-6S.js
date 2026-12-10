import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-B5JXdRxf.js";import{i,n as a,t as o}from"./apply-web-component-args-B294jKbR.js";var s=t({Withendslot:()=>u,Withstartslot:()=>d,__namedExportsOrder:()=>f,default:()=>l}),c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBDrawerHeader/Slots`,component:`db-drawer-header`,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{text:{control:`text`},closeButtonText:{control:`text`},closeButtonId:{control:`text`},id:{control:`text`}}},u={args:{},render:({children:e,...t})=>r`<div><db-drawer-header ${a(t)}>${i(`<db-badge slot="endSlot">New</db-badge><h2>With end slot</h2>`)}</db-drawer-header></div>`},d={args:{},render:({children:e,...t})=>r`<div><db-drawer-header ${a(t)}>${i(`<db-icon slot="startSlot" icon="account"></db-icon><h2>With start slot</h2>`)}</db-drawer-header></div>`},f=[`Withendslot`,`Withstartslot`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {},
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-drawer-header \${spreadArgs(args)}>\${unsafeHTML(\`<db-badge slot="endSlot">New</db-badge><h2>With end slot</h2>\`)}</db-drawer-header></div>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {},
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-drawer-header \${spreadArgs(args)}>\${unsafeHTML(\`<db-icon slot="startSlot" icon="account"></db-icon><h2>With start slot</h2>\`)}</db-drawer-header></div>\`
}`,...d.parameters?.docs?.source}}}})))()}export{s as i,d as n,p as r,u as t};