import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{K as t,L as n}from"./iframe-Cwghj7U9.js";import{C as r,T as i,_ as a,o,r as s,w as c}from"./utils-BJhdnX3P.js";import{O as l,b as u}from"./constants-DUDE41-i.js";import{n as d,t as f}from"./tooltip-lD4VYO3m.js";function p(e,t){let n=(0,m.useRef)(null),i=t||n;function a(t){t&&(t.stopPropagation(),e.onRemove&&e.onRemove(t))}function l(){return e.removeButton?e.removeButton:u}return(0,h.jsxs)(`div`,{ref:i,...r(e,[`data-icon-variant`,`data-icon-variant-before`,`data-icon-variant-after`,`data-icon-weight`,`data-icon-weight-before`,`data-icon-weight-after`,`data-interactive`,`data-force-mobile`,`data-color`,`data-container-color`,`data-bg-color`,`data-on-bg-color`,`data-color-scheme`,`data-font-size`,`data-headline-size`,`data-divider`,`data-focus`,`data-font`,`data-density`,`onRemove`]),id:e.id??e.propOverrides?.id,...c(e,[`data-icon-variant`,`data-icon-variant-before`,`data-icon-variant-after`,`data-icon-weight`,`data-icon-weight-before`,`data-icon-weight-after`,`data-interactive`,`data-force-mobile`,`data-color`,`data-container-color`,`data-bg-color`,`data-on-bg-color`,`data-color-scheme`,`data-font-size`,`data-headline-size`,`data-divider`,`data-focus`,`data-font`,`data-density`]),className:s(`db-tag`,e.className),"data-semantic":e.semantic,"data-emphasis":e.emphasis,"data-icon":e.icon,"data-show-check-state":o(e.showCheckState??!0,`showCheckState`),"data-show-icon":o(e.showIcon,`showIcon`),"data-no-text":o(e.noText,`noText`),"data-overflow":o(e.overflow,`overflow`),children:[(0,h.jsx)(h.Fragment,{children:e.content}),e.text?(0,h.jsx)(h.Fragment,{children:e.text}):null,e.children,e.behavior===`removable`?(0,h.jsxs)(`button`,{className:`db-button db-tab-remove-button`,"data-icon":`cross`,"data-size":`small`,"data-no-text":`true`,"data-variant":`ghost`,type:`button`,id:e.propOverrides?.removeButton?.id,onClick:e=>a(e),children:[l(),(0,h.jsx)(f,{variant:`label`,propOverrides:{id:e.propOverrides?.removeButton?.tooltip?.id},className:e.propOverrides?.removeButton?.tooltip?.className,emphasis:e.propOverrides?.removeButton?.tooltip?.emphasis,placement:e.propOverrides?.removeButton?.tooltip?.placement,showArrow:e.propOverrides?.removeButton?.tooltip?.showArrow,wrap:e.propOverrides?.removeButton?.tooltip?.wrap,animation:e.propOverrides?.removeButton?.tooltip?.animation,delay:e.propOverrides?.removeButton?.tooltip?.delay,width:e.propOverrides?.removeButton?.tooltip?.width,children:l()})]}):null]})}var m,h,g;function _(){return(_=e((()=>{t(),i(),m=t(),l(),a(),d(),h=n(),g=(0,m.forwardRef)(p),g.__docgenInfo={description:``,methods:[],displayName:`DBTag`,props:{behavior:{required:!1,tsType:{name:`union`,raw:`TagBehaviorType | string`,elements:[{name:`unknown[number]`,raw:`(typeof TagBehaviorList)[number]`},{name:`string`}]},description:`Defines the behavior of the component:
- static: default behavior without remove button
 - removable: add a remove button at the end of the tag`},removeButton:{required:!1,tsType:{name:`string`},description:'Text of the remove button, shown with `behavior="removable"`.\nUsed as its accessible name and as the text of its tooltip. Default: `Remove`.'},showCheckState:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`Enable/Disable icon for checkbox/radio inside tag.`},text:{required:!1,tsType:{name:`string`},description:`Alternative for children to set content as property.`},value:{required:!1,tsType:{name:`string`},description:`If "interactive" is set to true, you can pass a value to the underlying checkbox or radio input.`},children:{required:!1,tsType:{name:`any`},description:`default slot`},className:{required:!1,tsType:{name:`string`},description:`React specific for adding className to the component.`},class:{required:!1,tsType:{name:`union`,raw:`string | any`,elements:[{name:`string`},{name:`any`}]},description:`Workaround for TypeScript using class for all components.`},id:{required:!1,tsType:{name:`string`},description:`[ID](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id) of the component, generated automatically for some components as a fallback if unset.`},autofocus:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`Before using please check for the [accessibility concerns](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/autofocus#accessibility_concerns)`},propOverrides:{required:!1,tsType:{name:`intersection`,raw:`PropOverridesType & {
  removeButton?: PropOverridesType & {
    tooltip?: Pick<DBTooltipProps, 'id' | 'className' | 'emphasis' | 'placement' | 'showArrow' | 'wrap' | 'animation' | 'delay' | 'width'>;
  };
}`,elements:[{name:`Pick`,elements:[{name:`GlobalProps`},{name:`literal`,value:`'id'`}],raw:`Pick<GlobalProps, 'id'>`},{name:`signature`,type:`object`,raw:`{
  removeButton?: PropOverridesType & {
    tooltip?: Pick<DBTooltipProps, 'id' | 'className' | 'emphasis' | 'placement' | 'showArrow' | 'wrap' | 'animation' | 'delay' | 'width'>;
  };
}`,signature:{properties:[{key:`removeButton`,value:{name:`intersection`,raw:`PropOverridesType & {
  tooltip?: Pick<DBTooltipProps, 'id' | 'className' | 'emphasis' | 'placement' | 'showArrow' | 'wrap' | 'animation' | 'delay' | 'width'>;
}`,elements:[{name:`Pick`,elements:[{name:`GlobalProps`},{name:`literal`,value:`'id'`}],raw:`Pick<GlobalProps, 'id'>`},{name:`signature`,type:`object`,raw:`{
  tooltip?: Pick<DBTooltipProps, 'id' | 'className' | 'emphasis' | 'placement' | 'showArrow' | 'wrap' | 'animation' | 'delay' | 'width'>;
}`,signature:{properties:[{key:`tooltip`,value:{name:`Pick`,elements:[{name:`intersection`,raw:`DBTooltipDefaultProps & GlobalProps & EmphasisProps & PlacementProps & PopoverProps & WrapProps & TextProps`,elements:[{name:`signature`,type:`object`,raw:`{
  /**
   * Show/Hides arrow
   */
  showArrow?: boolean | string;
  /**
   * Change the behavior of the tooltip:
   * - description: Adds \`aria-describedby\` to parent
   * - label: Adds \`aria-labelledby\` to parent
   */
  variant?: TooltipVariantType;
}`,signature:{properties:[{key:`showArrow`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:`Show/Hides arrow`},{key:`variant`,value:{name:`unknown[number]`,raw:`(typeof TooltipVariantList)[number]`,required:!1},description:"Change the behavior of the tooltip:\n- description: Adds `aria-describedby` to parent\n- label: Adds `aria-labelledby` to parent"}]}},{name:`GlobalProps`},{name:`signature`,type:`object`,raw:`{
  /**
   * The emphasis attribute divides in between a weak or strong importance.
   */
  emphasis?: EmphasisType;
}`,signature:{properties:[{key:`emphasis`,value:{name:`unknown[number]`,raw:`(typeof EmphasisList)[number]`,required:!1},description:`The emphasis attribute divides in between a weak or strong importance.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * The \`placement\` attributes values change the position to absolute and adds a transform based on the placement.
   */
  placement?: PlacementType;
}`,signature:{properties:[{key:`placement`,value:{name:`unknown[number]`,raw:`(typeof PlacementList)[number]`,required:!1},description:"The `placement` attributes values change the position to absolute and adds a transform based on the placement."}]}},{name:`intersection`,raw:`{
  /**
   * Disable animation
   */
  animation?: boolean | string;
  /**
   * Use fixed with for default max-width
   */
  width?: PopoverWidthType;

  /**
   * If the floating element is inside a fixed container we might need to force absolute position
   */
  forceAbsolute?: boolean | string;
} & DelayProps`,elements:[{name:`signature`,type:`object`,raw:`{
  /**
   * Disable animation
   */
  animation?: boolean | string;
  /**
   * Use fixed with for default max-width
   */
  width?: PopoverWidthType;

  /**
   * If the floating element is inside a fixed container we might need to force absolute position
   */
  forceAbsolute?: boolean | string;
}`,signature:{properties:[{key:`animation`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:`Disable animation`},{key:`width`,value:{name:`unknown[number]`,raw:`(typeof PopoverWidthList)[number]`,required:!1},description:`Use fixed with for default max-width`},{key:`forceAbsolute`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:`If the floating element is inside a fixed container we might need to force absolute position`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Add a delay before showing the component
   */
  delay?: PopoverDelayType;
}`,signature:{properties:[{key:`delay`,value:{name:`unknown[number]`,raw:`(typeof PopoverDelayList)[number]`,required:!1},description:`Add a delay before showing the component`}]}}]},{name:`signature`,type:`object`,raw:`{
  /**
   * Determines whether the text should wrap when its parent container is too small, preventing overflow.
   */
  wrap?: boolean | string;
}`,signature:{properties:[{key:`wrap`,value:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}],required:!1},description:`Determines whether the text should wrap when its parent container is too small, preventing overflow.`}]}},{name:`signature`,type:`object`,raw:`{
  /**
   * Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.
   */
  text?: string;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!1},description:`Alternative for default slot/children. Do not use together with a text children/slot, as both will be rendered and result in duplicate labels.`}]}}]},{name:`union`,raw:`'id' | 'className' | 'emphasis' | 'placement' | 'showArrow' | 'wrap' | 'animation' | 'delay' | 'width'`,elements:[{name:`literal`,value:`'id'`},{name:`literal`,value:`'className'`},{name:`literal`,value:`'emphasis'`},{name:`literal`,value:`'placement'`},{name:`literal`,value:`'showArrow'`},{name:`literal`,value:`'wrap'`},{name:`literal`,value:`'animation'`},{name:`literal`,value:`'delay'`},{name:`literal`,value:`'width'`}]}],raw:`Pick<DBTooltipProps, 'id' | 'className' | 'emphasis' | 'placement' | 'showArrow' | 'wrap' | 'animation' | 'delay' | 'width'>`,required:!1}}]}}],required:!1}}]}}]},description:"Allows overriding specific props on nested elements or internal component structure. Supports `propOverrides.id` for every component; some components support additional nested overrides, see their own `propOverrides` description."},icon:{required:!1,tsType:{name:`IconTypes`},description:`Define an icon by its identifier (like e.g. _user_, compare to [Icons](https://design-system.deutschebahn.com/documentation/icons)) to get displayed in front of the elements content.`},semantic:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof SemanticList)[number]`},description:`The semantic defines the default variants for most components.`},overflow:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`The overflow attribute sets a max-width and longer text will be dotted.`},emphasis:{required:!1,tsType:{name:`unknown[number]`,raw:`(typeof EmphasisList)[number]`},description:`The emphasis attribute divides in between a weak or strong importance.`},showIcon:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`Enables or disables the visibility of the icon. The default value depends on the component.
For many components this property is optional to reflect Figma properties.`},content:{required:!1,tsType:{name:`any`},description:`Default slot which is used to pass in additional content.`},onRemove:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(event?: ClickEvent<HTMLButtonElement> | void) => void`,signature:{arguments:[{type:{name:`union`,raw:`ClickEvent<HTMLButtonElement> | void`,elements:[{name:`ReactMouseEvent`,raw:`React.MouseEvent<T, MouseEvent>`,elements:[{name:`HTMLButtonElement`},{name:`MouseEvent`}]},{name:`void`}]},name:`event`}],return:{name:`void`}}},description:`If "removeButton" attribute is set this function will be called when user clicks cancel button inside the tag.`},remove:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(event?: ClickEvent<HTMLButtonElement> | void) => void`,signature:{arguments:[{type:{name:`union`,raw:`ClickEvent<HTMLButtonElement> | void`,elements:[{name:`ReactMouseEvent`,raw:`React.MouseEvent<T, MouseEvent>`,elements:[{name:`HTMLButtonElement`},{name:`MouseEvent`}]},{name:`void`}]},name:`event`}],return:{name:`void`}}},description:`If "removeButton" attribute is set this function will be called when user clicks cancel button inside the tag.`},noText:{required:!1,tsType:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]},description:`Define the text next to the icon specified via the icon Property to get hidden.`}}}})))()}export{_ as n,g as t};