import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-C6am0-1Z.js";import{n as i,t as a}from"./accordion-item-DQkbmnwG.js";var o=t({DefaultRegular:()=>u,Expressive:()=>d,Functional:()=>l,__namedExportsOrder:()=>f,default:()=>c}),s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/DBAccordionItem/Density`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`},defaultOpen:{control:`boolean`},text:{control:`text`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},l={args:{"data-density":`functional`,default:`Functional<template v-slot:header
  ><DBAccordionItemHeader text="Functional"></DBAccordionItemHeader
></template>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},u={args:{"data-density":`regular`,default:`(Default) Regular<template v-slot:header
  ><DBAccordionItemHeader text="(Default) Regular"></DBAccordionItemHeader
></template>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},d={args:{"data-density":`expressive`,default:`Expressive<template v-slot:header
  ><DBAccordionItemHeader text="Expressive"></DBAccordionItemHeader
></template>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},f=[`Functional`,`DefaultRegular`,`Expressive`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    "data-density": "functional",
    "default": \`Functional<template v-slot:header
  ><DBAccordionItemHeader text="Functional"></DBAccordionItemHeader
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
    "data-density": "regular",
    "default": \`(Default) Regular<template v-slot:header
  ><DBAccordionItemHeader text="(Default) Regular"></DBAccordionItemHeader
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "data-density": "expressive",
    "default": \`Expressive<template v-slot:header
  ><DBAccordionItemHeader text="Expressive"></DBAccordionItemHeader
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
}`,...d.parameters?.docs?.source}}}})))()}export{p as a,o as i,d as n,l as r,u as t};