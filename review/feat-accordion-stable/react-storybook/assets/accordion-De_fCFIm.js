import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{C as r,T as i,_ as a,b as o,r as s,w as c}from"./utils-u-Vdavx5.js";import{n as l,t as u}from"./accordion-item-header-DirXvh0y.js";import{n as d,t as f}from"./accordion-item-Bt9drjxy.js";function p(e,t){let n=(0,m.useId)(),i=(0,m.useRef)(null),a=t||i,[l,d]=(0,m.useState)(()=>``),[p,g]=(0,m.useState)(()=>!1),[_,v]=(0,m.useState)(()=>!1);function y(){return a.current?Array.from(a.current.getElementsByTagName(`details`)).filter(e=>e.parentElement?.classList.contains(`db-accordion-item`)&&e.closest(`.db-accordion`)===a.current):[]}return(0,m.useEffect)(()=>{g(!0),v(!0)},[]),(0,m.useEffect)(()=>{p&&a.current&&(e.behavior===`single`?e.name?l!==e.name&&d(e.name):d(`accordion-${n}`):d(``))},[p,e.name,e.behavior]),(0,m.useEffect)(()=>{if(a.current)for(let e of y())l===``?e.removeAttribute(`name`):e.name=l??``},[a.current,l]),(0,m.useEffect)(()=>{if(a.current&&_){let t=o(e.initOpenIndex);if(t.length>0){let n=e.behavior===`single`&&t.length>1?[t[0]]:t;y().forEach((e,t)=>{n?.includes(t)&&(e.open=!0)})}v(!1)}},[a.current,_,e.initOpenIndex]),(0,h.jsx)(`ul`,{ref:a,...r(e,[`data-icon-variant`,`data-icon-variant-before`,`data-icon-variant-after`,`data-icon-weight`,`data-icon-weight-before`,`data-icon-weight-after`,`data-interactive`,`data-force-mobile`,`data-color`,`data-container-color`,`data-bg-color`,`data-on-bg-color`,`data-color-scheme`,`data-font-size`,`data-headline-size`,`data-divider`,`data-focus`,`data-font`,`data-density`]),id:e.id??e.propOverrides?.id,...c(e,[`data-icon-variant`,`data-icon-variant-before`,`data-icon-variant-after`,`data-icon-weight`,`data-icon-weight-before`,`data-icon-weight-after`,`data-interactive`,`data-force-mobile`,`data-color`,`data-container-color`,`data-bg-color`,`data-on-bg-color`,`data-color-scheme`,`data-font-size`,`data-headline-size`,`data-divider`,`data-focus`,`data-font`,`data-density`]),className:s(`db-accordion`,e.className),"data-variant":e.variant,"data-chevron-position":e.chevronPosition,children:e.items?(0,h.jsx)(h.Fragment,{children:o(e.items)?.map((e,t)=>(0,h.jsx)(f,{disabled:e.disabled,text:e.text,header:(0,h.jsx)(u,{text:e.header?.text??e.headlinePlain,iconLeading:e.header?.iconLeading,iconTrailing:e.header?.iconTrailing,showIconLeading:e.header?.showIconLeading,showIconTrailing:e.header?.showIconTrailing})},`accordion-item-${t}`))}):(0,h.jsx)(h.Fragment,{children:e.children})})}var m,h,g;function _(){return(_=e((()=>{t(),i(),m=t(),a(),l(),d(),h=n(),g=(0,m.forwardRef)(p),g.__docgenInfo={description:``,methods:[],displayName:`DBAccordion`,props:{initOpenIndex:{required:!1,tsType:{name:`union`,raw:`number[] | string`,elements:[{name:`Array`,elements:[{name:`number`}],raw:`number[]`},{name:`string`}]},description:'The index of items which should be open when loading the accordion.\nAccepts an array or a JSON string (e.g. `"[0, 2]"`) for HTML attributes.'},items:{required:!1,tsType:{name:`union`,raw:`DBAccordionItemData[] | string`,elements:[{name:`Array`,elements:[{name:`intersection`,raw:`Omit<DBAccordionItemDefaultProps, 'header'> & {
  header?: Pick<DBAccordionItemHeaderProps, 'text' | 'iconLeading' | 'iconTrailing' | 'showIconLeading' | 'showIconTrailing'>;
}`,elements:[{name:`Omit`,elements:[{name:`intersection`,raw:`{
  /**
   * Initial state for the accordion item
   */
  defaultOpen?: boolean;
  /**
   * State for the accordion item. A controlled item has to follow \`onToggle\`,
   * because the browser also closes it natively, e.g. when a sibling of an
   * accordion with \`behavior="single"\` opens.
   */
  open?: boolean | string;
  /**
   * The disabled attribute can be set to keep a user from clicking on the element.
   * @deprecated Don't render content that is not available, or explain inside the item why it isn't. \`<summary>\` has no native disabled state: keyboard, find-in-page and \`behavior="single"\` still toggle the item. Will be removed in the next major version.
   */
  disabled?: boolean | string;
  /**
   * Content of the summary as slot, use \`DBAccordionItemHeader\`.
   * Phrasing content only: no headings and no interactive elements
   * (buttons, links, inputs), because the summary is exposed as a button.
   * Don't combine it with the deprecated \`headline\` or \`headlinePlain\`.
   */
  header?: any;
  /**
   * Title of the accordion-item as slot
   * @deprecated Use \`header\` with \`DBAccordionItemHeader\` instead. Will be removed in the next major version.
   */
  headline?: any;
  /**
   * Title of the accordion-item as plain text
   * @deprecated Use \`header\` with \`DBAccordionItemHeader\` (e.g. its \`text\` property) instead. Will be removed in the next major version.
   */
  headlinePlain?: string;
} & TextProps`,elements:[{name:`signature`,type:`object`,raw:`{
  /**
   * Initial state for the accordion item
   */
  defaultOpen?: boolean;
  /**
   * State for the accordion item. A controlled item has to follow \`onToggle\`,
   * because the browser also closes it natively, e.g. when a sibling of an
   * accordion with \`behavior="single"\` opens.
   */
  open?: boolean | string;
  /**
   * The disabled attribute can be set to keep a user from clicking on the element.
   * @deprecated Don't render content that is not available, or explain inside the item why it isn't. \`<summary>\` has no native disabled state: keyboard, find-in-page and \`behavior="single"\` still toggle the item. Will be removed in the next major version.
   */
  disabled?: boolean | string;
  /**
   * Content of the summary as slot, use \`DBAccordionItemHeader\`.
   * Phrasing content only: no headings and no interactive elements
   * (buttons, links, inputs), because the summary is exposed as a button.
   * Don't combine it with the deprecated \`headline\` or \`headlinePlain\`.
   */
  header?: any;
  /**
   * Title of the accordion-item as slot
   * @deprecated Use \`header\` with \`DBAccordionItemHeader\` instead. Will be removed in the next major version.
   */
  headline?: any;
  /**
   * Title of the accordion-item as plain text
   * @deprecated Use \`header\` with \`DBAccordionItemHeader\` (e.g. its \`text\` property) instead. Will be removed in the next major version.
   */
  headlinePlain?: string;
}`,signature:{properties:[{key:`defaultOpen`,value:{name:`boolean`,required:!1},description:`Initial state for the accordion item`},{key:`open`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:'State for the accordion item. A controlled item has to follow `onToggle`,\nbecause the browser also closes it natively, e.g. when a sibling of an\naccordion with `behavior="single"` opens.'},{key:`disabled`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:"The disabled attribute can be set to keep a user from clicking on the element.\n@deprecated Don't render content that is not available, or explain inside the item why it isn't. `<summary>` has no native disabled state: keyboard, find-in-page and `behavior=\"single\"` still toggle the item. Will be removed in the next major version."},{key:`header`,value:{name:`any`,required:!1},description:"Content of the summary as slot, use `DBAccordionItemHeader`.\nPhrasing content only: no headings and no interactive elements\n(buttons, links, inputs), because the summary is exposed as a button.\nDon't combine it with the deprecated `headline` or `headlinePlain`."},{key:`headline`,value:{name:`any`,required:!1},description:"Title of the accordion-item as slot\n@deprecated Use `header` with `DBAccordionItemHeader` instead. Will be removed in the next major version."},{key:`headlinePlain`,value:{name:`string`,required:!1},description:"Title of the accordion-item as plain text\n@deprecated Use `header` with `DBAccordionItemHeader` (e.g. its `text` property) instead. Will be removed in the next major version."}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.
   */
  text?: string;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!1},description:`Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.`}]}}]},{name:`literal`,value:`'header'`}],raw:`Omit<DBAccordionItemDefaultProps, 'header'>`},{name:`signature`,type:`object`,raw:`{
  header?: Pick<DBAccordionItemHeaderProps, 'text' | 'iconLeading' | 'iconTrailing' | 'showIconLeading' | 'showIconTrailing'>;
}`,signature:{properties:[{key:`header`,value:{name:`Pick`,elements:[{name:`intersection`,raw:`DBAccordionItemHeaderDefaultProps & TextProps & GlobalProps & IconLeadingProps & IconTrailingProps & ShowIconLeadingProps & ShowIconTrailingProps & StartSlotProps & EndSlotProps`,elements:[{name:`signature`,type:`object`,raw:`{}`,signature:{properties:[]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.
   */
  text?: string;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!1},description:`Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.`}]}},{name:`GlobalProps`},{name:`signature`,type:`object`,raw:`{
  /**
   * Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.
   */
  iconLeading?: IconTypes;
}`,signature:{properties:[{key:`iconLeading`,value:{name:`IconTypes`,required:!1},description:`Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.
   */
  iconTrailing?: IconTypes;
}`,signature:{properties:[{key:`iconTrailing`,value:{name:`IconTypes`,required:!1},description:`Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Enables or disables the visibility of the leading icon.
   * For many components this property is optional to reflect Figma properties.
   */
  showIconLeading?: boolean | string;
}`,signature:{properties:[{key:`showIconLeading`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:`Enables or disables the visibility of the leading icon.
For many components this property is optional to reflect Figma properties.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Enables or disables the visibility of the trailing icon.
   * For many components this property is optional to reflect Figma properties.
   */
  showIconTrailing?: boolean | string;
}`,signature:{properties:[{key:`showIconTrailing`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:`Enables or disables the visibility of the trailing icon.
For many components this property is optional to reflect Figma properties.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Slot for start content, for example add a custom component between an icon and a label.
   */
  startSlot?: any;
}`,signature:{properties:[{key:`startSlot`,value:{name:`any`,required:!1},description:`Slot for start content, for example add a custom component between an icon and a label.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Slot for end content, for example add a custom component between an icon and a label.
   */
  endSlot?: any;
}`,signature:{properties:[{key:`endSlot`,value:{name:`any`,required:!1},description:`Slot for end content, for example add a custom component between an icon and a label.`}]}}]},{name:`union`,raw:`'text' | 'iconLeading' | 'iconTrailing' | 'showIconLeading' | 'showIconTrailing'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'iconLeading'`},{name:`literal`,value:`'iconTrailing'`},{name:`literal`,value:`'showIconLeading'`},{name:`literal`,value:`'showIconTrailing'`}]}],raw:`Pick<DBAccordionItemHeaderProps, 'text' | 'iconLeading' | 'iconTrailing' | 'showIconLeading' | 'showIconTrailing'>`,required:!1}}]}}]}],raw:`DBAccordionItemData[]`},{name:`string`}]},description:"Alternative to pass in a simple representation of accordion items.\nUse `header` (properties of `DBAccordionItemHeader`) for the summary content."},name:{required:!1,tsType:{name:`string`},description:`Set details name for exclusive accordions, see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details#name`},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(openAccordionItemIds: string[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},name:`openAccordionItemIds`}],return:{name:`void`}}},description:`Informs about the changes in the internal state, which item is open`},variant:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof AccordionVariantList)[number]`},description:`Defines the display of the accordion and the items:
"divider": with a dividing line between the items
"card": w/o dividing line, but items are shown in the card variant`},children:{required:!1,tsType:{name:`any`},description:`default slot`},className:{required:!1,tsType:{name:`string`},description:`React specific for adding className to the component.`},class:{required:!1,tsType:{name:`union`,raw:`string | any`,elements:[{name:`string`},{name:`any`}]},description:`Workaround for TypeScript using class for all components.`},id:{required:!1,tsType:{name:`string`},description:`[ID](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id) of the component, generated automatically for some components as a fallback if unset.`},autofocus:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`Before using please check for the [accessibility concerns](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus#accessibility_concerns)`},propOverrides:{required:!1,tsType:{name:`Pick`,elements:[{name:`GlobalProps`},{name:`literal`,value:`'id'`}],raw:`Pick<GlobalProps, 'id'>`},description:`Allows overriding specific props on nested elements or internal component structure. Currently only supports propOverrides.id`},behavior:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof CollapsibleBehaviorList)[number]`},description:`To allow multiple items open at the same time or only 1 item
@default 'multiple'`},chevronPosition:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof ChevronPositionList)[number]`},description:"Position of the chevron that indicates the open state. Default: `end`."}}}})))()}export{_ as n,g as t};