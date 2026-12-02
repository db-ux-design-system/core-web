import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-C6am0-1Z.js";import{n as i,t as a}from"./accordion-item-DQkbmnwG.js";import{n as o,t as s}from"./accordion-BkuIIRUa.js";import{n as c,t as l}from"./infotext-ClG9wEi0.js";var u=t({Card:()=>m,Divider:()=>p,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),c(),o(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/DBAccordion/Variant`,component:s,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{behavior:{control:`select`,options:[`multiple`,`single`]},variant:{control:`select`,options:[`divider`,`card`]},chevronPosition:{control:`select`,options:[`start`,`end`]},initOpenIndex:{control:`object`},items:{control:`object`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},p={args:{variant:`divider`,default:`<DBAccordionItem>
  Content 1
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 1"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 3
  <template v-slot:header
    ><DBAccordionItemHeader text="Item 3"></DBAccordionItemHeader></template
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:r,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div    ><DBInfotext size="small" semantic="informational" icon="none"   >
                    (Default) Divider
                </DBInfotext><DBAccordion v-bind="args"   >${e.default}</DBAccordion></div>`})},m={args:{variant:`card`,default:`<DBAccordionItem>
  Content 1
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 1"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2"
    ></DBAccordionItemHeader></template></DBAccordionItem
><DBAccordionItem>
  Content 3
  <template v-slot:header
    ><DBAccordionItemHeader text="Item 3"></DBAccordionItemHeader></template
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:r,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div    ><DBInfotext size="small" semantic="informational" icon="none"   >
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
><DBAccordionItem>
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2"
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
                    (Default) Divider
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
><DBAccordionItem>
  Content 2
  <template v-slot:header
    ><DBAccordionItemHeader
      text="Item 2"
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
}`,...m.parameters?.docs?.source}}}})))()}export{u as a,f as i,p as n,g as r,m as t};