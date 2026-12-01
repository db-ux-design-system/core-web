import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-BogFB-bK.js";import{n as i,t as a}from"./accordion-item-D9E2tvC5.js";var o=t({DefaultFalse:()=>l,True:()=>u,__namedExportsOrder:()=>d,default:()=>c}),s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/DBAccordionItem/Open`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},defaultOpen:{control:`boolean`},text:{control:`text`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},l={args:{defaultOpen:!1,default:`(Default) False<template v-slot:header
  ><DBAccordionItemHeader text="(Default) False"></DBAccordionItemHeader
></template>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},u={args:{defaultOpen:!0,default:`True<template v-slot:header
  ><DBAccordionItemHeader text="True"></DBAccordionItemHeader
></template>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},d=[`DefaultFalse`,`True`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    "defaultOpen": false,
    "default": \`(Default) False<template v-slot:header
  ><DBAccordionItemHeader text="(Default) False"></DBAccordionItemHeader
></template>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItem,
      DBAccordionItemHeader
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItem v-bind="args"   >\${args.default}</DBAccordionItem></div>\`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "defaultOpen": true,
    "default": \`True<template v-slot:header
  ><DBAccordionItemHeader text="True"></DBAccordionItemHeader
></template>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItem,
      DBAccordionItemHeader
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItem v-bind="args"   >\${args.default}</DBAccordionItem></div>\`
  })
}`,...u.parameters?.docs?.source}}}})))()}export{o as i,u as n,f as r,l as t};