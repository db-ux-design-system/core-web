import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as n,et as r}from"./iframe-D-KC7WGw.js";import{i,n as a,t as o}from"./apply-web-component-args-Bb3OQQfo.js";var s=t({Full:()=>u,FullwithMeta:()=>p,Large:()=>f,LargewithMeta:()=>h,Medium:()=>d,MediumwithMeta:()=>m,__namedExportsOrder:()=>g,default:()=>l}),c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DBControlPanelDesktop/Width`,component:`db-control-panel-desktop`,parameters:{layout:`centered`},tags:[`autodocs`],args:{onExpandButtonTooltipFn:c()},argTypes:{width:{control:`select`,options:[`full`,`medium`,`large`,`small`]},orientation:{control:`select`,options:[`horizontal`,`vertical`]},expanded:{control:`boolean`},expandButtonTooltip:{control:`text`},id:{control:`text`},autofocus:{control:`boolean`},onExpandButtonTooltipFn:{action:`onExpandButtonTooltipFn`}}},u={args:{orientation:`horizontal`},render:({children:e,...t})=>r`<div style="width: 100%; display: block"><db-control-panel-desktop ${a(t)}>${i(`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-navigation aria-label="Full"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Full</a></db-control-panel-navigation-item></db-control-panel-navigation>`)}</db-control-panel-desktop></div>`},d={args:{orientation:`horizontal`,width:`medium`},render:({children:e,...t})=>r`<div style="width: 100%; display: block"><db-control-panel-desktop ${a(t)}>${i(`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-navigation aria-label="Medium"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Medium</a></db-control-panel-navigation-item></db-control-panel-navigation>`)}</db-control-panel-desktop></div>`},f={args:{orientation:`horizontal`,width:`large`},render:({children:e,...t})=>r`<div style="width: 100%; display: block"><db-control-panel-desktop ${a(t)}>${i(`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-navigation aria-label="Large"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Large</a></db-control-panel-navigation-item></db-control-panel-navigation>`)}</db-control-panel-desktop></div>`},p={args:{orientation:`horizontal`},render:({children:e,...t})=>r`<div style="width: 100%; display: block"><db-control-panel-desktop ${a(t)}>${i(`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-meta slot="meta"><db-link href="#">Imprint</db-link><db-link href="#">Help</db-link></db-control-panel-meta><db-control-panel-navigation aria-label="Full with Meta"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Full</a></db-control-panel-navigation-item></db-control-panel-navigation>`)}</db-control-panel-desktop></div>`},m={args:{orientation:`horizontal`,width:`medium`},render:({children:e,...t})=>r`<div style="width: 100%; display: block"><db-control-panel-desktop ${a(t)}>${i(`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-meta slot="meta"><db-link href="#">Imprint</db-link><db-link href="#">Help</db-link></db-control-panel-meta><db-control-panel-navigation aria-label="Medium with Meta"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Medium</a></db-control-panel-navigation-item></db-control-panel-navigation>`)}</db-control-panel-desktop></div>`},h={args:{orientation:`horizontal`,width:`large`},render:({children:e,...t})=>r`<div style="width: 100%; display: block"><db-control-panel-desktop ${a(t)}>${i(`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-meta slot="meta"><db-link href="#">Imprint</db-link><db-link href="#">Help</db-link></db-control-panel-meta><db-control-panel-navigation aria-label="Large with Meta"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Large</a></db-control-panel-navigation-item></db-control-panel-navigation>`)}</db-control-panel-desktop></div>`},g=[`Full`,`Medium`,`Large`,`FullwithMeta`,`MediumwithMeta`,`LargewithMeta`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    "orientation": "horizontal"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div style="width: 100%; display: block"><db-control-panel-desktop \${spreadArgs(args)}>\${unsafeHTML(\`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-navigation aria-label="Full"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Full</a></db-control-panel-navigation-item></db-control-panel-navigation>\`)}</db-control-panel-desktop></div>\`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    "orientation": "horizontal",
    "width": "medium"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div style="width: 100%; display: block"><db-control-panel-desktop \${spreadArgs(args)}>\${unsafeHTML(\`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-navigation aria-label="Medium"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Medium</a></db-control-panel-navigation-item></db-control-panel-navigation>\`)}</db-control-panel-desktop></div>\`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    "orientation": "horizontal",
    "width": "large"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div style="width: 100%; display: block"><db-control-panel-desktop \${spreadArgs(args)}>\${unsafeHTML(\`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-navigation aria-label="Large"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Large</a></db-control-panel-navigation-item></db-control-panel-navigation>\`)}</db-control-panel-desktop></div>\`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    "orientation": "horizontal"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div style="width: 100%; display: block"><db-control-panel-desktop \${spreadArgs(args)}>\${unsafeHTML(\`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-meta slot="meta"><db-link href="#">Imprint</db-link><db-link href="#">Help</db-link></db-control-panel-meta><db-control-panel-navigation aria-label="Full with Meta"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Full</a></db-control-panel-navigation-item></db-control-panel-navigation>\`)}</db-control-panel-desktop></div>\`
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    "orientation": "horizontal",
    "width": "medium"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div style="width: 100%; display: block"><db-control-panel-desktop \${spreadArgs(args)}>\${unsafeHTML(\`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-meta slot="meta"><db-link href="#">Imprint</db-link><db-link href="#">Help</db-link></db-control-panel-meta><db-control-panel-navigation aria-label="Medium with Meta"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Medium</a></db-control-panel-navigation-item></db-control-panel-navigation>\`)}</db-control-panel-desktop></div>\`
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    "orientation": "horizontal",
    "width": "large"
  },
  render: ({
    children,
    ...args
  }: any) => html\`<div style="width: 100%; display: block"><db-control-panel-desktop \${spreadArgs(args)}>\${unsafeHTML(\`<db-control-panel-brand slot="brand" data-logo="db-systel"></db-control-panel-brand><db-control-panel-meta slot="meta"><db-link href="#">Imprint</db-link><db-link href="#">Help</db-link></db-control-panel-meta><db-control-panel-navigation aria-label="Large with Meta"><db-control-panel-navigation-item icon="x_placeholder"><a href="#">Large</a></db-control-panel-navigation-item></db-control-panel-navigation>\`)}</db-control-panel-desktop></div>\`
}`,...h.parameters?.docs?.source}}}})))()}export{d as a,s as c,h as i,p as n,m as o,f as r,_ as s,u as t};