import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./button-CV79oHU-.js";import{n as i,t as a}from"./drawer-header-BMmfsVBU.js";import{n as o,t as s}from"./drawer-qI6tT8eh.js";import{c,d as l,f as u,i as d,l as f,m as p,n as m,p as h,r as g,s as _,t as v,u as y}from"./table-BXM26HU5.js";var b=t({TableinDrawer:()=>C,__namedExportsOrder:()=>w,default:()=>S}),x,S,C,w;function T(){return(T=e((()=>{n(),i(),o(),_(),h(),g(),l(),f(),v(),{fn:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/DBTable/Table in Drawer`,component:m,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{id:{control:`text`},caption:{control:`text`},captionPlain:{control:`text`},data:{control:`object`},divider:{control:`select`,options:[`none`,`both`,`horizontal`,`vertical`]},showCaption:{control:`boolean`},size:{control:`select`,options:[`x-small`,`small`,`medium`,`large`]},variant:{control:`select`,options:[`flat`,`zebra`,`spaced`]},mobileVariant:{control:`select`,options:[`table`,`list`]},stickyHeader:{control:`select`,options:[`none`,`both`,`horizontal`,`vertical`]},columnSizes:{control:`object`}}},C={args:{divider:`both`,captionPlain:`Outer table`,columnSizes:{0:`1fr`,1:`3fr`},default:`<DBTableHead
  ><DBTableRow
    ><DBTableHeaderCell scope="col"> Number </DBTableHeaderCell
    ><DBTableHeaderCell scope="col"> Details </DBTableHeaderCell></DBTableRow
  ></DBTableHead
><DBTableBody
  ><DBTableRow
    ><DBTableDataCell>34621 234</DBTableDataCell
    ><DBTableDataCell
      ><DBButton
        command="show-modal"
        commandfor="table-in-drawer"
        variant="ghost"
      >
        Show details </DBButton
      ><DBDrawer
        containerSize="medium"
        :propOverrides="{
  id: 'table-in-drawer'
}"
        ><DBTable variant="spaced" divider="none" captionPlain="Table in drawer"
          ><DBTableHead
            ><DBTableRow
              ><DBTableHeaderCell scope="col"> Lorem </DBTableHeaderCell
              ><DBTableHeaderCell scope="col"> Ipsum </DBTableHeaderCell
              ><DBTableHeaderCell scope="col">
                Dolor
              </DBTableHeaderCell></DBTableRow
            ></DBTableHead
          ><DBTableBody
            ><DBTableRow
              ><DBTableDataCell> Dolor sit amet </DBTableDataCell
              ><DBTableDataCell> Consectetur </DBTableDataCell
              ><DBTableDataCell> Adipiscing </DBTableDataCell></DBTableRow
            ><DBTableRow
              ><DBTableDataCell> Sed do eiusmod </DBTableDataCell
              ><DBTableDataCell> Tempor incididunt </DBTableDataCell
              ><DBTableDataCell> Ut labore </DBTableDataCell></DBTableRow
            ><DBTableRow
              ><DBTableDataCell> Ut labore et </DBTableDataCell
              ><DBTableDataCell> Dolore magna </DBTableDataCell
              ><DBTableDataCell> Aliqua </DBTableDataCell></DBTableRow
            ><DBTableRow
              ><DBTableDataCell> Ut enim ad </DBTableDataCell
              ><DBTableDataCell> Minim veniam </DBTableDataCell
              ><DBTableDataCell> Quis nostrud </DBTableDataCell></DBTableRow
            ></DBTableBody
          ></DBTable
        ><template v-slot:header
          ><DBDrawerHeader closeButtonText="Close"
            ><h2>Details</h2></DBDrawerHeader
          ></template
        ></DBDrawer
      ></DBTableDataCell
    ></DBTableRow
  ><DBTableRow
    ><DBTableDataCell>34621 235</DBTableDataCell
    ><DBTableDataCell>No details</DBTableDataCell></DBTableRow
  ><DBTableRow
    ><DBTableDataCell>34621 236</DBTableDataCell
    ><DBTableDataCell>No details</DBTableDataCell></DBTableRow
  ></DBTableBody
