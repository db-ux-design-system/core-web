import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-hwIMRGCc.js";import{i,n as a,t as o}from"./apply-web-component-args-L_Tz-0yY.js";var s=t({DefaultInheritedsameasmd:()=>u,Sizelg:()=>d,Sizemd:()=>f,Sizesm:()=>p,__namedExportsOrder:()=>m,default:()=>l}),c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBParagraph/Sizes`,component:`db-paragraph`,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{size:{control:`select`,options:[`lg`,`md`,`sm`]},children:{control:`text`},className:{control:`text`},id:{control:`text`}}},u={args:{},render:({children:e,...t})=>r`<db-paragraph ${a(t)}>${i(`(Default) Inherited, same as md`)}</db-paragraph>`},d={args:{size:`lg`},render:({children:e,...t})=>r`<db-paragraph ${a(t)}>${i(`Size lg`)}</db-paragraph>`},f={args:{size:`md`},render:({children:e,...t})=>r`<db-paragraph ${a(t)}>${i(`Size md`)}</db-paragraph>`},p={args:{size:`sm`},render:({children:e,...t})=>r`<db-paragraph ${a(t)}>${i(`Size sm`)}</db-paragraph>`},m=[`DefaultInheritedsameasmd`,`Sizelg`,`Sizemd`,`Sizesm`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {},
  render: ({
    children,
    ...args
  }: any) => html\`<db-paragraph \${spreadArgs(args)}>\${unsafeHTML(\`(Default) Inherited, same as md\`)}</db-paragraph>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "size": "lg"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-paragraph \${spreadArgs(args)}>\${unsafeHTML(\`Size lg\`)}</db-paragraph>\`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "size": "md"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-paragraph \${spreadArgs(args)}>\${unsafeHTML(\`Size md\`)}</db-paragraph>\`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "size": "sm"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-paragraph \${spreadArgs(args)}>\${unsafeHTML(\`Size sm\`)}</db-paragraph>\`
}`,...p.parameters?.docs?.source}}}})))()}export{h as a,p as i,d as n,s as o,f as r,u as t};