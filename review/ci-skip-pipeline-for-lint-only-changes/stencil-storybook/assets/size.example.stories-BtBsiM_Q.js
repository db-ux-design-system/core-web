import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-D-KC7WGw.js";import{i,n as a,t as o}from"./apply-web-component-args-Bb3OQQfo.js";var s=t({DefaultSmall:()=>u,Full:()=>p,FullUp:()=>_,Large:()=>f,LargeUp:()=>g,Medium:()=>d,MediumUp:()=>h,SmallUp:()=>m,__namedExportsOrder:()=>v,default:()=>l}),c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBDrawer/Container Size`,component:`db-drawer`,parameters:{layout:`centered`},tags:[`autodocs`],args:{onClose:c(),onCancel:c()},argTypes:{open:{control:`boolean`},containerSize:{control:`select`,options:[`small`,`medium`,`large`,`full`]},showSpacing:{control:`boolean`},backdrop:{control:`select`,options:[`none`,`strong`,`weak`,`invisible`]},direction:{control:`select`,options:[`to-left`,`to-right`,`up`,`down`]},variant:{control:`select`,options:[`modal`,`inside`]},position:{control:`select`,options:[`fixed`,`absolute`]},id:{control:`text`},autofocus:{control:`boolean`},onClose:{action:`onClose`},onCancel:{action:`onCancel`}}},u={args:{containerSize:`small`,direction:`to-left`,propOverrides:{id:`drawer-size-small`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-small">Open: (Default) Small</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>(Default) Small</h2></db-drawer-header>(Default) Small`)}</db-drawer></div>`},d={args:{containerSize:`medium`,direction:`to-left`,propOverrides:{id:`drawer-size-medium`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-medium">Open: Medium</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Medium</h2></db-drawer-header>Medium`)}</db-drawer></div>`},f={args:{containerSize:`large`,direction:`to-left`,propOverrides:{id:`drawer-size-large`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-large">Open: Large</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Large</h2></db-drawer-header>Large`)}</db-drawer></div>`},p={args:{containerSize:`full`,direction:`to-left`,propOverrides:{id:`drawer-size-full`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-full">Open: Full</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Full</h2></db-drawer-header>Full`)}</db-drawer></div>`},m={args:{containerSize:`small`,direction:`up`,propOverrides:{id:`drawer-size-small-up`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-small-up">Open: Small (Up)</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Small (Up)</h2></db-drawer-header>Small (Up)`)}</db-drawer></div>`},h={args:{containerSize:`medium`,direction:`up`,propOverrides:{id:`drawer-size-medium-up`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-medium-up">Open: Medium (Up)</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Medium (Up)</h2></db-drawer-header>Medium (Up)`)}</db-drawer></div>`},g={args:{containerSize:`large`,direction:`up`,propOverrides:{id:`drawer-size-large-up`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-large-up">Open: Large (Up)</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Large (Up)</h2></db-drawer-header>Large (Up)`)}</db-drawer></div>`},_={args:{containerSize:`full`,direction:`up`,propOverrides:{id:`drawer-size-full-up`}},render:({children:e,...t})=>r`<div><db-button command="show-modal" commandfor="drawer-size-full-up">Open: Full (Up)</db-button><db-drawer ${a(t)}>${i(`<db-drawer-header slot="header" close-button-text="Close"><h2>Full (Up)</h2></db-drawer-header>Full (Up)`)}</db-drawer></div>`},v=[`DefaultSmall`,`Medium`,`Large`,`Full`,`SmallUp`,`MediumUp`,`LargeUp`,`FullUp`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "small",
    "direction": "to-left",
    "propOverrides": {
      id: 'drawer-size-small'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-small">Open: (Default) Small</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>(Default) Small</h2></db-drawer-header>(Default) Small\`)}</db-drawer></div>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "medium",
    "direction": "to-left",
    "propOverrides": {
      id: 'drawer-size-medium'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-medium">Open: Medium</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Medium</h2></db-drawer-header>Medium\`)}</db-drawer></div>\`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "large",
    "direction": "to-left",
    "propOverrides": {
      id: 'drawer-size-large'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-large">Open: Large</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Large</h2></db-drawer-header>Large\`)}</db-drawer></div>\`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "full",
    "direction": "to-left",
    "propOverrides": {
      id: 'drawer-size-full'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-full">Open: Full</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Full</h2></db-drawer-header>Full\`)}</db-drawer></div>\`
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "small",
    "direction": "up",
    "propOverrides": {
      id: 'drawer-size-small-up'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-small-up">Open: Small (Up)</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Small (Up)</h2></db-drawer-header>Small (Up)\`)}</db-drawer></div>\`
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "medium",
    "direction": "up",
    "propOverrides": {
      id: 'drawer-size-medium-up'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-medium-up">Open: Medium (Up)</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Medium (Up)</h2></db-drawer-header>Medium (Up)\`)}</db-drawer></div>\`
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "large",
    "direction": "up",
    "propOverrides": {
      id: 'drawer-size-large-up'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-large-up">Open: Large (Up)</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Large (Up)</h2></db-drawer-header>Large (Up)\`)}</db-drawer></div>\`
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    "containerSize": "full",
    "direction": "up",
    "propOverrides": {
      id: 'drawer-size-full-up'
    }
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div><db-button command="show-modal" commandfor="drawer-size-full-up">Open: Full (Up)</db-button><db-drawer \${spreadArgs(args)}>\${unsafeHTML(\`<db-drawer-header slot="header" close-button-text="Close"><h2>Full (Up)</h2></db-drawer-header>Full (Up)\`)}</db-drawer></div>\`
}`,..._.parameters?.docs?.source}}}})))()}export{g as a,m as c,f as i,y as l,p as n,d as o,_ as r,h as s,u as t,s as u};