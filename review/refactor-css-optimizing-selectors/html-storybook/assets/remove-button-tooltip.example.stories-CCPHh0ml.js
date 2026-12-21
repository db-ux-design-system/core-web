import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n}from"./iframe-D5miVsSh.js";import{n as r,t as i}from"./tag-oGG1YKSd.js";var a=t({DefaultTooltip:()=>l,StrongTooltip:()=>u,TooltipPlacement:()=>d,__namedExportsOrder:()=>f,default:()=>c}),o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),o=n(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/DBTag/Remove Button Tooltip`,component:i,parameters:{layout:`centered`},tags:[`autodocs`],args:{onRemove:s()},argTypes:{emphasis:{control:`select`,options:[`weak`,`strong`]},semantic:{control:`select`,options:[`adaptive`,`neutral`,`critical`,`informational`,`warning`,`successful`]},behavior:{control:`select`,options:[`static`,`removable`]},showIcon:{control:`boolean`},noText:{control:`boolean`},content:{control:`text`},showCheckState:{control:`boolean`},overflow:{control:`boolean`},removeButton:{control:`text`},text:{control:`text`},value:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`},onRemove:{action:`onRemove`}}},l={args:{behavior:`removable`,removeButton:`Remove (Default) Tooltip`,children:`(Default) Tooltip`},render:e=>(0,o.jsx)(i,{...e})},u={args:{behavior:`removable`,removeButton:`Remove Strong Tooltip`,propOverrides:{removeButton:{tooltip:{emphasis:`strong`}}},children:`Strong Tooltip`},render:e=>(0,o.jsx)(i,{...e})},d={args:{behavior:`removable`,removeButton:`Remove Tooltip Placement`,propOverrides:{removeButton:{tooltip:{placement:`bottom`}}},children:`Tooltip Placement`},render:e=>(0,o.jsx)(i,{...e})},f=[`DefaultTooltip`,`StrongTooltip`,`TooltipPlacement`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove (Default) Tooltip",
    "children": "(Default) Tooltip"
  },
  render: (properties: any) => <DBTag {...properties} />
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove Strong Tooltip",
    "propOverrides": {
      removeButton: {
        tooltip: {
          emphasis: 'strong'
        }
      }
    },
    "children": "Strong Tooltip"
  },
  render: (properties: any) => <DBTag {...properties} />
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove Tooltip Placement",
    "propOverrides": {
      removeButton: {
        tooltip: {
          placement: 'bottom'
        }
      }
    },
    "children": "Tooltip Placement"
  },
  render: (properties: any) => <DBTag {...properties} />
}`,...d.parameters?.docs?.source}}}})))()}export{a,p as i,u as n,d as r,l as t};