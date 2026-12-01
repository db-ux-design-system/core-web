import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-BogFB-bK.js";var i=t({Iconleading:()=>s,Iconleadingandtrailing:()=>l,Icontrailing:()=>c,__namedExportsOrder:()=>u,default:()=>o}),a,o,s,c,l,u;function d(){return(d=e((()=>{n(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/DBAccordionItemHeader/Icons`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{text:{control:`text`},showIconLeading:{control:`boolean`},showIconTrailing:{control:`boolean`},id:{control:`text`}}},s={args:{iconLeading:`account`,default:`Icon leading`},render:e=>({components:{DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},c={args:{iconTrailing:`information_circle`,default:`Icon trailing`},render:e=>({components:{DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},l={args:{iconLeading:`account`,iconTrailing:`information_circle`,default:`Icon leading and trailing`},render:e=>({components:{DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},u=[`Iconleading`,`Icontrailing`,`Iconleadingandtrailing`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    "iconLeading": "account",
    "default": \`Icon leading\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItemHeader
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItemHeader v-bind="args"   >\${args.default}</DBAccordionItemHeader></div>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    "iconTrailing": "information_circle",
    "default": \`Icon trailing\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItemHeader
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItemHeader v-bind="args"   >\${args.default}</DBAccordionItemHeader></div>\`
  })
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    "iconLeading": "account",
    "iconTrailing": "information_circle",
    "default": \`Icon leading and trailing\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItemHeader
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItemHeader v-bind="args"   >\${args.default}</DBAccordionItemHeader></div>\`
  })
}`,...l.parameters?.docs?.source}}}})))()}export{d as a,i,l as n,c as r,s as t};