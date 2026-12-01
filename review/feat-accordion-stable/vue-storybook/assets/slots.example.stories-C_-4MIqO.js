import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-DZhz82Y2.js";import{n as i,t as a}from"./badge-B5oKfWmI.js";import{n as o,t as s}from"./icon-DC7xsd1Y.js";var c=t({Withendslot:()=>f,Withstartslot:()=>d,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p;function m(){return(m=e((()=>{i(),o(),n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/DBAccordionItemHeader/Slots`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{text:{control:`text`},showIconLeading:{control:`boolean`},showIconTrailing:{control:`boolean`},id:{control:`text`}}},d={args:{default:`With start slot<template v-slot:start-slot
  ><DBIcon icon="account"></DBIcon
></template>`},render:e=>({components:{DBAccordionItemHeader:r,DBBadge:a,DBIcon:s},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},f={args:{default:`With end slot<template v-slot:end-slot><DBBadge>New</DBBadge></template>`},render:e=>({components:{DBAccordionItemHeader:r,DBBadge:a,DBIcon:s},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},p=[`Withstartslot`,`Withendslot`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "default": \`With start slot<template v-slot:start-slot
  ><DBIcon icon="account"></DBIcon
></template>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItemHeader,
      DBBadge,
      DBIcon
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItemHeader v-bind="args"   >\${args.default}</DBAccordionItemHeader></div>\`
  })
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "default": \`With end slot<template v-slot:end-slot><DBBadge>New</DBBadge></template>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordionItemHeader,
      DBBadge,
      DBIcon
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBAccordionItemHeader v-bind="args"   >\${args.default}</DBAccordionItemHeader></div>\`
  })
}`,...f.parameters?.docs?.source}}}})))()}export{c as i,d as n,m as r,f as t};