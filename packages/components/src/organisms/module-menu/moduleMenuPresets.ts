import type { FlotationMenuItemPreset } from '../../molecules/flotation/flotationPresets';

/** 场景菜单文案本地化入口；未传时按原文渲染。 */
export type ModuleMenuTranslate = (text: string) => string;

export type ModuleMenuBusinessScenario = 'cregis' | 'udun';

export type ModuleMenuPresetAvatar = {
  name: string;
  colorIndex?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
};

export type ModuleMenuPresetSubItem = {
  label: string;
  icon: string;
};

export type ModuleMenuPresetItem = {
  label: string;
  icon: string;
  tier?: 1 | 2;
  subitems?: ModuleMenuPresetSubItem[];
  avatar?: ModuleMenuPresetAvatar;
  message?: string;
  messageType?: 'subtle' | 'brand' | 'danger';
  focusBackground?: 'inherit' | 'same-white';
  showReddot?: boolean;
};

export type ModuleMenuPresetGroup = {
  title?: string;
  items: ModuleMenuPresetItem[];
};

/** Cregis 模块名 — 与 Cregis Nav Bar 一致。 */
export const cregisModuleMenuBusinessTitles = [
  'Wallet',
  'Tasks',
  'WaaS',
  'Payment Engine',
  'Report',
  'Risk Control',
  'Manage',
  'Marketplace',
  'Notifications',
  'Account Settings',
] as const;

/** UDun 模块名 — 与 UDun Nav Bar 一致；与 Cregis 列表独立。 */
export const udunModuleMenuBusinessTitles = [
  'Wallet',
  'Approval',
  'Developer',
  'Bill',
  'Risk Control',
  'Manage',
  'Auto-Signing',
  'Account Settings',
] as const;

export type CregisModuleMenuBusinessTitle = (typeof cregisModuleMenuBusinessTitles)[number];
export type UdunModuleMenuBusinessTitle = (typeof udunModuleMenuBusinessTitles)[number];

export const DEFAULT_CREGIS_MODULE_MENU_BUSINESS_TITLE: CregisModuleMenuBusinessTitle = 'Wallet';
export const DEFAULT_UDUN_MODULE_MENU_BUSINESS_TITLE: UdunModuleMenuBusinessTitle = 'Wallet';

/** Cregis：标题走 EgFlotation Combo（模块菜单下拉标题）。 */
export const cregisModuleMenuBusinessTitlesWithFlotationTitle: readonly CregisModuleMenuBusinessTitle[] =
  ['Wallet', 'WaaS', 'Payment Engine'];

/** UDun：标题走 EgFlotation Combo（Wallet 钱包切换，与 Cregis Wallet 同型）。 */
export const udunModuleMenuBusinessTitlesWithFlotationTitle: readonly UdunModuleMenuBusinessTitle[] =
  ['Wallet'];

export function moduleMenuBusinessTitlesForScenario(
  scenario: ModuleMenuBusinessScenario,
): readonly string[] {
  return scenario === 'udun' ? udunModuleMenuBusinessTitles : cregisModuleMenuBusinessTitles;
}

export function defaultModuleMenuBusinessTitleForScenario(
  scenario: ModuleMenuBusinessScenario,
): string {
  return scenario === 'udun'
    ? DEFAULT_UDUN_MODULE_MENU_BUSINESS_TITLE
    : DEFAULT_CREGIS_MODULE_MENU_BUSINESS_TITLE;
}

export function moduleMenuBusinessTitleUsesFlotationTitle(
  scenario: ModuleMenuBusinessScenario,
  title: string,
): boolean {
  const titles =
    scenario === 'udun'
      ? udunModuleMenuBusinessTitlesWithFlotationTitle
      : cregisModuleMenuBusinessTitlesWithFlotationTitle;
  return (titles as readonly string[]).includes(title);
}

/** Cregis Wallet — 钱包模块菜单。 */
const cregisWalletModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Assets', icon: 'eds-coin-btc' },
      { label: 'Send', icon: 'eds-arrow-up' },
      { label: 'Receive', icon: 'eds-arrow-down' },
    ],
  },
  {
    title: 'Records',
    items: [
      {
        label: 'Transaction Record',
        icon: 'eds-convert',
        tier: 2,
        subitems: [
          { label: 'History', icon: 'eds-text-journal' },
          { label: 'Processing', icon: 'eds-clocks' },
        ],
      },
      {
        label: 'Collection Record',
        icon: 'eds-gather',
        tier: 2,
        subitems: [
          { label: 'History', icon: 'eds-text-journal' },
          { label: 'Processing', icon: 'eds-clocks' },
        ],
      },
    ],
  },
  {
    title: 'Management',
    items: [
      { label: 'Address', icon: 'eds-address-books' },
      { label: 'Wallet Settings', icon: 'eds-gear' },
    ],
  },
];

const cregisTasksModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    title: 'To Do',
    items: [
      { label: 'Approval', icon: 'eds-stamp' },
      {
        label: 'Signing',
        icon: 'eds-signature-pen',
        message: '99+',
        messageType: 'danger',
        focusBackground: 'same-white',
      },
    ],
  },
  {
    title: 'Completed',
    items: [
      { label: 'Approved', icon: 'eds-batch' },
      { label: 'Signed', icon: 'eds-work-done' },
    ],
  },
  {
    items: [
      { label: 'All Records', icon: 'eds-list-square' },
      {
        label: 'Sent Request',
        icon: 'eds-list-square',
        avatar: { name: 'Point', colorIndex: 10, size: 'xs' },
      },
    ],
  },
];

/** Cregis Risk Control — 风控模块菜单。 */
export const cregisRiskControlModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Policy Settings', icon: 'eds-engine' },
      { label: 'Automation', icon: 'eds-automatic' },
      {
        label: 'AML',
        icon: 'eds-text-logs-safety',
        tier: 2,
        subitems: [
          { label: 'Query Records', icon: 'eds-text-journal' },
          { label: 'Auto Rules', icon: 'eds-engine' },
        ],
      },
    ],
  },
  {
    items: [{ label: 'Logs', icon: 'eds-text-logs' }],
  },
  {
    title: 'Address Book',
    items: [
      { label: 'Whitelist', icon: 'eds-white-list' },
      { label: 'Blacklist', icon: 'eds-black-list' },
    ],
  },
];

/** Cregis Payment Engine — 支付引擎项目模块菜单。 */
export const cregisPaymentEngineModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Order Record', icon: 'eds-text-journal' },
      { label: 'Settlement Record', icon: 'eds-task-list' },
      { label: 'Payment Exception Record', icon: 'eds-text-abnormal', showReddot: true },
    ],
  },
  {
    title: 'Callback',
    items: [
      { label: 'Callback Error', icon: 'eds-text-abnormal' },
      { label: 'History Callback', icon: 'eds-history' },
    ],
  },
  {
    items: [{ label: 'Settings', icon: 'eds-gear' }],
  },
];

/** Cregis WaaS (Order) — WaaS 订单模式项目模块菜单（与 Payment Engine 无关）。 */
export const cregisWaasOrderModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Order Record', icon: 'eds-text-journal' },
      { label: 'Bulk Transfer Record', icon: 'eds-arrow-left-right' },
      { label: 'Refund Record', icon: 'eds-arrow-exit-left' },
      { label: 'Payment Exception Record', icon: 'eds-text-abnormal', showReddot: true },
    ],
  },
  {
    title: 'Payout Record',
    items: [{ label: 'Wallet Payout', icon: 'eds-arrow-launch-square' }],
  },
  {
    title: 'Callback',
    items: [
      { label: 'Callback Error', icon: 'eds-text-abnormal' },
      { label: 'History Callback', icon: 'eds-history' },
    ],
  },
  {
    items: [{ label: 'Settings', icon: 'eds-gear' }],
  },
];

const cregisAccountSettingsModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Preference', icon: 'eds-user-preference' },
      { label: 'Account Security', icon: 'eds-asafety' },
      { label: 'MPC Network', icon: 'eds-website' },
      { label: 'About Cregis', icon: 'eds-cregis' },
    ],
  },
];

const cregisNotificationsModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Team Activities', icon: 'eds-team' },
      { label: 'Transactions', icon: 'eds-convert' },
      { label: 'Tasks', icon: 'eds-circulation' },
      { label: 'Announcements', icon: 'eds-push' },
      { label: 'AML Alerts', icon: 'eds-alarm' },
    ],
  },
];

const cregisManageModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Team Subscription', icon: 'eds-diamond' },
      {
        label: 'Team Account Balance',
        icon: 'eds-usd-accounting',
        tier: 2,
        subitems: [
          { label: 'Overview', icon: 'eds-dashboard' },
          { label: 'Fee Records', icon: 'eds-text-amount' },
          { label: 'Gas Proxy Payment Records', icon: 'eds-text-logs-policy' },
        ],
      },
      { label: 'Order Management', icon: 'eds-text-order' },
    ],
  },
  {
    items: [
      { label: 'Member', icon: 'eds-user-information' },
      { label: 'Role', icon: 'eds-team' },
    ],
  },
  {
    items: [
      { label: 'Team Security', icon: 'eds-asafety' },
      { label: 'API Manage', icon: 'eds-api-box' },
      {
        label: 'Webhook',
        icon: 'eds-webhook',
        tier: 2,
        subitems: [
          { label: 'Webhook Config', icon: 'eds-api-box' },
          { label: 'Push Records', icon: 'eds-text-push' },
        ],
      },
    ],
  },
];

export const cregisWaasModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [{ label: 'Sub-Address', icon: 'eds-address-books' }],
  },
  {
    title: 'Payout Record',
    items: [
      { label: 'Wallet Payout', icon: 'eds-arrow-launch-square' },
      { label: 'Sub-Address Payout', icon: 'eds-payor-book' },
    ],
  },
  {
    title: 'Transactions',
    items: [
      { label: 'History', icon: 'eds-text-journal' },
      { label: 'Processing', icon: 'eds-clocks' },
    ],
  },
  {
    title: 'Collection',
    items: [
      { label: 'Rule Configuration', icon: 'eds-list-configure' },
      { label: 'Task Record', icon: 'eds-arrow-reply-all-email' },
      { label: 'API Collection', icon: 'eds-api-box' },
      {
        label: 'Collection Record',
        icon: 'eds-gather',
        tier: 2,
        subitems: [
          { label: 'History', icon: 'eds-text-journal' },
          { label: 'Processing', icon: 'eds-clocks' },
        ],
      },
    ],
  },
  {
    title: 'Callback',
    items: [
      { label: 'Callback Error', icon: 'eds-text-abnormal' },
      { label: 'History Callback', icon: 'eds-history' },
    ],
  },
  {
    items: [{ label: 'Settings', icon: 'eds-gear' }],
  },
];

/** 未单独配置模块（Report 等）的回退结构。 */
export const moduleMenuFallbackGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Label', icon: 'eds-add' },
      { label: 'Label', icon: 'eds-add' },
    ],
  },
  {
    title: 'Title',
    items: [
      {
        label: 'Label',
        icon: 'eds-add',
        tier: 2,
        subitems: [
          { label: 'Label', icon: 'eds-add' },
          { label: 'Label', icon: 'eds-add' },
        ],
      },
      { label: 'Label', icon: 'eds-add' },
    ],
  },
  {
    title: 'Title 2',
    items: [
      { label: 'Label', icon: 'eds-add' },
      { label: 'Label', icon: 'eds-add' },
    ],
  },
];

export const cregisModuleMenuByTitle: Partial<
  Record<CregisModuleMenuBusinessTitle, ModuleMenuPresetGroup[]>
> = {
  Wallet: cregisWalletModuleMenuGroups,
  Tasks: cregisTasksModuleMenuGroups,
  WaaS: cregisWaasModuleMenuGroups,
  'Payment Engine': cregisPaymentEngineModuleMenuGroups,
  'Risk Control': cregisRiskControlModuleMenuGroups,
  Manage: cregisManageModuleMenuGroups,
  Notifications: cregisNotificationsModuleMenuGroups,
  'Account Settings': cregisAccountSettingsModuleMenuGroups,
};

/** UDun Wallet — 钱包二级菜单。 */
const udunWalletModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [{ label: 'Assets', icon: 'eds-coin-btc' }],
  },
  {
    title: 'Trade',
    items: [
      { label: 'Send', icon: 'eds-arrow-up' },
      { label: 'Receive', icon: 'eds-arrow-down' },
      {
        label: 'Transactions',
        icon: 'eds-coin-trading',
        tier: 2,
        subitems: [
          { label: 'Processing', icon: 'eds-clocks' },
          { label: 'History', icon: 'eds-history' },
        ],
      },
    ],
  },
  {
    title: 'Address',
    items: [
      { label: 'Address Management', icon: 'eds-address-books' },
      { label: 'Address Balance', icon: 'eds-crypto-amount' },
    ],
  },
  {
    title: 'Collections',
    items: [
      { label: 'Rule Configuration', icon: 'eds-list-configure' },
      { label: 'Execution Records', icon: 'eds-arrow-reply-all-email' },
      {
        label: 'Collection Record',
        icon: 'eds-gather',
        tier: 2,
        subitems: [
          { label: 'Processing', icon: 'eds-clocks' },
          { label: 'History', icon: 'eds-history' },
        ],
      },
    ],
  },
  {
    items: [{ label: 'Wallet Settings', icon: 'eds-wallet-set' }],
  },
];

