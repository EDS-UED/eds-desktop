import type { CryptoName } from '../../atoms/crypto';
import type { CryptoAddressSideTags } from '../../molecules/crypto-combo';

export type DataGridItem = Record<string, unknown>;

export type DataGridColumnAlign = 'left' | 'center' | 'right';

export type DataGridColumnFixed = 'left' | 'right';

export type DataGridSortOrder = 'asc' | 'desc' | '';

/** 单元格数据源；Showcase 定制与内置渲染对齐。 */
export type DataGridColumnType =
  | 'index'
  | 'amount'
  | 'time'
  | 'address'
  | 'sender'
  | 'receiver'
  | 'hash'
  | 'serial'
  | 'initiator'
  | 'fee'
  | 'status'
  | 'network'
  | 'callback'
  | 'ip'
  | 'currency'
  | 'custom'
  | 'select'
  | 'action';

/** 自定义列单元格排版；未开启的项不渲染。后续可继续加字段。 */
export type DataGridCustomLayout = {
  avatar?: boolean;
  icon?: boolean;
  tag?: boolean;
  rightTag?: boolean;
  copy?: boolean;
  secondary?: boolean;
};

export type DataGridColumn = {
  key: string;
  label: string;
  type?: DataGridColumnType;
  /** 列宽（px）。 */
  width?: number;
  align?: DataGridColumnAlign;
  /** 横向滚动时冻结；`left` / `right`。 */
  fixed?: DataGridColumnFixed;
  hidden?: boolean;
  /** 表头排序；序号列与操作列默认关闭。 */
  sortable?: boolean;
  /** 表头固定钉；序号列与操作列默认关闭。 */
  pinnable?: boolean;
  /** 双表头第二段文案；有值时表头为 `A｜b`。 */
  secondaryLabel?: string;
  /** `type: 'custom'` 时的单元格排版开关。 */
  custom?: DataGridCustomLayout;
};

export type DataGridNetworkValue = {
  name: CryptoName | string;
  label: string;
};

export type DataGridAddressValue = {
  text: string;
  /** 地址左侧 Tag。 */
  tags?: CryptoAddressSideTags;
  /** 地址与复制按钮之间的 Tag。 */
  rightTags?: CryptoAddressSideTags;
};

export type DataGridAmountValue = {
  value: string | number;
  unit?: string;
  /** 金额前的币种图标，如 `eds-trx-tron`。 */
  crypto?: CryptoName | string;
  /** 金额后的网络标签，如 `Tron`。 */
  network?: string;
};

/** 币种列：图标 + 单位 + 可选网络 Tag；主网不展示网络 Tag。 */
export type DataGridCurrencyValue = {
  unit: string;
  /** 币种图标，如 `eds-btc-bitcoin`。 */
  crypto?: CryptoName | string;
  /** 网络标签，如 `Tron`；主网币种省略或不展示。 */
  network?: string;
};

export type DataGridStatusValue = {
  label: string;
  status: 'danger' | 'warning' | 'success' | 'ready' | 'invalid';
};

export type DataGridInitiatorValue = {
  /** 发起人姓名；API 发起时用项目名称。 */
  name?: string;
  /** 发起人邮箱；单元格内不展示，溢出 tooltip 与复制可用。 */
  email?: string;
  /** API 发起：品牌色 API 图标 + 项目名称 + 项目编号。 */
  api?: boolean;
  projectName?: string;
  projectId?: string;
};

export type DataGridCustomValue = {
  /** 主文案；缺省为插槽内容。 */
  text?: string;
  /** 副文本，如邮箱；展示为 60% 字色。 */
  secondary?: string;
  /** 头像姓名。 */
  avatar?: string;
  /** 前置图标名。 */
  icon?: string;
  tag?: string;
  rightTag?: string;
};

export type DataGridRowAction = {
  key: string;
  label: string;
  icon?: string;
  danger?: boolean;
  disabled?: boolean;
};

export type DataGridBatchAction = {
  key: string;
  label: string;
  danger?: boolean;
};
