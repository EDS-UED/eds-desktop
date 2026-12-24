import { showcaseText, tokenOption } from '@/data/showcasePropLabels';
import type {
  DataGridAddressValue,
  DataGridColumn,
  DataGridColumnAlign,
  DataGridColumnType,
  DataGridItem,
  DataGridRowAction,
} from '@eds/desktop-components';

export const DATA_GRID_PAGE_SIZE = 20;
export const DATA_GRID_DEFAULT_ROW_COUNT = 13;
export const DATA_GRID_MAX_MIDDLE_COLUMNS = 10;

type DataGridMiddleColumnType = Exclude<DataGridColumnType, 'index' | 'action' | 'select'>;

export const dataGridColumnTypeOptions = [
  tokenOption('金额', 'amount'),
  tokenOption('时间', 'time'),
  tokenOption('地址', 'address'),
  tokenOption('发送方', 'sender'),
  tokenOption('接收方', 'receiver'),
  tokenOption('交易哈希', 'hash'),
  tokenOption('编号', 'serial'),
  tokenOption('发起', 'initiator'),
  tokenOption('矿工费', 'fee'),
  tokenOption('状态', 'status'),
  tokenOption('网络', 'network'),
  tokenOption('回调地址', 'callback'),
  tokenOption('IP', 'ip'),
];

const DATA_GRID_COLUMN_TYPE_EN_LABELS: Record<DataGridMiddleColumnType, string> = {
  amount: 'Amount',
  time: 'Time',
  address: 'Address',
  sender: 'Sender',
  receiver: 'Receiver',
  hash: 'Transaction Hash',
  serial: 'ID',
  initiator: 'Started by',
  fee: 'Miner Fee',
  status: 'Status',
  network: 'Network',
  callback: 'Callback URL',
  ip: 'IP',
};

showcaseText('Amount', '金额');
showcaseText('Time', '时间');
showcaseText('Address', '地址');
showcaseText('Sender', '发送方');
showcaseText('Receiver', '接收方');
showcaseText('Transaction Hash', '交易哈希');
showcaseText('ID', '编号');
showcaseText('Started by', '发起');
showcaseText('Miner Fee', '矿工费');
showcaseText('Status', '状态');
showcaseText('Network', '网络');
showcaseText('Callback URL', '回调地址');
showcaseText('IP', 'IP');

export const DATA_GRID_COLUMN_TYPE_META: Record<
  DataGridMiddleColumnType,
  { label: string; width: number; align?: DataGridColumnAlign }
> = {
  amount: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.amount, width: 280 },
  time: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.time, width: 192 },
  address: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.address, width: 430 },
  sender: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.sender, width: 430 },
  receiver: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.receiver, width: 430 },
  hash: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.hash, width: 430 },
  serial: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.serial, width: 192 },
  initiator: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.initiator, width: 220 },
  fee: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.fee, width: 124 },
  status: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.status, width: 116, align: 'center' },
  network: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.network, width: 200 },
  callback: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.callback, width: 210 },
  ip: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.ip, width: 114 },
};

const DATA_GRID_COLUMN_TYPE_ZH_LABELS = [
  '金额',
  '时间',
  '地址',
  '发送方',
  '接收方',
  '交易哈希',
  '编号',
  '发起',
  '矿工费',
  '状态',
  '网络',
  '回调地址',
  'IP',
  '类型',
  '创建人',
  '创建时间',
  '回调 URL',
  '请求 IP 地址',
] as const;

const DATA_GRID_LEGACY_COLUMN_TYPES: Record<string, DataGridMiddleColumnType> = {
  type: 'serial',
  creator: 'initiator',
  url: 'callback',
  custom: 'ip',
};

const DATA_GRID_LEGACY_WIDTHS = ['140', '180', '112', '520', '220', '160'];

