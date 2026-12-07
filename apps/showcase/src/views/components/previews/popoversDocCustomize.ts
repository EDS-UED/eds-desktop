import type { DocCustomizeControl, DocPropRow } from '@/views/shared/componentDoc/types';
import { showcaseText } from '@/data/showcasePropLabels';
import { buildVueOpeningTag } from '@/views/shared/componentDoc/buildUsageSnippet';
import type {
  PopoverAlign,
  PopoverHeightMode,
  PopoverPlacement,
  PopoverWidthMode,
  ButtonTone,
} from '@eds/desktop-components';
import {
  showcaseTooltipCustomizeFieldLabels,
  tokenLabel,
  triggerRows,
  buttonToneRows,
} from '@/data/showcasePropLabels';
import {
  buildAnchoredContainerPanelControls,
  parseAnchoredContainerOptionalInt,
} from './anchoredContainerDocCustomize';

export const popoverComponentImportCode = `import {
  EgTooltip,
  EgButton,
  EgPopover,
} from '@eds/desktop-components';`;

export const popoverSceneImportCode = `import {
  EgButton,
  EgConfirmPopover,
  EgGasFeePopover,
  EgGuidancePopover,
  EgRemarkPopover,
} from '@eds/desktop-components';`;

export const popoverGasFeeNetworkOptions = [
  { value: 'bitcoin', label: tokenLabel('Bitcoin', 'bitcoin') },
  { value: 'ethereum', label: tokenLabel('EVM', 'EVM') },
  { value: 'ton', label: tokenLabel('The Open Network', 'ton') },
  { value: 'tron', label: tokenLabel('Tron', 'tron') },
  { value: 'stellar', label: tokenLabel('Stellar', 'Stellar') },
  { value: 'xrp-ledger', label: tokenLabel('XRP Ledger', 'xrp-ledger') },
] as const;

export type PopoverGasFeeNetwork = (typeof popoverGasFeeNetworkOptions)[number]['value'];

export const popoverGasFeeEvmDisplayModeOptions = [
  { value: 'sponsored', label: showcaseText('Sponsored payment flow', '矿工费代付模式') },
  { value: 'address', label: showcaseText('Address payment flow', '地址支付模式') },
] as const;

export type PopoverGasFeeEvmDisplayMode =
  (typeof popoverGasFeeEvmDisplayModeOptions)[number]['value'];

export const popoverPlacementOptions = [
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'left', label: 'Left' },
  { value: 'right', label: 'Right' },
] as const;

export const popoverAlignOptions = [
  { value: 'start', label: 'Start' },
  { value: 'center', label: 'Center' },
  { value: 'end', label: 'End' },
] as const;

export const popoverSceneScenarioOptions = [
  { value: 'guidance', label: showcaseText('Guidance', '引导') },
  { value: 'remark', label: showcaseText('Notes', '备注') },
  { value: 'gas-fee', label: showcaseText('Gas fee', '矿工费') },
  { value: 'confirm', label: showcaseText('Confirm', '二次确认') },
] as const;

export type PopoverSceneScenario = (typeof popoverSceneScenarioOptions)[number]['value'];

export type PopoverScenario = 'component' | PopoverSceneScenario;

export const popoverComponentCustomizeDefaults = {
  scenario: 'component',
  placement: 'bottom',
  align: 'center',
  trigger: 'hover',
  disabled: false,
  triggerLabel: '触发',
  slotContent: 'Popover 内容',
  guidanceBody: '引导说明文案',
  guidanceActionLabel: '知道了',
  widthMode: 'fixed',
  presetWidth: '336',
  heightMode: 'adaptive',
  width: '336',
  height: '490',
  maxWidth: '',
  maxHeight: '',
  crossAxisOffset: '',
  topTool: true,
  topToolTitle: 'Title',
  topToolClosable: true,
  remarkPlaceholder: 'Please enter',
  remarkFeedback: 'Optional, Max. 256 characters',
  remarkConfirmLabel: 'Confirm',
  confirmMessage: 'Alternate text, are you sure you want to do this?',
  confirmActionLabel: 'Confirm',
  confirmTone: 'danger',
  gasFeeNetwork: 'ethereum',
  gasFeeMulti: false,
  gasFeeEvmDisplayMode: 'sponsored',
  gasFeeEvmBalanceInsufficient: false,
  gasFeeTronAddressInactive: false,
  gasFeeTronTeamBalanceInsufficient: false,
} as const;

export const popoverSceneCustomizeDefaults = {
  ...popoverComponentCustomizeDefaults,
  scenario: 'guidance',
} as const;

export const popoverWidthModeOptions = [
  { value: 'adaptive', label: showcaseText('Adaptive adaptive', '自适应 adaptive') },
  { value: 'fixed', label: showcaseText('Fixed fixed', '固定 fixed') },
  { value: 'preset', label: showcaseText('PresetWidth preset', '预置宽度 preset') },
] as const;

