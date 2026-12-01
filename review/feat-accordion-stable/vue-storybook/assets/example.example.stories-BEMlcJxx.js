import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./accordion-item-header-DZhz82Y2.js";var i=t({DefaultWithchildren:()=>s,Withtextprop:()=>c,__namedExportsOrder:()=>l,default:()=>o}),a,o,s,c,l;function u(){return(u=e((()=>{n(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/DBAccordionItemHeader/Example`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{text:{control:`text`},showIconLeading:{control:`boolean`},showIconTrailing:{control:`boolean`},id:{control:`text`}}},s={args:{default:`(Default) With children`},render:e=>({components:{DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},c={args:{text:`With text prop`,default:``},render:e=>({components:{DBAccordionItemHeader:r},setup(){return{args:e}},template:`<div    ><DBAccordionItemHeader v-bind="args"   >${e.default}</DBAccordionItemHeader></div>`})},l=[`DefaultWithchildren`,`Withtextprop`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    "default": \`(Default) With children\`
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
    "text": "With text prop",
    "default": \`\`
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
}`,...c.parameters?.docs?.source}}}})))()}export{u as i,c as n,i as r,s as t};