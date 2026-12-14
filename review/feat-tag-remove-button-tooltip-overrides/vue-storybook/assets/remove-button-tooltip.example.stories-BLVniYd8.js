import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./tag-BNRPPkqu.js";var i=t({DefaultTooltip:()=>s,StrongTooltip:()=>c,TooltipPlacement:()=>l,__namedExportsOrder:()=>u,default:()=>o}),a,o,s,c,l,u;function d(){return(d=e((()=>{r(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/DBTag/Remove Button Tooltip`,component:n,parameters:{layout:`centered`},tags:[`autodocs`],args:{onRemove:a()},argTypes:{emphasis:{control:`select`,options:[`weak`,`strong`]},semantic:{control:`select`,options:[`adaptive`,`neutral`,`critical`,`informational`,`warning`,`successful`]},behavior:{control:`select`,options:[`static`,`removable`]},showIcon:{control:`boolean`},noText:{control:`boolean`},content:{control:`text`},showCheckState:{control:`boolean`},overflow:{control:`boolean`},removeButton:{control:`text`},text:{control:`text`},value:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`},onRemove:{action:`onRemove`}}},s={args:{behavior:`removable`,removeButton:`Remove (Default) Tooltip`,default:`(Default) Tooltip`},render:e=>({components:{DBTag:n},setup(){return{args:e}},template:`<DBTag v-bind="args"   >${e.default}</DBTag>`})},c={args:{behavior:`removable`,removeButton:`Remove Strong Tooltip`,propOverrides:{removeButton:{tooltip:{emphasis:`strong`}}},default:`Strong Tooltip`},render:e=>({components:{DBTag:n},setup(){return{args:e}},template:`<DBTag v-bind="args"   >${e.default}</DBTag>`})},l={args:{behavior:`removable`,removeButton:`Remove Tooltip Placement`,propOverrides:{removeButton:{tooltip:{placement:`bottom`}}},default:`Tooltip Placement`},render:e=>({components:{DBTag:n},setup(){return{args:e}},template:`<DBTag v-bind="args"   >${e.default}</DBTag>`})},u=[`DefaultTooltip`,`StrongTooltip`,`TooltipPlacement`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    "behavior": "removable",
    "removeButton": "Remove (Default) Tooltip",
    "default": \`(Default) Tooltip\`
  },
  render: (args: any) => ({
    components: {
      DBTag
    },
    setup() {
      return {
        args
      };
    },
    template: \`<DBTag v-bind="args"   >\${args.default}</DBTag>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
    "default": \`Strong Tooltip\`
  },
  render: (args: any) => ({
    components: {
      DBTag
    },
    setup() {
      return {
        args
      };
    },
    template: \`<DBTag v-bind="args"   >\${args.default}</DBTag>\`
  })
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
    "default": \`Tooltip Placement\`
  },
  render: (args: any) => ({
    components: {
      DBTag
    },
    setup() {
      return {
        args
      };
    },
    template: \`<DBTag v-bind="args"   >\${args.default}</DBTag>\`
  })
}`,...l.parameters?.docs?.source}}}})))()}export{i as a,d as i,c as n,l as r,s as t};