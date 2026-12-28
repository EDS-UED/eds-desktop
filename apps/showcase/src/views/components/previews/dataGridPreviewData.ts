import { showcaseText, tokenOption } from '@/data/showcasePropLabels';
import type {
  DataGridAddressValue,
  DataGridColumn,
  DataGridColumnAlign,
  DataGridColumnType,
  DataGridInitiatorValue,
  DataGridItem,
  DataGridRowAction,
  DataGridStatusValue,
  EgFilterCondition,
} from '@eds/desktop-components';
import { formatGroupedNumber } from '@eds/desktop-components';

export const DATA_GRID_PAGE_SIZE = 20;
export const DATA_GRID_DEFAULT_ROW_COUNT = 13;
export const DATA_GRID_LARGE_ROW_COUNT = 52;
export const DATA_GRID_MAX_MIDDLE_COLUMNS = 15;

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
  tokenOption('币种', 'currency'),
  tokenOption('回调地址', 'callback'),
  tokenOption('IP', 'ip'),
  tokenOption('自定义', 'custom'),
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
  currency: 'Currency',
  callback: 'Callback URL',
  ip: 'IP',
  custom: 'Custom',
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
showcaseText('Currency', '币种');
showcaseText('Callback URL', '回调地址');
showcaseText('IP', 'IP');
showcaseText('Custom', '自定义');
showcaseText('Slot content', '插槽内容');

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
  initiator: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.initiator, width: 136 },
  fee: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.fee, width: 124 },
  status: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.status, width: 116, align: 'center' },
  network: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.network, width: 200 },
  currency: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.currency, width: 168 },
  callback: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.callback, width: 210 },
  ip: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.ip, width: 114 },
  custom: { label: DATA_GRID_COLUMN_TYPE_EN_LABELS.custom, width: 240 },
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
  '币种',
  '回调地址',
  'IP',
  '自定义',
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
  币种: 'Currency',
  回调地址: 'Callback URL',
  IP: 'IP',
  自定义: 'Custom',
  插槽内容: 'Slot content',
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
  热钱包: 'Hot wallet',
  观察: 'Watch',
  取消: 'Unpin',
  升序: 'Ascending',
  降序: 'Descending',
  批处理: 'Batch',
  导出: 'Export',
  总金额: 'Total Amount',
  总矿工费: 'Total Miner Fee',
  成功: 'Success',
  失败: 'Failed',
  无效: 'Invalid',
  待处理: 'Pending',
  处理中: 'Processing',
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
  'serial',
  'initiator',
  'fee',
  'status',
  'network',
  'callback',
  'ip',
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

const ADDRESS_RIGHT_TAGS = {
  hot: {
    system: {
      family: 'system' as const,
      systemType: 'solid-brand' as const,
      label: '热钱包',
      size: 'sm' as const,
    },
  },
  watch: {
    system: {
      family: 'system' as const,
      systemType: 'solid-brand' as const,
      label: '观察',
      size: 'sm' as const,
    },
  },
} satisfies Record<string, DataGridAddressValue['rightTags']>;