>`},render:e=>({components:{DBTable:m,DBButton:r,DBDrawerHeader:a,DBDrawer:s,DBTableBody:c,DBTableDataCell:p,DBTableHead:d,DBTableHeaderCell:u,DBTableRow:y},setup(){return{args:e}},template:`<DBTable v-bind="args"   >${e.default}</DBTable>`})},w=[`TableinDrawer`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    "divider": "both",
    "captionPlain": "Outer table",
    "columnSizes": {
      0: '1fr',
      1: '3fr'
    },
    "default": \`<DBTableHead
  ><DBTableRow
    ><DBTableHeaderCell scope="col"> Number </DBTableHeaderCell
    ><DBTableHeaderCell scope="col"> Details </DBTableHeaderCell></DBTableRow
  ></DBTableHead
><DBTableBody
  ><DBTableRow
    ><DBTableDataCell>34621 234</DBTableDataCell
    ><DBTableDataCell
      ><DBButton
        command="show-modal"
        commandfor="table-in-drawer"
        variant="ghost"
      >
        Show details </DBButton
      ><DBDrawer
        containerSize="medium"
        :propOverrides="{
  id: 'table-in-drawer'
}"
        ><DBTable variant="spaced" divider="none" captionPlain="Table in drawer"
          ><DBTableHead
            ><DBTableRow
              ><DBTableHeaderCell scope="col"> Lorem </DBTableHeaderCell
              ><DBTableHeaderCell scope="col"> Ipsum </DBTableHeaderCell
              ><DBTableHeaderCell scope="col">
                Dolor
              </DBTableHeaderCell></DBTableRow
            ></DBTableHead
          ><DBTableBody
            ><DBTableRow
              ><DBTableDataCell> Dolor sit amet </DBTableDataCell
              ><DBTableDataCell> Consectetur </DBTableDataCell
              ><DBTableDataCell> Adipiscing </DBTableDataCell></DBTableRow
            ><DBTableRow
              ><DBTableDataCell> Sed do eiusmod </DBTableDataCell
              ><DBTableDataCell> Tempor incididunt </DBTableDataCell
              ><DBTableDataCell> Ut labore </DBTableDataCell></DBTableRow
            ><DBTableRow
              ><DBTableDataCell> Ut labore et </DBTableDataCell
              ><DBTableDataCell> Dolore magna </DBTableDataCell
              ><DBTableDataCell> Aliqua </DBTableDataCell></DBTableRow
            ><DBTableRow
              ><DBTableDataCell> Ut enim ad </DBTableDataCell
              ><DBTableDataCell> Minim veniam </DBTableDataCell
              ><DBTableDataCell> Quis nostrud </DBTableDataCell></DBTableRow
            ></DBTableBody
          ></DBTable
        ><template v-slot:header
          ><DBDrawerHeader closeButtonText="Close"
            ><h2>Details</h2></DBDrawerHeader
          ></template
        ></DBDrawer
      ></DBTableDataCell
    ></DBTableRow
  ><DBTableRow
    ><DBTableDataCell>34621 235</DBTableDataCell
    ><DBTableDataCell>No details</DBTableDataCell></DBTableRow
  ><DBTableRow
    ><DBTableDataCell>34621 236</DBTableDataCell
    ><DBTableDataCell>No details</DBTableDataCell></DBTableRow
  ></DBTableBody
>\`
  },
  render: (args: any) => ({
    components: {
      DBTable,
      DBButton,
      DBDrawerHeader,
      DBDrawer,
      DBTableBody,
      DBTableDataCell,
      DBTableHead,
      DBTableHeaderCell,
      DBTableRow
    },
    setup() {
      return {
        args
      };
    },
    template: \`<DBTable v-bind="args"   >\${args.default}</DBTable>\`
  })
}`,...C.parameters?.docs?.source}}}})))()}export{T as n,b as r,C as t};