export const popoverPresetWidthOptions = [
  { value: '256', label: showcaseText('256（Guidance）', '256（引导）') },
  { value: '336', label: showcaseText('336 (Basic Business)', '336（基础业务）') },
  { value: '460', label: showcaseText('460 (complex business)', '460（复杂业务）') },
] as const;

const L = showcaseTooltipCustomizeFieldLabels;

function isPopoverWidthPreset(state: Record<string, unknown>): boolean {
  return String(state.widthMode ?? popoverComponentCustomizeDefaults.widthMode) === 'preset';
}

function isPopoverWidthFixed(state: Record<string, unknown>): boolean {
  return String(state.widthMode ?? popoverComponentCustomizeDefaults.widthMode) === 'fixed';
}

function isPopoverWidthFixedOrPreset(state: Record<string, unknown>): boolean {
  return isPopoverWidthFixed(state) || isPopoverWidthPreset(state);
}

function isPopoverHeightFixed(state: Record<string, unknown>): boolean {
  return String(state.heightMode ?? popoverComponentCustomizeDefaults.heightMode) === 'fixed';
}

function isPopoverPlacementTop(state: Record<string, unknown>): boolean {
  return String(state.placement ?? popoverComponentCustomizeDefaults.placement) === 'top';
}

function isPopoverTopToolEnabled(state: Record<string, unknown>): boolean {
  return Boolean(state.topTool);
}

function isPopoverGuidanceScenario(state: Record<string, unknown>): boolean {
  return String(state.scenario ?? popoverComponentCustomizeDefaults.scenario) === 'guidance';
}

function isPopoverRemarkScenario(state: Record<string, unknown>): boolean {
  return String(state.scenario ?? popoverComponentCustomizeDefaults.scenario) === 'remark';
}

function isPopoverGasFeeScenario(state: Record<string, unknown>): boolean {
  return String(state.scenario ?? popoverComponentCustomizeDefaults.scenario) === 'gas-fee';
}

function isPopoverGasFeeEthereumScenario(state: Record<string, unknown>): boolean {
  return (
    isPopoverGasFeeScenario(state)
    && String(state.gasFeeNetwork ?? popoverComponentCustomizeDefaults.gasFeeNetwork)
      === 'ethereum'
  );
}

function isPopoverGasFeeTronScenario(state: Record<string, unknown>): boolean {
  return (
    isPopoverGasFeeScenario(state)
    && String(state.gasFeeNetwork ?? popoverComponentCustomizeDefaults.gasFeeNetwork)
      === 'tron'
  );
}

function isGasFeeCustomizePanelEthereum(state: Record<string, unknown>): boolean {
  return String(state.gasFeeNetwork ?? popoverComponentCustomizeDefaults.gasFeeNetwork)
    === 'ethereum';
}

function isGasFeeCustomizePanelTron(state: Record<string, unknown>): boolean {
  return String(state.gasFeeNetwork ?? popoverComponentCustomizeDefaults.gasFeeNetwork) === 'tron';
}

function isPopoverConfirmScenario(state: Record<string, unknown>): boolean {
  return String(state.scenario ?? popoverComponentCustomizeDefaults.scenario) === 'confirm';
}

function isPopoverComponentScenario(state: Record<string, unknown>): boolean {
  const scenario = String(state.scenario ?? popoverComponentCustomizeDefaults.scenario);
  return (
    scenario !== 'guidance'
    && scenario !== 'remark'
    && scenario !== 'gas-fee'
    && scenario !== 'confirm'
  );
}

const POPOVER_SCENARIO_PRESETS: Record<PopoverScenario, Record<string, unknown>> = {
  component: {
    placement: 'bottom',
    align: 'center',
    trigger: 'hover',
    widthMode: 'fixed',
    width: '336',
    presetWidth: '336',
    heightMode: 'adaptive',
    topTool: true,
    topToolTitle: 'Title',
    topToolClosable: true,
    triggerLabel: '触发',
    slotContent: 'Popover 内容',
  },
  guidance: {
    placement: 'bottom',
    align: 'center',
    trigger: 'hover',
    widthMode: 'preset',
    presetWidth: '256',
    heightMode: 'adaptive',
    topTool: true,
    topToolTitle: 'Title',
    topToolClosable: false,
    triggerLabel: '悬浮我',
    guidanceBody: '引导说明文案',
    guidanceActionLabel: '知道了',
  },
  remark: {
    placement: 'bottom',
    align: 'center',
    trigger: 'click',
    widthMode: 'fixed',
    width: '336',
    presetWidth: '336',
    heightMode: 'adaptive',
    topTool: true,
    topToolTitle: 'Remark',
    topToolClosable: true,
    triggerLabel: '备注',
    remarkPlaceholder: 'Please enter',
    remarkFeedback: 'Optional, Max. 256 characters',
    remarkConfirmLabel: 'Confirm',
  },
  'gas-fee': {
    placement: 'bottom',
    align: 'center',
    trigger: 'click',
    widthMode: 'fixed',
    width: '336',
    presetWidth: '336',
    heightMode: 'adaptive',
    maxHeight: '480',
    topTool: true,
    topToolTitle: 'Gas Fee',
    topToolClosable: true,
    triggerLabel: '矿工费',
    gasFeeNetwork: 'ethereum',
  },
  confirm: {
    placement: 'bottom',
    align: 'center',
    trigger: 'click',
    widthMode: 'fixed',
    width: '296',
    presetWidth: '336',
    heightMode: 'adaptive',
    topTool: true,
    topToolTitle: 'Title',
    topToolClosable: true,
    triggerLabel: '二次确认',
    confirmMessage: 'Alternate text, are you sure you want to do this?',
    confirmActionLabel: 'Confirm',
    confirmTone: 'danger',
  },
};