export function isDataGridDefaultColumnLabel(label: string) {
  const trimmed = label.trim();
  if (!trimmed) return true;
  return (
    Object.values(DATA_GRID_COLUMN_TYPE_META).some((item) => item.label === trimmed) ||
    Object.values(DATA_GRID_COLUMN_TYPE_EN_LABELS).includes(trimmed) ||
    DATA_GRID_COLUMN_TYPE_ZH_LABELS.includes(trimmed as (typeof DATA_GRID_COLUMN_TYPE_ZH_LABELS)[number]) ||
    ['Type', 'Creator', 'Created Time', 'Request IP Address', 'Initiator', '发起人'].includes(trimmed)
  );
}

const DATA_GRID_PREVIEW_ZH_TO_EN: Record<string, string> = {
  金额: 'Amount',
  时间: 'Time',
  地址: 'Address',
  发送方: 'Sender',
  接收方: 'Receiver',
  交易哈希: 'Transaction Hash',
  编号: 'ID',
  发起: 'Started by',
  矿工费: 'Miner Fee',
  状态: 'Status',
  网络: 'Network',
  回调地址: 'Callback URL',
  IP: 'IP',
  类型: 'Type',
  创建人: 'Creator',
  创建时间: 'Created Time',
  '回调 URL': 'Callback URL',
  '请求 IP 地址': 'Request IP Address',
  操作: 'Action',
  刷新: 'Refresh',
  新增: 'Add',
  更多: 'More',
  总数: 'Total',
  条结果: 'Results',
  钉在左侧: 'Pin left',
  取消: 'Unpin',
  升序: 'Ascending',
  降序: 'Descending',
  批处理: 'Batch',
  导出: 'Export',
  刷新金额: 'Refresh Amount',
  地址余额: 'Address Balance',
  编辑: 'Edit',
  启用: 'Enable',
  停用: 'Disable',
  设为默认付款地址: 'Set as default payment address',
  设为默认收款地址: 'Set as default receive address',
  暂无数据: 'No data',
};

export function dataGridPreviewDisplayKey(raw: string) {
  return DATA_GRID_PREVIEW_ZH_TO_EN[raw] ?? raw;
}

export const DATA_GRID_DEFAULT_MIDDLE_TYPES: DataGridMiddleColumnType[] = [
  'amount',
  'time',
  'address',
  'sender',
  'receiver',
  'hash',
  'status',
  'network',
];

showcaseText('Refresh Amount', '刷新金额');
showcaseText('Address Balance', '地址余额');
showcaseText('Edit', '编辑');
showcaseText('Enable', '启用');
showcaseText('Disable', '停用');
showcaseText('Set as default payment address', '设为默认付款地址');
showcaseText('Set as default receive address', '设为默认收款地址');

export const dataGridMoreActions: DataGridRowAction[] = [
  { key: 'refresh-amount', label: 'Refresh Amount', icon: 'eds-arrow-refresh' },
  { key: 'address-balance', label: 'Address Balance', icon: 'eds-crypto-amount' },
  { key: 'edit', label: 'Edit', icon: 'eds-editor' },
  { key: 'enable', label: 'Enable', icon: 'eds-enable', disabled: true },
  { key: 'disable', label: 'Disable', icon: 'eds-disable' },
  {
    key: 'default-payment',
    label: 'Set as default payment address',
    icon: 'eds-enable',
    disabled: true,
  },
  {
    key: 'default-receive',
    label: 'Set as default receive address',
    icon: 'eds-enable',
    disabled: true,
  },
];

const ADDRESS_TAGS = {
  merchant: {
    system: {
      family: 'system' as const,
      systemType: 'solid-brand' as const,
      label: '商户地址',
      size: 'sm' as const,
    },
  },
  api2: {
    system: {
      family: 'system' as const,
      systemType: 'solid-brand' as const,
      label: 'API-2',
      size: 'sm' as const,
    },
  },
  api1: {
    system: {
      family: 'system' as const,
      systemType: 'solid-brand' as const,
      label: 'API-1',
      size: 'sm' as const,
    },
  },
} satisfies Record<string, DataGridAddressValue['tags']>;