const DEMO_ROWS: DataGridItem[] = [
  {
    amount: {
      value: '11.1115',
      unit: 'TRX',
      crypto: 'eds-trx-tron',
      network: 'Tron',
    },
    currency: {
      unit: 'BTC',
      crypto: 'eds-btc-bitcoin',
      network: 'Bitcoin',
    },
    time: '2026-07-16 13:52:36',
    address: { text: 'TNMEUgwLYacQEGk2ej3oAxtigWwo5PdJ2T' },
    sender: { text: 'TNMEUgwLYacQEGk2ej3oAxtigWwo5PdJ2T' },
    receiver: { text: 'TKEC7q6fz9mP2nQ8vR4sT1uW3xY5zA7bC9dE' },
    hash: { text: 'a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456' },
    serial: '202607160001',
    initiator: { name: 'Sam', email: 'sam.s******@cregis.io' },
    fee: { value: '1.12', unit: 'TRX' },
    status: { label: 'Success', status: 'success' },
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
    currency: {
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
    hash: { text: 'b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1' },
    serial: '202607160002',
    initiator: { name: 'Alex', email: 'alex.w******@cregis.io' },
    fee: { value: '0.84', unit: 'TRX' },
    status: { label: 'Failed', status: 'danger' },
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
    currency: {
      unit: 'XLM',
      crypto: 'eds-xlm-stellar',
      network: 'Stellar',
    },
    time: '2026-06-05 13:44:29',
    address: {
      text: 'TKEC7q6fz9mP2nQ8vR4sT1uW3xY5zA7bC9dE',
      tags: ADDRESS_TAGS.merchant,
      rightTags: ADDRESS_RIGHT_TAGS.hot,
    },
    sender: { text: 'TKEC7q6fz9mP2nQ8vR4sT1uW3xY5zA7bC9dE' },
    receiver: {
      text: 'TU76TiAjtZ8r9LF56DAgN17VqsFzv372Fv',
      tags: ADDRESS_TAGS.merchant,
      rightTags: ADDRESS_RIGHT_TAGS.hot,
    },
    hash: {
      text: 'c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2',
      tags: ADDRESS_TAGS.merchant,
      rightTags: ADDRESS_RIGHT_TAGS.hot,
    },
    serial: '202606050003',
    initiator: { name: 'Sam', email: 'sam.s******@cregis.io' },
    fee: { value: '1.05', unit: 'TRX' },
    status: { label: 'Invalid', status: 'invalid' },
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
    currency: {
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
    hash: { text: 'd4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3' },
    serial: '202606050004',
    initiator: { name: 'Mina', email: 'mina.k******@cregis.io' },
    fee: { value: '0.00012', unit: 'BTC' },
    status: { label: 'Pending', status: 'warning' },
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
    currency: {
      unit: 'USDT',
      crypto: 'eds-usdt-tether usd',
      network: 'Tron',
    },
    time: '2026-07-16 10:01:33',
    address: {
      text: 'TU76TiAjtZ8r9LF56DAgN17VqsFzv372Fv',
      tags: ADDRESS_TAGS.api2,
      rightTags: ADDRESS_RIGHT_TAGS.watch,
    },
    sender: {
      text: 'TU76TiAjtZ8r9LF56DAgN17VqsFzv372Fv',
      tags: ADDRESS_TAGS.api2,
      rightTags: ADDRESS_RIGHT_TAGS.watch,
    },
    receiver: { text: 'TKunaWqAabJXfEsC4KW8tMc4Z8R3H4pbr6' },
    hash: {
      text: 'e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3d4',
      tags: ADDRESS_TAGS.api2,
      rightTags: ADDRESS_RIGHT_TAGS.watch,
    },
    serial: '202607160005',
    initiator: { name: 'Alex', email: 'alex.w******@cregis.io' },
    fee: { value: '1.20', unit: 'TRX' },
    status: { label: 'Processing', status: 'ready' },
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
    currency: {
      unit: 'XLM',
      crypto: 'eds-xlm-stellar',
      network: 'Stellar',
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
      rightTags: ADDRESS_RIGHT_TAGS.watch,
    },
    hash: {
      text: 'f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3d4e5',
      tags: ADDRESS_TAGS.api1,
    },
    serial: '202607160006',
    initiator: { name: 'Mina', email: 'mina.k******@cregis.io' },
    fee: { value: '0.96', unit: 'TRX' },
    status: { label: 'Success', status: 'success' },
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

export function isDataGridAddressTagColumn(raw: unknown) {
  const type = parseDataGridColumnType(raw);
  return type === 'address' || type === 'sender' || type === 'receiver' || type === 'hash';
}

export function isDataGridInitiatorColumn(raw: unknown) {
  return parseDataGridColumnType(raw) === 'initiator';
}

export function isDataGridStatusColumn(raw: unknown) {
  return parseDataGridColumnType(raw) === 'status';
}

export function isDataGridCustomColumn(raw: unknown) {
  return parseDataGridColumnType(raw) === 'custom';
}

export const dataGridStatusSourceOptions = [
  tokenOption('跟随数据', 'follow'),
  tokenOption('成功', 'success'),
  tokenOption('警告', 'warning'),
  tokenOption('危险', 'danger'),
  tokenOption('就绪', 'ready'),
  tokenOption('无效', 'invalid'),
];

const DATA_GRID_STATUS_SOURCE_VALUES: Record<string, DataGridStatusValue> = {
  success: { label: 'Success', status: 'success' },
  warning: { label: 'Pending', status: 'warning' },
  danger: { label: 'Failed', status: 'danger' },
  ready: { label: 'Processing', status: 'ready' },
  invalid: { label: 'Invalid', status: 'invalid' },
};

const DATA_GRID_API_INITIATORS: DataGridInitiatorValue[] = [
  { api: true, projectName: 'Cregis Pay', projectId: 'P-10021' },
  { api: true, projectName: 'UDun API', projectId: 'P-10022' },
  { api: true, projectName: 'Wallet Hub', projectId: 'P-10023' },
];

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
  if (Boolean(state.largeData)) return DATA_GRID_LARGE_ROW_COUNT;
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

function applyDataGridAddressTagVisibility(
  value: unknown,
  showLeft: boolean,
  showRight: boolean,
) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  const record = { ...(value as Record<string, unknown>) };
  if (!showLeft) delete record.tags;
  if (!showRight) delete record.rightTags;
  return record;
}

export function buildDataGridDemoRows(
  count: number,
  columns: DataGridColumn[],
  state: Record<string, unknown> = {},
): DataGridItem[] {
  if (count <= 0) return [];
  return Array.from({ length: count }, (_, index) => {
    const source = DEMO_ROWS[index % DEMO_ROWS.length];
    const row: DataGridItem = { id: String(index + 1) };
    for (const column of columns) {
      if (!column.type || column.type === 'index' || column.type === 'action') continue;
      const raw = source[column.type] ?? '';
      const columnIndex = Number.parseInt(column.key.replace(/^col/, ''), 10);
      if (isDataGridAddressTagColumn(column.type) && Number.isFinite(columnIndex)) {
        row[column.key] = applyDataGridAddressTagVisibility(
          raw,
          state[`columnLeftTag${columnIndex}`] !== false,
          state[`columnRightTag${columnIndex}`] === true,
        );
        continue;
      }
      if (column.type === 'initiator' && state[`columnInitiatorApi${columnIndex}`] === true) {
        row[column.key] = DATA_GRID_API_INITIATORS[index % DATA_GRID_API_INITIATORS.length];
        continue;
      }
      if (column.type === 'status') {
        const source = String(state[`columnStatusSource${columnIndex}`] ?? 'follow');
        row[column.key] = DATA_GRID_STATUS_SOURCE_VALUES[source] ?? raw;
        continue;
      }
      if (column.type === 'custom') {
        const initiator = source.initiator as { name?: string; email?: string } | undefined;
        row[column.key] = {
          text: '插槽内容',
          secondary: initiator?.email ?? 'alex.w******@cregis.io',
          avatar: initiator?.name ?? 'Alex',
          icon: 'eds-information',
          tag: 'Tag',
          rightTag: 'Tag',
        };
        continue;
      }
      row[column.key] = raw;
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
    const custom = type === 'custom';
    const singleHeader = custom && Boolean(state[`columnCustomSingleHeader${index}`]);
    const dualHeader =
      custom && Boolean(state[`columnCustomDualHeader${index}`]) && !singleHeader;
    const showHeaderText = !custom || Boolean(state[`columnCustomHeaderText${index}`]);
    const labelRaw = String(state[`columnLabel${index}`] ?? '').trim() || meta.label;
    const secondaryRaw =
      String(state[`columnCustomSecondaryLabel${index}`] ?? '').trim() || 'b';
    const label = custom
      ? dualHeader
        ? showHeaderText
          ? labelRaw
          : 'A'
        : showHeaderText
          ? labelRaw
          : ''
      : labelRaw;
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
      secondaryLabel: dualHeader ? (showHeaderText ? secondaryRaw : 'b') : undefined,
      custom: custom
        ? {
            avatar: Boolean(state[`columnCustomAvatar${index}`]),
            icon: Boolean(state[`columnCustomIcon${index}`]),
            tag: Boolean(state[`columnCustomTag${index}`]),
            rightTag: Boolean(state[`columnCustomRightTag${index}`]),
            copy: Boolean(state[`columnCustomCopy${index}`]),
            secondary: Boolean(state[`columnCustomSecondary${index}`]),
          }
        : undefined,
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
export const dataGridTotalAmountLabel = 'Total Amount';
export const dataGridTotalFeeLabel = 'Total Miner Fee';

showcaseText('Total Amount', '总金额');
showcaseText('Total Miner Fee', '总矿工费');
showcaseText('Follow data', '跟随数据');
showcaseText('API initiated', 'API 发起');
showcaseText('Tag source', 'Tag 来源');
showcaseText('Success', '成功');
showcaseText('Failed', '失败');
showcaseText('Invalid', '无效');
showcaseText('Pending', '待处理');
showcaseText('Processing', '处理中');

const FILTER_STATUS_TO_TAG: Record<string, string> = {
  'status-waiting': 'ready',
  'status-in-progress': 'warning',
  'status-error-warning': 'danger',
  'status-success-done': 'success',
  'status-canceled-invalid': 'invalid',
};

function readAmountParts(value: unknown): { amount: number; unit: string } | null {
  if (value == null || value === '') return null;
  if (typeof value === 'number' && Number.isFinite(value)) return { amount: value, unit: '' };
  if (typeof value === 'string') {
    const amount = Number(value.replace(/,/g, ''));
    return Number.isFinite(amount) ? { amount, unit: '' } : null;
  }
  if (typeof value === 'object' && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    const amount = Number(String(record.value ?? '').replace(/,/g, ''));
    if (!Number.isFinite(amount)) return null;
    return { amount, unit: typeof record.unit === 'string' ? record.unit : '' };
  }
  return null;
}

function stringifyDataGridFilterValue(value: unknown): string {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (typeof value !== 'object' || Array.isArray(value)) return '';
  const record = value as Record<string, unknown>;
  if (typeof record.label === 'string') return record.label;
  if (typeof record.text === 'string') return record.text;
  if (typeof record.name === 'string') return record.name;
  if (typeof record.email === 'string') return record.email;
  if (record.value != null) return String(record.value);
  return '';
}

function readRowFieldByType(
  row: DataGridItem,
  columns: DataGridColumn[],
  type: DataGridColumnType,
): unknown {
  const column = columns.find((item) => item.type === type);
  return column ? row[column.key] : undefined;
}

function matchFilterOperator(haystack: string, operatorId: string, needle: string) {
  const left = haystack.trim().toLowerCase();
  const right = needle.trim().toLowerCase();
  if (operatorId === 'is-empty') return !left;
  if (operatorId === 'is-not-empty') return Boolean(left);
  if (!right) return true;
  if (operatorId === 'equals') return left === right;
  if (operatorId === 'not-equals') return left !== right;
  if (operatorId === 'contains') return left.includes(right);
  if (operatorId === 'not-contains') return !left.includes(right);
  return left.includes(right);
}

function matchTimeRange(raw: unknown, operatorId: string, value: string) {
  const text = stringifyDataGridFilterValue(raw);
  if (operatorId === 'is-empty') return !text;
  if (operatorId === 'is-not-empty') return Boolean(text);
  if (!value.trim()) return true;
  const [start = '', end = ''] = value.split(',', 2);
  const day = text.slice(0, 10);
  if (start && day < start) return false;
  if (end && day > end) return false;
  return true;
}

function matchStatusCondition(raw: unknown, operatorId: string, value: string) {
  const record =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : null;
  const label = stringifyDataGridFilterValue(raw);
  const status = typeof record?.status === 'string' ? record.status : '';
  const expectedStatus = FILTER_STATUS_TO_TAG[value] ?? '';
  const haystack = [label, status, expectedStatus ? status : value].filter(Boolean).join(' ');
  if (expectedStatus) {
    if (operatorId === 'not-equals' || operatorId === 'not-contains') {
      return status !== expectedStatus;
    }
    if (operatorId === 'is-empty') return !status && !label;
    if (operatorId === 'is-not-empty') return Boolean(status || label);
    return status === expectedStatus;
  }
  return matchFilterOperator(haystack, operatorId, value);
}

export function filterDataGridRows(
  rows: DataGridItem[],
  columns: DataGridColumn[],
  conditions: EgFilterCondition[],
): DataGridItem[] {
  const active = conditions.filter(
    (condition) =>
      condition.operatorId === 'is-empty' ||
      condition.operatorId === 'is-not-empty' ||
      Boolean(condition.value.trim()),
  );
  if (!active.length) return rows;

  return rows.filter((row) =>
    active.every((condition) => {
      if (condition.fieldId === 'network') {
        return matchFilterOperator(
          stringifyDataGridFilterValue(readRowFieldByType(row, columns, 'network')),
          condition.operatorId,
          condition.value,
        );
      }
      if (condition.fieldId === 'address') {
        const address = stringifyDataGridFilterValue(readRowFieldByType(row, columns, 'address'));
        const sender = stringifyDataGridFilterValue(readRowFieldByType(row, columns, 'sender'));
        const receiver = stringifyDataGridFilterValue(readRowFieldByType(row, columns, 'receiver'));
        return [address, sender, receiver].some((item) =>
          matchFilterOperator(item, condition.operatorId, condition.value),
        );
      }
      if (condition.fieldId === 'status') {
        return matchStatusCondition(
          readRowFieldByType(row, columns, 'status'),
          condition.operatorId,
          condition.value,
        );
      }
      if (condition.fieldId === 'time') {
        return matchTimeRange(
          readRowFieldByType(row, columns, 'time'),
          condition.operatorId,
          condition.value,
        );
      }
      return true;
    }),
  );
}

function sumDataGridAmount(
  rows: DataGridItem[],
  columns: DataGridColumn[],
  type: 'amount' | 'fee',
) {
  let total = 0;
  const units = new Set<string>();
  for (const row of rows) {
    const parts = readAmountParts(readRowFieldByType(row, columns, type));
    if (!parts) continue;
    total += parts.amount;
    if (parts.unit) units.add(parts.unit);
  }
  const grouped = formatGroupedNumber(Number(total.toFixed(12)));
  return units.size === 1 ? `${grouped} ${[...units][0]}` : grouped;
}

export function buildDataGridStatisticsItems(
  rows: DataGridItem[],
  columns: DataGridColumn[],
  labels: { amount: string; fee: string },
) {
  return [
    { text: labels.amount, number: sumDataGridAmount(rows, columns, 'amount') },
    { text: labels.fee, number: sumDataGridAmount(rows, columns, 'fee') },
  ];
}