export function applyPopoverScenarioPreset(
  target: Record<string, unknown>,
  scenario: PopoverScenario,
): void {
  Object.assign(target, POPOVER_SCENARIO_PRESETS[scenario]);
}

function isPopoverTopToolClosableVisible(state: Record<string, unknown>): boolean {
  return (
    isPopoverTopToolEnabled(state)
    || isPopoverRemarkScenario(state)
    || isPopoverGasFeeScenario(state)
    || isPopoverConfirmScenario(state)
    || isPopoverComponentScenario(state)
  );
}

function buildPopoverPanelCustomizeControls(
  state: Record<string, unknown>,
  rowOffset = 0,
): DocCustomizeControl[] {
  const metaRow = rowOffset + 3;
  const geometry = buildAnchoredContainerPanelControls(state, {
    rowOffset,
    includeOffset: false,
    alignVisibleWhen: () => true,
    widthModeOptions: popoverWidthModeOptions.map((row) => ({
      key: row.value,
      label: row.label.replace(/\s+\w+$/, ''),
    })),
  });

  return [
    ...geometry,
    {
      kind: 'select',
      key: 'presetWidth',
      label: showcaseText('Preset width.', '预置宽度'),
      row: rowOffset + 1,
      options: popoverPresetWidthOptions.map((row) => ({ value: row.value, label: row.label })),
      visibleWhen: isPopoverWidthPreset,
    },
    {
      kind: 'text',
      key: 'maxWidth',
      label: showcaseText('Max. width (%)', '最大宽度'),
      row: rowOffset + 1,
      visibleWhen: (s) => !isPopoverWidthFixedOrPreset(s),
    },
    {
      kind: 'select',
      key: 'trigger',
      label: L.trigger,
      row: metaRow,
      options: triggerRows.map((row) => ({ value: row.key, label: row.label })),
    },
  ];
}

const popoverPanelCustomizeControls: DocCustomizeControl[] = buildPopoverPanelCustomizeControls(
  popoverComponentCustomizeDefaults,
);

const popoverTopToolCustomizeControls: DocCustomizeControl[] = [
  {
    kind: 'boolean',
    key: 'topToolClosable',
    label: showcaseText('ShowOff', '显示关闭'),
    row: 4,
    visibleWhen: isPopoverTopToolClosableVisible,
  },
];

export const popoverComponentCustomizeControls: DocCustomizeControl[] = [
  ...buildPopoverPanelCustomizeControls(popoverComponentCustomizeDefaults),
  {
    kind: 'text',
    key: 'topToolTitle',
    label: showcaseText('Title', '标题'),
    row: 4,
    visibleWhen: isPopoverTopToolEnabled,
  },
  {
    kind: 'text',
    key: 'slotContent',
    label: showcaseText('Slot contents', '插槽内容'),
    row: 4,
  },
  ...popoverTopToolCustomizeControls,
];

