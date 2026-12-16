import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-BpheZ9Zl.js";import{i,n as a,t as o}from"./apply-web-component-args-DE1YBySM.js";var s=t({DefaultTooltip:()=>u,StrongTooltip:()=>d,TooltipPlacement:()=>f,__namedExportsOrder:()=>p,default:()=>l}),c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBTag/Remove Button Tooltip`,component:`db-tag`,parameters:{layout:`centered`},tags:[`autodocs`],args:{onRemove:c()},argTypes:{emphasis:{control:`select`,options:[`weak`,`strong`]},semantic:{control:`select`,options:[`adaptive`,`neutral`,`critical`,`informational`,`warning`,`successful`]},behavior:{control:`select`,options:[`static`,`removable`]},showIcon:{control:`boolean`},noText:{control:`boolean`},content:{control:`text`},showCheckState:{control:`boolean`},overflow:{control:`boolean`},removeButton:{control:`text`},text:{control:`text`},value:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`},onRemove:{action:`onRemove`}}},u={args:{behavior:`removable`,removeButton:`Remove (Default) Tooltip`},render:({children:e,...t})=>r`<db-tag ${a(t)}>${i(`(Default) Tooltip`)}</db-tag>`},d={args:{behavior:`removable`,removeButton:`Remove Strong Tooltip`,propOverrides:{removeButton:{tooltip:{emphasis:`strong`}}}},render:({children:e,...t})=>r`<db-tag ${a(t)}>${i(`Strong Tooltip`)}</db-tag>`},f={args:{behavior:`removable`,removeButton:`Remove Tooltip Placement`,propOverrides:{removeButton:{tooltip:{placement:`bottom`}}}},render:({children:e,...t})=>r`<db-tag ${a(t)}>${i(`Tooltip Placement`)}</db-tag>`},p=[`DefaultTooltip`,`StrongTooltip`,`TooltipPlacement`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove (Default) Tooltip"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-tag \${spreadArgs(args)}>\${unsafeHTML(\`(Default) Tooltip\`)}</db-tag>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove Strong Tooltip",
    "propOverrides": {
      removeButton: {
        tooltip: {
          emphasis: 'strong'
        }
      }
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-tag \${spreadArgs(args)}>\${unsafeHTML(\`Strong Tooltip\`)}</db-tag>\`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove Tooltip Placement",
    "propOverrides": {
      removeButton: {
        tooltip: {
          placement: 'bottom'
        }
      }
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<db-tag \${spreadArgs(args)}>\${unsafeHTML(\`Tooltip Placement\`)}</db-tag>\`
}`,...f.parameters?.docs?.source}}}})))()}export{s as a,m as i,d as n,f as r,u as t};