/** UDun Approval — 审批二级菜单。 */
const udunApprovalModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    title: 'Pending Approval',
    items: [
      { label: 'API Withdrawal', icon: 'eds-arrow-withdrawal' },
      { label: 'Manual Transfer', icon: 'eds-convert' },
    ],
  },
  {
    title: 'Pending Signature',
    items: [
      {
        label: 'API Withdrawal',
        icon: 'eds-arrow-withdrawal',
        message: '13',
        messageType: 'danger',
        focusBackground: 'same-white',
      },
      {
        label: 'Manual Transfer',
        icon: 'eds-convert',
        message: '10',
        messageType: 'danger',
        focusBackground: 'same-white',
      },
    ],
  },
  {
    title: 'Processed',
    items: [
      { label: 'Approved', icon: 'eds-text-approved' },
      { label: 'Signed', icon: 'eds-text-signed' },
    ],
  },
  {
    items: [
      { label: 'All', icon: 'eds-list-square' },
      {
        label: 'Initiated by Me',
        icon: 'eds-list-square',
        avatar: { name: 'Point', colorIndex: 10, size: 'xs' },
      },
    ],
  },
];

/** UDun Developer — 开发者二级菜单。 */
const udunDeveloperModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'API Integration', icon: 'eds-api-connector' },
      { label: 'IP Whitelist', icon: 'eds-text-whitelist' },
      { label: 'Webhook Config', icon: 'eds-webhook' },
    ],
  },
  {
    title: 'Callbacks',
    items: [
      {
        label: 'Error Callback',
        icon: 'eds-text-abnormal',
        tier: 2,
        subitems: [
          { label: 'API Callback', icon: 'eds-api-box' },
          { label: 'Webhook Push', icon: 'eds-text-push' },
        ],
      },
      {
        label: 'History Callback',
        icon: 'eds-history',
        tier: 2,
        subitems: [
          { label: 'API Callback', icon: 'eds-api-box' },
          { label: 'Webhook Push', icon: 'eds-text-push' },
        ],
      },
    ],
  },
  {
    items: [{ label: 'Setting', icon: 'eds-gear' }],
  },
];

/** UDun Manage — 管理二级菜单。 */
const udunManageModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    title: 'Subscription',
    items: [
      { label: 'Account', icon: 'eds-usd-accounting' },
      { label: 'Benefits', icon: 'eds-diamond' },
      { label: 'Subscription Order', icon: 'eds-text-order' },
    ],
  },
  {
    title: 'Team',
    items: [
      { label: 'Member', icon: 'eds-team' },
      { label: 'Address Book', icon: 'eds-associates' },
      { label: 'Merchant Information', icon: 'eds-real-name' },
    ],
  },
];

/** UDun Auto-Signing — 自动签名二级菜单。 */
const udunAutoSigningModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Rule Configuration', icon: 'eds-list-configure' },
      { label: 'Execution Record', icon: 'eds-history' },
      { label: 'Log', icon: 'eds-text-journal' },
    ],
  },
];

/** UDun Account Settings — 底栏「设置」二级菜单。 */
const udunAccountSettingsModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Account Security', icon: 'eds-asafety' },
      { label: 'Preference', icon: 'eds-user-preference' },
      { label: 'MPC Network', icon: 'eds-network-server' },
      { label: 'About UDun', icon: 'eds-information' },
    ],
  },
];

/** UDun Risk Control — 风控二级菜单。 */
const udunRiskControlModuleMenuGroups: ModuleMenuPresetGroup[] = [
  {
    items: [
      { label: 'Query Records', icon: 'eds-text-search' },
      { label: 'Auto Rules', icon: 'eds-text-logs-automation' },
      { label: 'Logs', icon: 'eds-text-journal' },
    ],
  },
];

/** UDun 菜单组数据；未列出的模块回退 `moduleMenuFallbackGroups`。 */
export const udunModuleMenuByTitle: Partial<
  Record<UdunModuleMenuBusinessTitle, ModuleMenuPresetGroup[]>