const popoverSceneScenarioCustomizeControls: DocCustomizeControl[] = [
  {
    kind: 'text',
    key: 'guidanceBody',
    label: showcaseText('Guidance Body', '引导正文'),
    visibleWhen: isPopoverGuidanceScenario,
  },
  {
    kind: 'text',
    key: 'guidanceActionLabel',
    label: showcaseText('Button copy.', '按钮文案'),
    visibleWhen: isPopoverGuidanceScenario,
  },
  {
    kind: 'text',
    key: 'remarkPlaceholder',
    label: showcaseText('Placeholder', '占位符'),
    visibleWhen: isPopoverRemarkScenario,
  },
  {
    kind: 'text',
    key: 'remarkFeedback',
    label: showcaseText('Ancillary Instructions', '辅助说明'),
    visibleWhen: isPopoverRemarkScenario,
  },
  {
    kind: 'text',
    key: 'remarkConfirmLabel',
    label: showcaseText('Confirm button', '确认按钮'),
    visibleWhen: isPopoverRemarkScenario,
  },
  {
    kind: 'select',
    key: 'gasFeeNetwork',
    label: showcaseText('Miner Fee Network', '矿工费网络'),
    options: popoverGasFeeNetworkOptions.map((row) => ({ value: row.value, label: row.label })),
    visibleWhen: isPopoverGasFeeScenario,
  },
  {
    kind: 'select',
    key: 'gasFeeEvmDisplayMode',
    label: showcaseText('Display mode', '显示模式'),
    options: popoverGasFeeEvmDisplayModeOptions.map((row) => ({
      value: row.value,
      label: row.label,
    })),
    visibleWhen: isPopoverGasFeeEthereumScenario,
  },
  {
    kind: 'boolean',
    key: 'gasFeeMulti',
    label: showcaseText('Multiple strokes', '多笔'),
    visibleWhen: isPopoverGasFeeScenario,
  },
  {
    kind: 'boolean',
    key: 'gasFeeEvmBalanceInsufficient',
    label: showcaseText('Gas account balance insufficient', 'Gas 账户余额不足'),
    visibleWhen: isPopoverGasFeeEthereumScenario,
  },
  {
    kind: 'boolean',
    key: 'gasFeeTronAddressInactive',
    label: showcaseText('Recipient address inactive', '接收方地址未激活'),
    visibleWhen: isPopoverGasFeeTronScenario,
  },
  {
    kind: 'boolean',
    key: 'gasFeeTronTeamBalanceInsufficient',
    label: showcaseText('Team balance insufficient', '团队余额不足'),
    visibleWhen: isPopoverGasFeeTronScenario,
  },
  {
    kind: 'text',
    key: 'confirmMessage',
    label: showcaseText('Confirmation body', '确认正文'),
    visibleWhen: isPopoverConfirmScenario,
  },
  {
    kind: 'text',
    key: 'confirmActionLabel',
    label: showcaseText('Confirm button', '确认按钮'),
    visibleWhen: isPopoverConfirmScenario,
  },
  {
    kind: 'select',
    key: 'confirmTone',
    label: showcaseText('Confirm tone', '确认 tone'),
    options: buttonToneRows.map((row) => ({ value: row.key, label: row.label })),
    visibleWhen: isPopoverConfirmScenario,
  },
];

export const popoverSceneCustomizeControls: DocCustomizeControl[] = [
  {
    kind: 'select',
    key: 'scenario',
    label: showcaseText('My scene', '场景'),
    row: 0,
    options: popoverSceneScenarioOptions.map((row) => ({ value: row.value, label: row.label })),
  },
  ...buildPopoverPanelCustomizeControls(popoverSceneCustomizeDefaults, 1),
  {
    kind: 'text',
    key: 'topToolTitle',
    label: showcaseText('Title', '标题'),
    row: 5,
    visibleWhen: (state) =>
      isPopoverTopToolEnabled(state)
      || isPopoverRemarkScenario(state)
      || isPopoverGasFeeScenario(state)
      || isPopoverConfirmScenario(state),
  },
  ...popoverSceneScenarioCustomizeControls,
  {
    kind: 'text',
    key: 'triggerLabel',
    label: L.triggerLabel,
    row: 5,
  },
  ...popoverTopToolCustomizeControls,
];

export const gasFeeSceneBasicCustomizeTitle = showcaseText(
  'Component basics',
  '组件基本配置',
);

export const gasFeeSceneNetworkCustomizeTitle = showcaseText(
  'Network configuration',
  '网络配置',
);

/** Gas Fee 独立场景页：Popover 外壳与触发器（§7 场景化分组）。 */
export const gasFeeSceneBasicCustomizeControls: DocCustomizeControl[] = [
  ...buildPopoverPanelCustomizeControls(popoverSceneCustomizeDefaults, 0),
  {
    kind: 'text',
    key: 'triggerLabel',
    label: L.triggerLabel,
    row: 4,
  },
  {
    kind: 'boolean',
    key: 'topToolClosable',
    label: showcaseText('ShowOff', '显示关闭'),
    row: 5,
  },
];

/** Gas Fee 独立场景页：矿工费网络与展示文案。 */
export const gasFeeSceneNetworkCustomizeControls: DocCustomizeControl[] = [
  {
    kind: 'text',
    key: 'topToolTitle',
    label: showcaseText('Title', '标题'),
    row: 0,
  },
  {
    kind: 'select',
    key: 'gasFeeNetwork',
    label: showcaseText('Miner Fee Network', '矿工费网络'),
    row: 1,
    options: popoverGasFeeNetworkOptions.map((row) => ({ value: row.value, label: row.label })),
  },
  {
    kind: 'select',
    key: 'gasFeeEvmDisplayMode',
    label: showcaseText('Display mode', '显示模式'),
    row: 1,
    options: popoverGasFeeEvmDisplayModeOptions.map((row) => ({
      value: row.value,
      label: row.label,
    })),
    visibleWhen: isPopoverGasFeeEthereumScenario,
  },
  {
    kind: 'boolean',
    key: 'gasFeeMulti',
    label: showcaseText('Multiple strokes', '多笔'),
    row: 1,
  },
  {
    kind: 'boolean',
    key: 'gasFeeEvmBalanceInsufficient',
    label: showcaseText('Gas account balance insufficient', 'Gas 账户余额不足'),
    row: 1,
    visibleWhen: isGasFeeCustomizePanelEthereum,
  },
  {
    kind: 'boolean',
    key: 'gasFeeTronAddressInactive',
    label: showcaseText('Recipient address inactive', '接收方地址未激活'),
    row: 1,
    visibleWhen: isGasFeeCustomizePanelTron,
  },
  {
    kind: 'boolean',
    key: 'gasFeeTronTeamBalanceInsufficient',
    label: showcaseText('Team balance insufficient', '团队余额不足'),
    row: 1,
    visibleWhen: isGasFeeCustomizePanelTron,
  },
];