const DEMO_ROWS: DataGridItem[] = [
  {
    amount: {
      value: '11.1115',
      unit: 'TRX',
      crypto: 'eds-trx-tron',
      network: 'Tron',
    },
    time: '2026-07-16 13:52:36',
    address: { text: 'TNMEUgwLYacQEGk2ej3oAxtigWwo5PdJ2T' },
    sender: { text: 'TNMEUgwLYacQEGk2ej3oAxtigWwo5PdJ2T' },
    receiver: { text: 'TKEC7q6fz9mP2nQ8vR4sT1uW3xY5zA7bC9dE' },
    hash: 'a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
    serial: '202607160001',
    initiator: 'sam.s******@cregis.io',
    fee: { value: '1.12', unit: 'TRX' },
    status: 'Standard',
    network: { name: 'eds-trx-tron', label: 'Tron' },
    callback: 'https://www.udun.io',
    ip: '192.168.2.1',
  },
  {
    amount: {
      value: '1280.50',
      unit: 'USDT',
      crypto: 'eds-usdt-tether usd',
      network: 'Tron',
    },
    time: '2026-07-16 09:58:03',
    address: {
      text: '0xc00e8fd64bfa34c91d2e7a0b5f18c4d9e6a73b21',
    },
    sender: {
      text: '0xc00e8fd64bfa34c91d2e7a0b5f18c4d9e6a73b21',
    },
    receiver: { text: '0x8a1b2c3d4e5f678901234567890abcdef1234567' },
    hash: 'b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1',
    serial: '202607160002',
    initiator: 'sam.s******@cregis.io',
    fee: { value: '0.84', unit: 'TRX' },
    status: 'Standard',
    network: { name: 'eds-bnb-binance coin', label: 'BNB Smart Chain' },
    callback: 'https://www.udun.io',
    ip: '192.168.2.1',
  },
  {
    amount: {
      value: '0.00',
      unit: 'USDT',
      crypto: 'eds-usdt-tether usd',
      network: 'Tron',
    },
    time: '2026-06-05 13:44:29',
    address: {
      text: 'TKEC7q6fz9mP2nQ8vR4sT1uW3xY5zA7bC9dE',
      tags: ADDRESS_TAGS.merchant,
    },
    sender: { text: 'TKEC7q6fz9mP2nQ8vR4sT1uW3xY5zA7bC9dE' },
    receiver: {
      text: 'TU76TiAjtZ8r9LF56DAgN17VqsFzv372Fv',
      tags: ADDRESS_TAGS.merchant,
    },
    hash: 'c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2',
    serial: '202606050003',
    initiator: 'sam.s******@cregis.io',
    fee: { value: '1.05', unit: 'TRX' },
    status: 'Standard',
    network: { name: 'eds-trx-tron', label: 'Tron' },
    callback: 'https://www.udun.io',
    ip: '',
  },
  {
    amount: {
      value: '3.22',
      unit: 'BTC',
      crypto: 'eds-btc-bitcoin',
      network: 'Bitcoin',
    },
    time: '2026-06-05 11:45:49',
    address: {
      text: '17tBPdy1eohdHKvP8sN2mL4qR6tU8vW0xY2z',
    },
    sender: { text: '17tBPdy1eohdHKvP8sN2mL4qR6tU8vW0xY2z' },
    receiver: { text: '1BoatSLRHtKNngkdXEeobR76b53LETtpyT' },
    hash: 'd4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3',
    serial: '202606050004',
    initiator: 'sam.s******@cregis.io',
    fee: { value: '0.00012', unit: 'BTC' },
    status: 'Standard',
    network: { name: 'eds-btc-bitcoin', label: 'Bitcoin' },
    callback: 'https://www.udun.io',
    ip: '',
  },
  {
    amount: {
      value: '560.00',
      unit: 'USDT',
      crypto: 'eds-usdt-tether usd',
      network: 'Tron',
    },
    time: '2026-07-16 10:01:33',
    address: {
      text: 'TU76TiAjtZ8r9LF56DAgN17VqsFzv372Fv',
      tags: ADDRESS_TAGS.api2,
    },
    sender: {
      text: 'TU76TiAjtZ8r9LF56DAgN17VqsFzv372Fv',
      tags: ADDRESS_TAGS.api2,
    },
    receiver: { text: 'TKunaWqAabJXfEsC4KW8tMc4Z8R3H4pbr6' },
    hash: 'e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3d4',
    serial: '202607160005',
    initiator: 'sam.s******@cregis.io',
    fee: { value: '1.20', unit: 'TRX' },
    status: 'Standard',
    network: { name: 'eds-trx-tron', label: 'Tron' },
    callback: '',
    ip: '192.168.2.1',
  },
  {
    amount: {
      value: '12.08',
      unit: 'USDT',
      crypto: 'eds-usdt-tether usd',
      network: 'Tron',
    },
    time: '2026-07-16 10:01:06',
    address: {
      text: 'TKunaWqAabJXfEsC4KW8tMc4Z8R3H4pbr6',
      tags: ADDRESS_TAGS.api1,
    },
    sender: { text: 'TKunaWqAabJXfEsC4KW8tMc4Z8R3H4pbr6' },
    receiver: {
      text: 'TKunaWqAabJXfEsC4KW8tMc4Z8R3H4pbr6',
      tags: ADDRESS_TAGS.api1,
    },
    hash: 'f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3d4e5',
    serial: '202607160006',
    initiator: 'sam.s******@cregis.io',
    fee: { value: '0.96', unit: 'TRX' },
    status: 'Standard',
    network: { name: 'eds-trx-tron', label: 'Tron' },
    callback: '',
    ip: '192.168.2.1',
  },
];

