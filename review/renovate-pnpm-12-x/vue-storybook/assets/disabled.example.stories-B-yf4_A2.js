import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,n as r,r as i,t as a}from"./accordion-item-B5d8fer-.js";import{n as o,t as s}from"./accordion-BrpXC58f.js";import{n as c,t as l}from"./infotext-cHGoTXy4.js";var u=t({Card:()=>m,Divider:()=>p,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),c(),o(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/DBAccordion/Disabled`,component:s,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{behavior:{control:`select`,options:[`multiple`,`single`]},variant:{control:`select`,options:[`divider`,`card`]},chevronPosition:{control:`select`,options:[`start`,`end`]},initOpenIndex:{control:`object`},items:{control:`object`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},p={args:{variant:`divider`,default:`<DBAccordionItem>
  Content 1
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 1"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem :disabled="true">
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2 (disabled)"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 3
  <template v-slot:header
    ><DBAccordionItemHeader text="Item 3"></DBAccordionItemHeader></template
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:i,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div    ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Divider
                </DBInfotext><DBAccordion v-bind="args"   >${e.default}</DBAccordion></div>`})},m={args:{variant:`card`,default:`<DBAccordionItem>
  Content 1
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 1"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem :disabled="true">
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2 (disabled)"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 3
  <template v-slot:header
    ><DBAccordionItemHeader text="Item 3"></DBAccordionItemHeader></template
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:i,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div    ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Card
                </DBInfotext><DBAccordion v-bind="args"   >${e.default}</DBAccordion></div>`})},h=[`Divider`,`Card`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "variant": "divider",
    "default": \`<DBAccordionItem>
  Content 1
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 1"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem :disabled="true">
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2 (disabled)"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 3
  <template v-slot:header
    ><DBAccordionItemHeader text="Item 3"></DBAccordionItemHeader></template
></DBAccordionItem>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordion,
      DBAccordionItemHeader,
      DBAccordionItem,
      DBInfotext
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Divider
                </DBInfotext><DBAccordion v-bind="args"   >\${args.default}</DBAccordion></div>\`
  })
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    "variant": "card",
    "default": \`<DBAccordionItem>
  Content 1
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 1"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem :disabled="true">
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2 (disabled)"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 3
  <template v-slot:header
    ><DBAccordionItemHeader text="Item 3"></DBAccordionItemHeader></template
></DBAccordionItem>\`
  },
  render: (args: any) => ({
    components: {
      DBAccordion,
      DBAccordionItemHeader,
      DBAccordionItem,
      DBInfotext
    },
    setup() {
      return {
        args
      };
    },
    template: \`<div    ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Card
                </DBInfotext><DBAccordion v-bind="args"   >\${args.default}</DBAccordion></div>\`
  })
}`,...m.parameters?.docs?.source}}}})))()}export{g as i,p as n,u as r,m as t};