> = {
  Wallet: udunWalletModuleMenuGroups,
  Approval: udunApprovalModuleMenuGroups,
  Developer: udunDeveloperModuleMenuGroups,
  Manage: udunManageModuleMenuGroups,
  'Auto-Signing': udunAutoSigningModuleMenuGroups,
  'Risk Control': udunRiskControlModuleMenuGroups,
  'Account Settings': udunAccountSettingsModuleMenuGroups,
};

export function getCregisModuleMenuGroups(title: string): ModuleMenuPresetGroup[] {
  return (
    cregisModuleMenuByTitle[title as CregisModuleMenuBusinessTitle] ?? moduleMenuFallbackGroups
  );
}

export function getUdunModuleMenuGroups(title: string): ModuleMenuPresetGroup[] {
  return udunModuleMenuByTitle[title as UdunModuleMenuBusinessTitle] ?? moduleMenuFallbackGroups;
}

export function getModuleMenuGroups(
  scenario: ModuleMenuBusinessScenario,
  title: string,
): ModuleMenuPresetGroup[] {
  return scenario === 'udun' ? getUdunModuleMenuGroups(title) : getCregisModuleMenuGroups(title);
}

/** 已单独维护菜单组数据（非回退）的模块。 */
export function moduleMenuBusinessTitleHasMenuPreset(
  scenario: ModuleMenuBusinessScenario,
  title: string,
): boolean {
  if (moduleMenuBusinessTitleUsesFlotationTitle(scenario, title)) return true;
  const byTitle = scenario === 'udun' ? udunModuleMenuByTitle : cregisModuleMenuByTitle;
  return Object.prototype.hasOwnProperty.call(byTitle, title);
}

const WaaS_FLOTATION_TITLE_MENU_LABELS = [
  'Aurora Merchant',
  'Borealis Acquire',
  'Cascade Disburse',
  'Delta Escrow',
  'Ember Exchange',
  'Flint Ledger',
  'Granite Invoice',
  'Harbor Transit',
  'Ivory Vault',
  'Jasper Capture',
] as const;

const WaaS_FLOTATION_TITLE_ENABLED_ROWS = new Set([1, 2, 3, 5, 7, 8, 9, 10]);
const WaaS_FLOTATION_TITLE_REDDOT_ROWS = new Set([3, 4, 5, 7]);

function mapProjectFlotationItems(
  labels: readonly string[],
  enabledRows: Set<number>,
  reddotRows: Set<number>,
): FlotationMenuItemPreset[] {
  return labels.map((label, index) => {
    const row = index + 1;
    const enabled = enabledRows.has(row);

    return {
      label,
      boxType: 'text',
      showTag: !enabled,
      tag: enabled ? undefined : 'Disabled',
      tagStatus: 'danger',
      showReddot: reddotRows.has(row),
    };
  });
}

/** WaaS Module Menu 标题浮层 — 项目列表。 */
export const cregisWaasModuleMenuTitleFlotationItems: FlotationMenuItemPreset[] =
  mapProjectFlotationItems(
    WaaS_FLOTATION_TITLE_MENU_LABELS,
    WaaS_FLOTATION_TITLE_ENABLED_ROWS,
    WaaS_FLOTATION_TITLE_REDDOT_ROWS,
  );

const PAYMENT_ENGINE_FLOTATION_TITLE_MENU_LABELS = [
  'Apex Clearing',
  'BridgeNet Pay',
  'Cobalt Gateway',
  'Dune Acquire',
  'Echo Settlement',
  'Falcon Payout',
] as const;

const PAYMENT_ENGINE_FLOTATION_TITLE_ENABLED_ROWS = new Set([1, 2, 4, 5, 6]);
const PAYMENT_ENGINE_FLOTATION_TITLE_REDDOT_ROWS = new Set([3, 4]);

/** Payment Engine Module Menu 标题浮层 — 独立项目列表。 */
export const cregisPaymentEngineModuleMenuTitleFlotationItems: FlotationMenuItemPreset[] =
  mapProjectFlotationItems(
    PAYMENT_ENGINE_FLOTATION_TITLE_MENU_LABELS,
    PAYMENT_ENGINE_FLOTATION_TITLE_ENABLED_ROWS,
    PAYMENT_ENGINE_FLOTATION_TITLE_REDDOT_ROWS,
  );

