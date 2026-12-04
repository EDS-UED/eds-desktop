import type { CregisModuleMenuBusinessTitle } from './businessModuleTitles';
import { moduleMenuComponentDefaultPresetGroups } from './moduleMenuComponentDefaultPreset';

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

/** Showcase preset 键；含 Nav Bar 未单独列出的派生菜单变体。 */
export type CregisModuleMenuPresetTitle =
  | CregisModuleMenuBusinessTitle
  | 'WaaS (Order)';

/** Cregis Wallet — 业务定稿菜单（与 Showcase 复制提示词一致）。 */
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

/** Cregis Risk Control — 业务定稿菜单。 */
const cregisRiskControlModuleMenuGroups: ModuleMenuPresetGroup[] = [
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

/** Cregis Payment Engine — 业务定稿菜单。 */
const cregisPaymentEngineModuleMenuGroups: ModuleMenuPresetGroup[] = [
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

/** Cregis WaaS (Order) — 订单模式项目模块菜单（与 Payment Engine 无关）。 */
const cregisWaasOrderModuleMenuGroups: ModuleMenuPresetGroup[] = [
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

/** Cregis Account Settings — 业务定稿菜单（与 Showcase 复制提示词一致）。 */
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

/** Cregis Notifications — 业务定稿菜单（与 Showcase 复制提示词一致）。 */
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

/** Cregis Manage — 业务定稿菜单（与 Showcase 复制提示词一致）。 */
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

/** Cregis WaaS — 业务定稿菜单（与 Showcase 复制提示词一致）。 */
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

export const cregisModuleMenuByTitle: Partial<
  Record<CregisModuleMenuPresetTitle, ModuleMenuPresetGroup[]>
> = {
  Wallet: cregisWalletModuleMenuGroups,
  Tasks: cregisTasksModuleMenuGroups,
  WaaS: cregisWaasModuleMenuGroups,
  'WaaS (Order)': cregisWaasOrderModuleMenuGroups,
  'Payment Engine': cregisPaymentEngineModuleMenuGroups,
  'Risk Control': cregisRiskControlModuleMenuGroups,
  Manage: cregisManageModuleMenuGroups,
  Notifications: cregisNotificationsModuleMenuGroups,
  'Account Settings': cregisAccountSettingsModuleMenuGroups,
};

/** 未配置模块回退：组件场景默认菜单（`buildModuleMenuCustomizeDefaults`）。 */
export const cregisDefaultModuleMenuGroups = moduleMenuComponentDefaultPresetGroups;

export function getCregisModuleMenuGroups(
  title: CregisModuleMenuPresetTitle,
): ModuleMenuPresetGroup[] {
  return cregisModuleMenuByTitle[title] ?? cregisDefaultModuleMenuGroups;
}