export function defaultDataGridColumnSortable(type: DataGridMiddleColumnType): boolean {
  return type === 'amount' || type === 'time';
}

export function defaultDataGridColumnAlign(type: DataGridMiddleColumnType): DataGridColumnAlign {
  return DATA_GRID_COLUMN_TYPE_META[type].align ?? 'left';
}

export function parseDataGridColumnAlign(raw: unknown): DataGridColumnAlign {
  const value = String(raw ?? 'left');
  if (value === 'center' || value === 'right') return value;
  return 'left';
}

export function parseDataGridColumnType(raw: unknown): DataGridMiddleColumnType {
  const value = String(raw ?? 'ip');
  if (value in DATA_GRID_COLUMN_TYPE_META) {
    return value as DataGridMiddleColumnType;
  }
  return DATA_GRID_LEGACY_COLUMN_TYPES[value] ?? 'ip';
}

export function parseDataGridMiddleColumnCount(state: Record<string, unknown>): number {
  const parsed = Number.parseInt(String(state.columnCount ?? DATA_GRID_DEFAULT_MIDDLE_TYPES.length), 10);
  if (!Number.isFinite(parsed)) return DATA_GRID_DEFAULT_MIDDLE_TYPES.length;
  return Math.min(DATA_GRID_MAX_MIDDLE_COLUMNS, Math.max(1, parsed));
}

export function parseDataGridRowCount(state: Record<string, unknown>): number {
  const parsed = Number.parseInt(String(state.dataVolume ?? DATA_GRID_DEFAULT_ROW_COUNT), 10);
  if (!Number.isFinite(parsed)) return DATA_GRID_DEFAULT_ROW_COUNT;
  return Math.min(100, Math.max(0, parsed));
}

export function isDataGridKnownColumnWidth(width: string) {
  return (
    Object.values(DATA_GRID_COLUMN_TYPE_META).some((item) => String(item.width) === width) ||
    DATA_GRID_LEGACY_WIDTHS.includes(width)
  );
}