/** Wallet Module Menu 标题浮层 — 钱包卡片列表。 */
export const cregisWalletModuleMenuTitleFlotationItems: FlotationMenuItemPreset[] = [
  {
    label: 'Pixel Studio Pr.',
    boxType: 'wallet-card',
    walletSignatureTag: 'Multi-sig',
    walletShardActive: true,
    walletShardLabel: 'Sharding',
    walletBalance: '$ 88,071.60',
  },
  {
    label: 'Northwind Treasury',
    boxType: 'wallet-card',
    walletSignatureTag: 'Multi-sig',
    walletShardActive: true,
    walletShardLabel: 'Sharding',
    walletBalance: '$ 0.73',
  },
  {
    label: 'Test',
    boxType: 'wallet-card',
    walletSignatureTag: 'Single-sig',
    walletShardActive: false,
    walletShardLabel: 'Sharding',
    walletBalance: '$ 3,220.77',
  },
];

function parseWalletFlotationBalanceAmount(raw: string | undefined): number {
  if (!raw?.trim()) return 0;
  const normalized = raw.trim().replace(/^\$/, '').replace(/,/g, '').trim();
  return Number.parseFloat(normalized) || 0;
}

/** 各钱包估值相加，格式与卡片行一致（`$ 1,234.56`）。 */
export function formatCregisWalletFlotationTotalAmount(
  items: readonly FlotationMenuItemPreset[],
): string {
  const sum = items.reduce(
    (acc, item) => acc + parseWalletFlotationBalanceAmount(item.walletBalance),
    0,
  );
  const formatted = new Intl.NumberFormat(undefined, {
    useGrouping: true,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(sum);
  return `$ ${formatted}`;
}

/** Wallet Module Menu 标题浮层 — 演示总资产（由卡片列表汇总）。 */
export const cregisWalletModuleMenuTitleFlotationTotalAmount = formatCregisWalletFlotationTotalAmount(
  cregisWalletModuleMenuTitleFlotationItems,
);

const MODULE_MENU_TITLE_FLOTATION_BASE_PROPS = {
  width: 288,
  maxHeight: 540,
  closeOnScroll: true,
  placement: 'bottom' as const,
  align: 'start' as const,
  listScroll: true,
  scrollSelectedToCenter: true,
} as const;

/** 与 `cregisWaasModuleMenuTitleFlotationItems` 相同（历史导出名）。 */
export const cregisModuleMenuTitleFlotationItems = cregisWaasModuleMenuTitleFlotationItems;

export const cregisModuleMenuTitleFlotationProps = {
  ...MODULE_MENU_TITLE_FLOTATION_BASE_PROPS,
  addLabel: 'Create Project',
};

export function getCregisModuleMenuTitleFlotationItems(
  moduleTitle: string,
): FlotationMenuItemPreset[] {
  if (moduleTitle === 'Wallet') return cregisWalletModuleMenuTitleFlotationItems;
  if (moduleTitle === 'Payment Engine') return cregisPaymentEngineModuleMenuTitleFlotationItems;
  return cregisWaasModuleMenuTitleFlotationItems;
}

export type CregisModuleMenuTitleFlotationProps = {
  width: number;
  maxHeight: number;
  closeOnScroll: boolean;
  placement: 'bottom';
  align: 'start';
  listScroll: boolean;
  scrollSelectedToCenter: boolean;
  addLabel: string;
  menuSurfaceClass?: string;
};

export function getCregisModuleMenuTitleFlotationProps(
  moduleTitle: string,
): CregisModuleMenuTitleFlotationProps {
  if (moduleTitle === 'Wallet') {
    return {
      ...MODULE_MENU_TITLE_FLOTATION_BASE_PROPS,
      maxHeight: 567,
      addLabel: 'Create Wallet',
      menuSurfaceClass: 'eds-flotation-menu--wallet-picker',
    };
  }
  if (moduleTitle === 'Payment Engine') {
    return {
      ...MODULE_MENU_TITLE_FLOTATION_BASE_PROPS,
      addLabel: 'Create Project',
    };
  }
  return {
    ...MODULE_MENU_TITLE_FLOTATION_BASE_PROPS,
    addLabel: 'Create Project',
  };
}

/** WaaS → Doris Studio；Wallet → 当前钱包名；其余浮层标题模块 → 模块名。 */
export function resolveCregisModuleMenuFlotationTitle(moduleTitle: string): string {
  if (moduleTitle === 'WaaS') return 'Doris Studio';
  if (moduleTitle === 'Wallet') return 'Pixel Studio Pr.';
  return moduleTitle;
}
