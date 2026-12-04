import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-BKduHIs8.js";import{i,n as a,t as o}from"./apply-web-component-args-ByI3Ddaw.js";var s=t({DefaultStatic:()=>u,Interactive:()=>d,__namedExportsOrder:()=>f,default:()=>l}),c,l,u,d,f;function p(){return(p=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBCard/Behavior`,component:`db-card`,parameters:{layout:`centered`},tags:[`autodocs`],args:{onClick:c()},argTypes:{behavior:{control:`select`,options:[`static`,`interactive`]},elevationLevel:{control:`select`,options:[`1`,`2`,`3`]},spacing:{control:`select`,options:[`medium`,`small`,`large`,`none`]},id:{control:`text`},autofocus:{control:`boolean`},onClick:{action:`onClick`}}},u={args:{behavior:`static`},render:({children:e,...t})=>r`<db-card ${a(t)}>${i(`<strong>(Default) Static</strong>`)}</db-card>`},d={args:{behavior:`interactive`},render:({children:e,...t})=>r`<button type="button"><db-card ${a(t)}>${i(`<strong>Interactive</strong>`)}</db-card></button>`},f=[`DefaultStatic`,`Interactive`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "static"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-card \${spreadArgs(args)}>\${unsafeHTML(\`<strong>(Default) Static</strong>\`)}</db-card>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "interactive"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<button type="button"><db-card \${spreadArgs(args)}>\${unsafeHTML(\`<strong>Interactive</strong>\`)}</db-card></button>\`
}`,...d.parameters?.docs?.source}}}})))()}export{p as i,d as n,s as r,u as t};