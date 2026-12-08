/**
 * Flotation 组合（Figma BD - Flotation）：
 *
 * EgFlotation
 *   └ EgTooltip（定位 / 触发，`wrapTooltip=false`）
 *        ├ #trigger → EgFlotationTrigger（预置 Style/Size；可完全替换）
 *        └ #content → EgFlotationMenu
 *              └ EgTooltipPanel（flotation 玻璃面板）
 *                    ├ EgFlotationMenuItem（Box 预置 Type；可完全替换）
 *                    ├ EgDivider
 *                    └ Add（EgIcon）
 */
export { default as EgFlotation } from './Flotation.vue';
export { default as EgFlotationTrigger } from './FlotationTrigger.vue';
export { default as EgModuleMenuTrigger } from './ModuleMenuTrigger.vue';
export { default as EgFlotationMenu } from './FlotationMenu.vue';
export { default as EgCascadeMenu } from './CascadeMenu.vue';
export { default as EgAddressDropdownMenu } from './AddressDropdownMenu.vue';
export { default as EgAddressDropdownMenuBody } from './AddressDropdownMenuBody.vue';
export { default as EgAddressDropdownMenuItem } from './AddressDropdownMenuItem.vue';
export { default as EgAddressDropdownMenuWalletGroup } from './AddressDropdownMenuWalletGroup.vue';
export { default as EgAddressHoverMenu } from './AddressHoverMenu.vue';
export type {
  EgAddressDropdownMenuTab,
  EgAddressDropdownMenuWalletGroupModel,
  EgAddressDropdownMenuWalletGroupRow,
} from './addressDropdownMenuTypes';
export {
  ADDRESS_DROPDOWN_MENU_MAX_HEIGHT,
  ADDRESS_DROPDOWN_MENU_MAX_WIDTH,
  ADDRESS_DROPDOWN_MENU_SURFACE_CLASS,
} from './addressDropdownMenuConstants';
export { default as EgFlotationMenuItem } from './FlotationMenuItem.vue';
/** Box 与 MenuItem 同一预置行（Figma Box）。 */
export { default as EgFlotationBox } from './FlotationMenuItem.vue';
export type { FlotationMenuItemPreset } from './flotationPresets';
export type {
  FlotationTriggerSize,
  FlotationTriggerStyle,
  FlotationTriggerSymbolPosition,
  FlotationTriggerWidthMode,
} from './FlotationTrigger.vue';
export type { FlotationBoxType } from './FlotationMenuItem.vue';
export type { FlotationWidthMode } from './Flotation.vue';
export {
  DATA_LIST_ROW_MORE_EXCLUSIVE_GROUP,
} from './flotationExclusiveGroup';