const CUSTOMIZE_ONLY_KEYS = new Set([
  'triggerLabel',
  'scenario',
  'slotContent',
  'guidanceBody',
  'guidanceActionLabel',
  'remarkPlaceholder',
  'remarkFeedback',
  'remarkConfirmLabel',
  'confirmMessage',
  'confirmActionLabel',
  'confirmTone',
  'gasFeeNetwork',
  'gasFeeEvmDisplayMode',
  'gasFeeMulti',
  'gasFeeEvmBalanceInsufficient',
  'gasFeeTronAddressInactive',
  'gasFeeTronTeamBalanceInsufficient',
]);

function parseOptionalPx(value: unknown): number | undefined {
  if (value == null || value === '') {
    return undefined;
  }
  const parsed = Number.parseInt(String(value), 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function resolvePopoverWidthPx(state: Record<string, unknown>): number | undefined {
  if (isPopoverWidthPreset(state)) {
    return parseOptionalPx(state.presetWidth ?? popoverComponentCustomizeDefaults.presetWidth);
  }
  if (isPopoverWidthFixed(state)) {
    return parseOptionalPx(state.width);
  }
  return undefined;
}

function buildPopoverProps(state: Record<string, unknown>): Record<string, unknown> {
  const props: Record<string, unknown> = {
    placement: state.placement,
    align: state.align,
    widthMode: isPopoverWidthFixedOrPreset(state) ? 'fixed' : state.widthMode,
    heightMode: state.heightMode,
  };

  const crossAxisOffset = parseAnchoredContainerOptionalInt(state.crossAxisOffset);
  if (crossAxisOffset !== undefined) {
    props.crossAxisOffset = crossAxisOffset;
  }

  const width = resolvePopoverWidthPx(state);
  const height = parseOptionalPx(state.height);
  const maxWidth = parseOptionalPx(state.maxWidth);
  const maxHeight = parseOptionalPx(state.maxHeight);

  if (isPopoverWidthFixedOrPreset(state) && width != null) {
    props.width = width;
  }
  if (!isPopoverWidthFixedOrPreset(state) && maxWidth != null) {
    props.maxWidth = maxWidth;
  }
  if (isPopoverHeightFixed(state) && height != null) {
    props.height = height;
  }
  if (!isPopoverHeightFixed(state) && maxHeight != null) {
    props.maxHeight = maxHeight;
  }

  const isGuidance = String(state.scenario ?? popoverComponentCustomizeDefaults.scenario) === 'guidance';
  if (isGuidance || Boolean(state.topTool)) {
    props.topTool = isGuidance ? true : Boolean(state.topTool);
    props.topToolTitle = String(state.topToolTitle ?? popoverComponentCustomizeDefaults.topToolTitle);
    props.topToolClosable = Boolean(state.topToolClosable);
  }

  return props;
}

export function buildRemarkPopoverProps(state: Record<string, unknown>): Record<string, unknown> {
  const popoverProps = buildPopoverProps(state);

  const props: Record<string, unknown> = {
    placement: popoverProps.placement,
    align: popoverProps.align,
    widthMode: popoverProps.widthMode,
    heightMode: popoverProps.heightMode,
    topToolClosable: Boolean(state.topToolClosable),
  };

  if (popoverProps.width != null) {
    props.width = popoverProps.width;
  }
  if (popoverProps.maxWidth != null) {
    props.maxWidth = popoverProps.maxWidth;
  }
  if (popoverProps.height != null) {
    props.height = popoverProps.height;
  }
  if (popoverProps.maxHeight != null) {
    props.maxHeight = popoverProps.maxHeight;
  }

  return props;
}

export type ConfirmPopoverPreviewBindings = {
  message: string;
  title: string;
  confirmLabel: string;
  confirmTone: ButtonTone;
  placement: PopoverPlacement;
  align: PopoverAlign;
  widthMode: PopoverWidthMode;
  heightMode: PopoverHeightMode;
  topToolClosable: boolean;
  width?: number;
  maxWidth?: number;
  height?: number;
  maxHeight?: number;
};

export function buildConfirmPopoverProps(
  state: Record<string, unknown>,
): ConfirmPopoverPreviewBindings {
  const popoverProps = buildPopoverProps(state);

  const props: ConfirmPopoverPreviewBindings = {
    placement: popoverProps.placement as PopoverPlacement,
    align: popoverProps.align as PopoverAlign,
    widthMode: popoverProps.widthMode as PopoverWidthMode,
    heightMode: popoverProps.heightMode as PopoverHeightMode,
    topToolClosable: Boolean(state.topToolClosable),
    message: String(state.confirmMessage ?? popoverComponentCustomizeDefaults.confirmMessage),
    confirmLabel: String(
      state.confirmActionLabel ?? popoverComponentCustomizeDefaults.confirmActionLabel,
    ),
    confirmTone: String(state.confirmTone ?? popoverComponentCustomizeDefaults.confirmTone) as ButtonTone,
    title: String(state.topToolTitle ?? popoverComponentCustomizeDefaults.topToolTitle),
  };

  if (popoverProps.width != null) {
    props.width = popoverProps.width as number;
  }
  if (popoverProps.maxWidth != null) {
    props.maxWidth = popoverProps.maxWidth as number;
  }
  if (popoverProps.height != null) {
    props.height = popoverProps.height as number;
  }
  if (popoverProps.maxHeight != null) {
    props.maxHeight = popoverProps.maxHeight as number;
  }

  return props;
}

export function buildGuidancePopoverProps(state: Record<string, unknown>): Record<string, unknown> {
  const popoverProps = buildPopoverProps(state);

  const props: Record<string, unknown> = {
    placement: popoverProps.placement,
    align: popoverProps.align,
    widthMode: popoverProps.widthMode,
    heightMode: popoverProps.heightMode,
    topToolClosable: Boolean(state.topToolClosable),
    body: String(state.guidanceBody ?? popoverComponentCustomizeDefaults.guidanceBody),
    actionLabel: String(
      state.guidanceActionLabel ?? popoverComponentCustomizeDefaults.guidanceActionLabel,
    ),
    title: String(state.topToolTitle ?? popoverComponentCustomizeDefaults.topToolTitle),
  };

  if (popoverProps.width != null) {
    props.width = popoverProps.width;
  }
  if (popoverProps.maxWidth != null) {
    props.maxWidth = popoverProps.maxWidth;
  }
  if (popoverProps.height != null) {
    props.height = popoverProps.height;
  }
  if (popoverProps.maxHeight != null) {
    props.maxHeight = popoverProps.maxHeight;
  }

  return props;
}

export function buildGasFeePopoverProps(state: Record<string, unknown>): Record<string, unknown> {
  const popoverProps = buildPopoverProps(state);

  const network = String(state.gasFeeNetwork ?? popoverComponentCustomizeDefaults.gasFeeNetwork);
  const evmDisplayMode = String(
    state.gasFeeEvmDisplayMode ?? popoverComponentCustomizeDefaults.gasFeeEvmDisplayMode,
  );

  const props: Record<string, unknown> = {
    placement: popoverProps.placement,
    align: popoverProps.align,
    widthMode: popoverProps.widthMode,
    heightMode: popoverProps.heightMode,
    topToolClosable: Boolean(state.topToolClosable),
    network,
    translate: 'ui',
    transactionCount: Boolean(state.gasFeeMulti) ? 3 : 1,
    operationCount: Boolean(state.gasFeeMulti) ? 3 : 1,
    title: String(state.topToolTitle ?? 'Gas Fee'),
    ...(network === 'ethereum'
      ? { evmSponsoredPaymentEnabled: evmDisplayMode === 'sponsored' }
      : {}),
  };

  if (popoverProps.width != null) {
    props.width = popoverProps.width;
  }
  if (popoverProps.maxWidth != null) {
    props.maxWidth = popoverProps.maxWidth;
  }
  if (popoverProps.height != null) {
    props.height = popoverProps.height;
  }
  if (popoverProps.maxHeight != null) {
    props.maxHeight = popoverProps.maxHeight;
  }

  return props;
}

function buildScenePopoverTriggerSnippet(label: string): string {
  return `  <template #trigger="{ active, onClick }">
    <EgButton variant="outline" :aria-expanded="active" @click="onClick">
      ${label}
    </EgButton>
  </template>`;
}

export function buildPopoverSceneUsageSnippet(state: Record<string, unknown>): string {
  const label = String(state.triggerLabel ?? popoverComponentCustomizeDefaults.triggerLabel);

  if (isPopoverConfirmScenario(state)) {
    const confirmOpen = buildVueOpeningTag(
      'EgConfirmPopover',
      buildConfirmPopoverProps(state),
      {
        defaults: {
          placement: 'bottom',
          align: popoverComponentCustomizeDefaults.align,
          widthMode: popoverComponentCustomizeDefaults.widthMode,
          width: 296,
          topToolClosable: popoverComponentCustomizeDefaults.topToolClosable,
          message: popoverComponentCustomizeDefaults.confirmMessage,
          confirmLabel: popoverComponentCustomizeDefaults.confirmActionLabel,
          confirmTone: popoverComponentCustomizeDefaults.confirmTone,
          title: 'Title',
        },
      },
    ).replace(/>$/, '\n  @confirm="onConfirm">');

    return `${confirmOpen}
${buildScenePopoverTriggerSnippet(label)}
</EgConfirmPopover>`;
  }

  if (isPopoverRemarkScenario(state)) {
    const remarkOpen = buildVueOpeningTag(
      'EgRemarkPopover',
      {
        ...buildRemarkPopoverProps(state),
        title: String(state.topToolTitle ?? 'Remark'),
        placeholder: String(
          state.remarkPlaceholder ?? popoverComponentCustomizeDefaults.remarkPlaceholder,
        ),
        'feedback-text': String(
          state.remarkFeedback ?? popoverComponentCustomizeDefaults.remarkFeedback,
        ),
        'confirm-label': String(
          state.remarkConfirmLabel ?? popoverComponentCustomizeDefaults.remarkConfirmLabel,
        ),
      },
      {
        defaults: {
          placement: popoverComponentCustomizeDefaults.placement,
          align: popoverComponentCustomizeDefaults.align,
          widthMode: popoverComponentCustomizeDefaults.widthMode,
          width: Number.parseInt(popoverComponentCustomizeDefaults.width, 10),
          topToolClosable: popoverComponentCustomizeDefaults.topToolClosable,
        },
      },
    ).replace(/>$/, '\n  v-model="remark"\n  @confirm="onRemarkConfirm">');

    return `${remarkOpen}
${buildScenePopoverTriggerSnippet(label)}
</EgRemarkPopover>`;
  }

  if (isPopoverGasFeeScenario(state)) {
    const gasFeeOpen = buildVueOpeningTag('EgGasFeePopover', buildGasFeePopoverProps(state), {
      defaults: {
        placement: popoverComponentCustomizeDefaults.placement,
        align: popoverComponentCustomizeDefaults.align,
        widthMode: popoverComponentCustomizeDefaults.widthMode,
        width: Number.parseInt(popoverComponentCustomizeDefaults.width, 10),
        network: popoverComponentCustomizeDefaults.gasFeeNetwork,
        title: 'Gas Fee',
      },
    }).replace(/>$/, '\n  @confirm="onGasFeeConfirm">');

    return `${gasFeeOpen}
${buildScenePopoverTriggerSnippet(label)}
</EgGasFeePopover>`;
  }

  const guidanceOpen = buildVueOpeningTag('EgGuidancePopover', buildGuidancePopoverProps(state), {
    defaults: {
      placement: popoverComponentCustomizeDefaults.placement,
      align: popoverComponentCustomizeDefaults.align,
      widthMode: 'fixed',
      width: 256,
      topToolClosable: false,
      body: popoverComponentCustomizeDefaults.guidanceBody,
      actionLabel: popoverComponentCustomizeDefaults.guidanceActionLabel,
      title: 'Title',
    },
  }).replace(/>$/, '\n  @action="onGuidanceAction">');

  return `${guidanceOpen}
${buildScenePopoverTriggerSnippet(label)}
</EgGuidancePopover>`;
}

export function buildPopoverComponentUsageSnippet(state: Record<string, unknown>): string {
  const anchoredProps: Record<string, unknown> = {
    placement: state.placement,
    align: state.align,
    trigger: state.trigger,
    disabled: state.disabled,
    'wrap-tooltip': false,
  };

  const openTag = buildVueOpeningTag('EgTooltip', anchoredProps, {
    defaults: {
      placement: popoverComponentCustomizeDefaults.placement,
      align: popoverComponentCustomizeDefaults.align,
      trigger: popoverComponentCustomizeDefaults.trigger,
      disabled: popoverComponentCustomizeDefaults.disabled,
    },
    omitKeys: [...CUSTOMIZE_ONLY_KEYS],
  }).replace(/>$/, '\n  :wrap-tooltip="false">');

  const popoverOpen = buildVueOpeningTag('EgPopover', buildPopoverProps(state), {
    defaults: {
      placement: popoverComponentCustomizeDefaults.placement,
      align: popoverComponentCustomizeDefaults.align,
      widthMode: popoverComponentCustomizeDefaults.widthMode,
      heightMode: popoverComponentCustomizeDefaults.heightMode,
      width: Number.parseInt(popoverComponentCustomizeDefaults.width, 10),
      height: Number.parseInt(popoverComponentCustomizeDefaults.height, 10),
    },
  });

  const label = String(state.triggerLabel ?? popoverComponentCustomizeDefaults.triggerLabel);

  return `${openTag}
  <EgButton variant="outline">${label}</EgButton>
  <template #content>
    ${popoverOpen}
      <!-- 插槽内容：bottom/left/right 默认四周 spacing-4；top 默认上 0、左右/下 spacing-4 -->
      <div><!-- … --></div>
    </EgPopover>
  </template>
</EgTooltip>`;
}

export const popoverPropRows: DocPropRow[] = [
  {
    name: 'placement',
    type: "'top' | 'bottom' | 'left' | 'right'",
    defaultValue: "'bottom'",
    description: showcaseText('The ejection direction relative to the anchor; the arrow falls on the side facing the anchor.', '相对锚点的弹出方向；箭头落在朝向锚点的一侧。'),
  },
  {
    name: 'align',
    type: "'start' | 'center' | 'end'",
    defaultValue: "'center'",
    description: showcaseText('Cross-axis alignment: top/bottom controls horizontal position; left/right controls vertical position.', '交叉轴对齐：top/bottom 控制水平位置；left/right 控制垂直位置。'),
  },
  {
    name: 'widthMode',
    type: "'fixed' | 'adaptive'",
    defaultValue: "'fixed'",
    description:
      showcaseText('[doc] PanelWidth：fixed width（Default 336）；adaptive slot （ maxWidth ）。Showcase preset（256/336/460 Preset，as fixed + width）。', '面板宽度模式：fixed 使用 width（默认 336）；adaptive 随 slot 内容（受 maxWidth 约束）。Showcase 另有 preset（256/336/460 预置宽，映射为 fixed + width）。'),
  },
  {
    name: 'width',
    type: 'number',
    defaultValue: '336',
    description: showcaseText('widthMode = panel area width when fixed (px, without arrows). Preset width see Showcase presetWidth.', 'widthMode=fixed 时面板区宽度（px，不含箭头）。预置宽见 Showcase presetWidth。'),
  },
  {
    name: 'maxWidth',
    type: 'number',
    defaultValue: '-',
    description: showcaseText('the maximum width of the panel area when widthMode = adaptive (px).', 'widthMode=adaptive 时面板区最大宽度（px）。'),
  },
  {
    name: 'heightMode',
    type: "'fixed' | 'adaptive'",
    defaultValue: "'adaptive'",
    description: showcaseText('Panel height mode: fixed uses height; adaptive with slot content (constrained by maxHeight).', '面板高度模式：fixed 使用 height；adaptive 随 slot 内容（受 maxHeight 约束）。'),
  },
  {
    name: 'height',
    type: 'number',
    defaultValue: '490',
    description: showcaseText('heightMode = height of the panel area when fixed (px, without arrows).', 'heightMode=fixed 时面板区高度（px，不含箭头）。'),
  },
  {
    name: 'maxHeight',
    type: 'number',
    defaultValue: '-',
    description: showcaseText('heightMode = Maximum height of the panel area when adaptive (px).', 'heightMode=adaptive 时面板区最大高度（px）。'),
  },
  {
    name: 'topTool',
    type: 'boolean',
    defaultValue: 'false',
    description: showcaseText('top toolbar (title + optional off) when placement = top.', 'placement=top 时顶部工具条（标题 + 可选关闭）。'),
  },
  {
    name: 'topToolTitle',
    type: 'string',
    defaultValue: "'Title'",
    description: showcaseText('topTool Title copy.', 'topTool 标题文案。'),
  },
  {
    name: 'topToolClosable',
    type: 'boolean',
    defaultValue: 'true',
    description: showcaseText('topTool ShowOffButton；Click emit topToolClose。', 'topTool 显示关闭按钮；点击 emit topToolClose。'),
  },
  {
    name: 'contentPaddingTop',
    type: 'number',
    defaultValue: showcaseText('topTool Default', 'topTool 默认'),
    description: showcaseText('Slot area padding top (px). Not passed: topTool is 0; otherwise spacing-4. It has nothing to do with placement.', '插槽区内边距上（px）。未传：topTool 为 0；否则 spacing-4。与 placement 无关。'),
  },
  {
    name: 'contentPaddingInline',
    type: 'number',
    defaultValue: 'spacing-4',
    description: showcaseText('Slot area padding left and right (px); use spacing-4 when not passing.', '插槽区内边距左右（px）；未传时使用 spacing-4。'),
  },
  {
    name: 'contentPaddingBottom',
    type: 'number',
    defaultValue: 'spacing-4',
    description: showcaseText('Slot area padding bottom (px); use spacing-4 when not passing.', '插槽区内边距下（px）；未传时使用 spacing-4。'),
  },
  {
    name: 'microFloat',
    type: 'boolean',
    defaultValue: 'true',
    description: showcaseText('Enable semantic \'.motion-flotation` + spring.', '启用微浮动进出场（semantic `.motion-flotation` + spring）。'),
  },
];

export const popoverSlotRows: DocPropRow[] = [
  {
    name: 'default',
    type: 'slot',
    defaultValue: '-',
    description:
      showcaseText('[doc] ；DefaultPadding：topTool as 0 / spacing-4；None topTool as spacing-4。and placement None。can contentPadding* props 。', '弹出层内容；默认内边距：topTool 为上 0 / 左右下 spacing-4；无 topTool 为四周 spacing-4。与 placement 无关。可用 contentPadding* props 覆盖。'),
  },
];

export const POPOVER_PLACEMENTS = ['top', 'bottom', 'left', 'right'] as const satisfies readonly PopoverPlacement[];

export const POPOVER_ALIGNS = ['start', 'center', 'end'] as const satisfies readonly PopoverAlign[];

export {
  buildPopoverPanelCustomizeControls,
  buildPopoverProps,
  isPopoverConfirmScenario,
  isPopoverGasFeeScenario,
  isPopoverGuidanceScenario,
  isPopoverHeightFixed,
  isPopoverRemarkScenario,
  isPopoverWidthFixed,
  isPopoverWidthPreset,
};