export function buildDataGridDemoRows(
  count: number,
  columns: DataGridColumn[],
): DataGridItem[] {
  if (count <= 0) return [];
  return Array.from({ length: count }, (_, index) => {
    const source = DEMO_ROWS[index % DEMO_ROWS.length];
    const row: DataGridItem = { id: String(index + 1) };
    for (const column of columns) {
      if (!column.type || column.type === 'index' || column.type === 'action') continue;
      row[column.key] = source[column.type] ?? '';
    }
    return row;
  });
}

export function buildDataGridColumns(state: Record<string, unknown>): DataGridColumn[] {
  const middleCount = parseDataGridMiddleColumnCount(state);
  const freezeIndex = Boolean(state.freezeIndexColumn);
  const freezeAction = Boolean(state.freezeActionColumn);
  const showAction = Boolean(state.showActionColumn);

  const columns: DataGridColumn[] = [
    {
      key: 'index',
      label: '#',
      type: 'index',
      width: 64,
      fixed: freezeIndex ? 'left' : undefined,
    },
  ];

  for (let index = 1; index <= middleCount; index += 1) {
    const type = parseDataGridColumnType(
      state[`columnType${index}`] ?? DATA_GRID_DEFAULT_MIDDLE_TYPES[index - 1] ?? 'ip',
    );
    const meta = DATA_GRID_COLUMN_TYPE_META[type];
    const label = String(state[`columnLabel${index}`] ?? '').trim() || meta.label;
    const widthRaw = Number.parseInt(String(state[`columnWidth${index}`] ?? meta.width), 10);
    const width = Number.isFinite(widthRaw) && widthRaw > 0 ? widthRaw : meta.width;
    const fixedRaw = String(state[`columnFixed${index}`] ?? 'none');
    const sortableRaw = state[`columnSortable${index}`];
    columns.push({
      key: `col${index}`,
      label,
      type,
      width,
      align: parseDataGridColumnAlign(state[`columnAlign${index}`] ?? defaultDataGridColumnAlign(type)),
      sortable:
        sortableRaw == null ? defaultDataGridColumnSortable(type) : Boolean(sortableRaw),
      fixed: fixedRaw === 'left' || fixedRaw === 'right' ? fixedRaw : undefined,
    });
  }

  columns.push({
    key: 'action',
    label: 'Action',
    type: 'action',
    align: 'right',
    hidden: !showAction,
    fixed: freezeAction ? 'right' : undefined,
  });

  return columns;
}

export const dataGridFilterFields = [
  { id: 'network', label: 'Network', kind: 'input' as const },
  { id: 'type', label: 'Type', kind: 'dropdown' as const },
  { id: 'address', label: 'Address', kind: 'input' as const },
  { id: 'status', label: 'Status', kind: 'status' as const },
  { id: 'time', label: 'Created Time', kind: 'time-range' as const },
];

showcaseText('Action', '操作');
showcaseText('Action items', '操作项');
showcaseText('No data', '暂无数据');
showcaseText('Refresh', '刷新');
showcaseText('Add', '新增');
showcaseText('More', '更多');
showcaseText('Total', '总数');
showcaseText('Results', '条结果');
showcaseText('Pin left', '钉在左侧');
showcaseText('Unpin', '取消');
showcaseText('Ascending', '升序');
showcaseText('Descending', '降序');
showcaseText('Batch', '批处理');
showcaseText('Export', '导出');

export const dataGridEmptyText = 'No data';
export const dataGridToolbarTitle = 'Address';
export const dataGridRefreshLabel = 'Refresh';
export const dataGridAddLabel = 'Add';
export const dataGridMoreLabel = 'More';
export const dataGridPaginerTotal = 'Total';
export const dataGridPaginerResults = 'Results';
export const dataGridPinLabel = 'Pin left';
export const dataGridUnpinLabel = 'Unpin';
export const dataGridSortAscLabel = 'Ascending';
export const dataGridSortDescLabel = 'Descending';
