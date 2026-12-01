import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-DZhz82Y2.js";import{n as i,t as a}from"./accordion-item-BinfTARI.js";import{n as o,t as s}from"./badge-B5oKfWmI.js";var c=t({Text:()=>d,Withendslot:()=>p,Withicons:()=>f,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m;function h(){return(h=e((()=>{n(),o(),i(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/DBAccordionItem/Header`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{headlinePlain:{control:`text`},disabled:{control:`boolean`},defaultOpen:{control:`boolean`},text:{control:`text`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},d={args:{default:`Content<template v-slot:header
  ><DBAccordionItemHeader text="Text"></DBAccordionItemHeader
></template>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r,DBBadge:s},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},f={args:{default:`Content<template v-slot:header
  ><DBAccordionItemHeader
    iconLeading="account"
    iconTrailing="information_circle"
  >
    With icons
  </DBAccordionItemHeader></template
>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r,DBBadge:s},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},p={args:{default:`Content<template v-slot:header
  ><DBAccordionItemHeader>
    With end slot
    <template v-slot:end-slot
      ><DBBadge>New</DBBadge></template
    ></DBAccordionItemHeader
  ></template
>`},render:e=>({components:{DBAccordionItem:a,DBAccordionItemHeader:r,DBBadge:s},setup(){return{args:e}},template:`<div    ><DBAccordionItem v-bind="args"   >${e.default}</DBAccordionItem></div>`})},m=[`Text`,`Withicons`,`Withendslot`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "default": \`Content<template v-slot:header
  ><DBAccordionItemHeader text="Text"></DBAccordionItemHeader
></template>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItem,
      DBAccordionItemHeader,
      DBBadge
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItem v-bind="args"   >\${args.default}</DBAccordionItem></div>\`
  })
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "default": \`Content<template v-slot:header
  ><DBAccordionItemHeader
    iconLeading="account"
    iconTrailing="information_circle"
  >
    With icons
  </DBAccordionItemHeader></template
>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItem,
      DBAccordionItemHeader,
      DBBadge
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItem v-bind="args"   >\${args.default}</DBAccordionItem></div>\`
  })
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "default": \`Content<template v-slot:header
  ><DBAccordionItemHeader>
    With end slot
    <template v-slot:end-slot
      ><DBBadge>New</DBBadge></template
    ></DBAccordionItemHeader
  ></template
>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItem,
      DBAccordionItemHeader,
      DBBadge
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItem v-bind="args"   >\${args.default}</DBAccordionItem></div>\`
  })
}`,...p.parameters?.docs?.source}}}})))()}export{h as a,c as i,p as n,f as r,d as t};