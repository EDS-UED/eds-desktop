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
  | 'select'
  | 'action';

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
};

export type DataGridNetworkValue = {
  name: CryptoName | string;
  label: string;
};

export type DataGridAddressValue = {
  text: string;
  tags?: CryptoAddressSideTags;
};

export type DataGridAmountValue = {
  value: string | number;
  unit?: string;
  /** 金额前的币种图标，如 `eds-trx-tron`。 */
  crypto?: CryptoName | string;
  /** 金额后的网络标签，如 `Tron`。 */
  network?: string;
};

export type DataGridStatusValue = {
  label: string;
  status: 'danger' | 'warning' | 'success' | 'ready' | 'invalid';
};

export type DataGridRowAction = {
  key: string;
  label: string;
  icon?: string;
  danger?: boolean;
  disabled?: boolean;
};
