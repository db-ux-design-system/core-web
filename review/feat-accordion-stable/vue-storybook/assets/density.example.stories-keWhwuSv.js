import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-BogFB-bK.js";import{n as i,t as a}from"./accordion-item-D9E2tvC5.js";import{n as o,t as s}from"./accordion-Qo52AO_9.js";import{n as c,t as l}from"./infotext-DvUfqxTs.js";var u=t({Expressive:()=>h,Functional:()=>p,Regular:()=>m,__namedExportsOrder:()=>g,default:()=>f}),d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),c(),o(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/DBAccordion/Density`,component:s,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{behavior:{control:`select`,options:[`multiple`,`single`]},variant:{control:`select`,options:[`divider`,`card`]},chevronPosition:{control:`select`,options:[`start`,`end`]},initOpenIndex:{control:`object`},items:{control:`object`},name:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`}}},p={args:{default:`<DBAccordionItem>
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
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:r,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div data-density="functional"   ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Functional
                </DBInfotext><DBAccordion v-bind="args"   >${e.default}</DBAccordion></div>`})},m={args:{default:`<DBAccordionItem>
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
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:r,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div data-density="regular"   ><DBInfotext size="small" semantic="informational" icon="none"   >
                    (Default) Regular
                </DBInfotext><DBAccordion v-bind="args"   >${e.default}</DBAccordion></div>`})},h={args:{default:`<DBAccordionItem>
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
></DBAccordionItem>`},render:e=>({components:{DBAccordion:s,DBAccordionItemHeader:r,DBAccordionItem:a,DBInfotext:l},setup(){return{args:e}},template:`<div data-density="expressive"   ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Expressive
                </DBInfotext><DBAccordion v-bind="args"   >${e.default}</DBAccordion></div>`})},g=[`Functional`,`Regular`,`Expressive`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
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
    template: \`<div data-density="functional"   ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Functional
                </DBInfotext><DBAccordion v-bind="args"   >\${args.default}</DBAccordion></div>\`
  })
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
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
    template: \`<div data-density="regular"   ><DBInfotext size="small" semantic="informational" icon="none"   >
                    (Default) Regular
                </DBInfotext><DBAccordion v-bind="args"   >\${args.default}</DBAccordion></div>\`
  })
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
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
    template: \`<div data-density="expressive"   ><DBInfotext size="small" semantic="informational" icon="none"   >
                    Expressive
                </DBInfotext><DBAccordion v-bind="args"   >\${args.default}</DBAccordion></div>\`
  })
}`,...h.parameters?.docs?.source}}}})))()}export{_ as a,u as i,p as n,m as r,h as t};