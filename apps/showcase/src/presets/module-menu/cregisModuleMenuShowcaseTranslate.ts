import type { ShowcaseLocale } from '@/data/i18n/types';
import type { ModuleMenuPresetGroup } from './cregisModuleMenuGroups';

type LocaleLabelMap = Partial<Record<ShowcaseLocale, string>> & { 'en-US': string };

/** Cregis Tasks 菜单 — 英文 key 保留给 itemSelect；Showcase 按 locale 显示中文。 */
const CREGIS_MODULE_MENU_SHOWCASE_LABELS: Record<string, LocaleLabelMap> = {
  'To Do': {
    'en-US': 'To Do',
    'zh-CN': '待办',
    'zh-TW': '待辦',
    'zh-HK': '待辦',
  },
  Approval: {
    'en-US': 'Approval',
    'zh-CN': '待审批',
    'zh-TW': '待審批',
    'zh-HK': '待審批',
  },
  Signing: {
    'en-US': 'Signing',
    'zh-CN': '待签名',
    'zh-TW': '待簽名',
    'zh-HK': '待簽名',
  },
  Completed: {
    'en-US': 'Completed',
    'zh-CN': '已办',
    'zh-TW': '已辦',
    'zh-HK': '已辦',
  },
  Approved: {
    'en-US': 'Approved',
    'zh-CN': '已审批',
    'zh-TW': '已審批',
    'zh-HK': '已審批',
  },
  Signed: {
    'en-US': 'Signed',
    'zh-CN': '已签名',
    'zh-TW': '已簽名',
    'zh-HK': '已簽名',
  },
  'All Records': {
    'en-US': 'All Records',
    'zh-CN': '全部',
    'zh-TW': '全部',
    'zh-HK': '全部',
  },
  Assets: {
    'en-US': 'Assets',
    'zh-CN': '资产',
    'zh-TW': '資產',
    'zh-HK': '資產',
  },
  Send: {
    'en-US': 'Send',
    'zh-CN': '发送',
    'zh-TW': '發送',
    'zh-HK': '發送',
  },
  Receive: {
    'en-US': 'Receive',
    'zh-CN': '接收',
    'zh-TW': '接收',
    'zh-HK': '接收',
  },
  Records: {
    'en-US': 'Records',
    'zh-CN': '记录',
    'zh-TW': '記錄',
    'zh-HK': '記錄',
  },
  'Transaction Record': {
    'en-US': 'Transaction Record',
    'zh-CN': '交易记录',
    'zh-TW': '交易記錄',
    'zh-HK': '交易記錄',
  },
  Management: {
    'en-US': 'Management',
    'zh-CN': '管理',
    'zh-TW': '管理',
    'zh-HK': '管理',
  },
  Address: {
    'en-US': 'Address',
    'zh-CN': '地址',
    'zh-TW': '地址',
    'zh-HK': '地址',
  },
  'Wallet Settings': {
    'en-US': 'Wallet Settings',
    'zh-CN': '钱包设置',
    'zh-TW': '錢包設置',
    'zh-HK': '錢包設置',
  },
  'Total Assets': {
    'en-US': 'Total Assets',
    'zh-CN': '总资产',
    'zh-TW': '總資產',
    'zh-HK': '總資產',
  },
  'Hide balance valuation': {
    'en-US': 'Hide balance valuation',
    'zh-CN': '隐藏资产估值',
    'zh-TW': '隱藏資產估值',
    'zh-HK': '隱藏資產估值',
  },
  'Show balance valuation': {
    'en-US': 'Show balance valuation',
    'zh-CN': '显示资产估值',
    'zh-TW': '顯示資產估值',
    'zh-HK': '顯示資產估值',
  },
  '$ 91,293.10': {
    'en-US': '$ 91,293.10',
    'zh-CN': '$ 91,293.10',
    'zh-TW': '$ 91,293.10',
    'zh-HK': '$ 91,293.10',
  },
  'Create Wallet': {
    'en-US': 'Create Wallet',
    'zh-CN': '创建钱包',
    'zh-TW': '創建錢包',
    'zh-HK': '創建錢包',
  },
  'Multi-sig': {
    'en-US': 'Multi-sig',
    'zh-CN': '多签',
    'zh-TW': '多簽',
    'zh-HK': '多簽',
  },
  'Single-sig': {
    'en-US': 'Single-sig',
    'zh-CN': '单签',
    'zh-TW': '單簽',
    'zh-HK': '單簽',
  },
  Sharding: {
    'en-US': 'Sharding',
    'zh-CN': '分片',
    'zh-TW': '分片',
    'zh-HK': '分片',
  },
  'Pixel Studio Pr.': {
    'en-US': 'Pixel Studio Pr.',
    'zh-CN': 'Pixel Studio Pr.',
    'zh-TW': 'Pixel Studio Pr.',
    'zh-HK': 'Pixel Studio Pr.',
  },
  'Northwind Treasury': {
    'en-US': 'Northwind Treasury',
    'zh-CN': 'Northwind Treasury',
    'zh-TW': 'Northwind Treasury',
    'zh-HK': 'Northwind Treasury',
  },
  Test: {
    'en-US': 'Test',
    'zh-CN': 'Test',
    'zh-TW': 'Test',
    'zh-HK': 'Test',
  },
  '$ 88,071.60': {
    'en-US': '$ 88,071.60',
    'zh-CN': '$ 88,071.60',
    'zh-TW': '$ 88,071.60',
    'zh-HK': '$ 88,071.60',
  },
  '$ 0.73': {
    'en-US': '$ 0.73',
    'zh-CN': '$ 0.73',
    'zh-TW': '$ 0.73',
    'zh-HK': '$ 0.73',
  },
  '$ 3,220.77': {
    'en-US': '$ 3,220.77',
    'zh-CN': '$ 3,220.77',
    'zh-TW': '$ 3,220.77',
    'zh-HK': '$ 3,220.77',
  },
  'Sent Request': {
    'en-US': 'Sent Request',
    'zh-CN': '我发起的',
    'zh-TW': '我發起的',
    'zh-HK': '我發起的',
  },
  'Sub-Address': {
    'en-US': 'Sub-Address',
    'zh-CN': '子地址管理',
    'zh-TW': '子地址管理',
    'zh-HK': '子地址管理',
  },
  'Payout Record': {
    'en-US': 'Payout Record',
    'zh-CN': '提币记录',
    'zh-TW': '提幣記錄',
    'zh-HK': '提幣記錄',
  },
  'Wallet Payout': {
    'en-US': 'Wallet Payout',
    'zh-CN': '钱包提币',
    'zh-TW': '錢包提幣',
    'zh-HK': '錢包提幣',
  },
  'Sub-Address Payout': {
    'en-US': 'Sub-Address Payout',
    'zh-CN': '子地址提币',
    'zh-TW': '子地址提幣',
    'zh-HK': '子地址提幣',
  },
  Transactions: {
    'en-US': 'Transactions',
    'zh-CN': '交易记录',
    'zh-TW': '交易記錄',
    'zh-HK': '交易記錄',
  },
  History: {
    'en-US': 'History',
    'zh-CN': '历史记录',
    'zh-TW': '歷史記錄',
    'zh-HK': '歷史記錄',
  },
  Processing: {
    'en-US': 'Processing',
    'zh-CN': '处理中',
    'zh-TW': '處理中',
    'zh-HK': '處理中',
  },
  Collection: {
    'en-US': 'Collection',
    'zh-CN': '归集',
    'zh-TW': '歸集',
    'zh-HK': '歸集',
  },
  'Rule Configuration': {
    'en-US': 'Rule Configuration',
    'zh-CN': '规则配置',
    'zh-TW': '規則配置',
    'zh-HK': '規則配置',
  },
  'Task Record': {
    'en-US': 'Task Record',
    'zh-CN': '任务记录',
    'zh-TW': '任務記錄',
    'zh-HK': '任務記錄',
  },
  'API Collection': {
    'en-US': 'API Collection',
    'zh-CN': 'API归集',
    'zh-TW': 'API歸集',
    'zh-HK': 'API歸集',
  },
  'Collection Record': {
    'en-US': 'Collection Record',
    'zh-CN': '归集记录',
    'zh-TW': '歸集記錄',
    'zh-HK': '歸集記錄',
  },
  Callback: {
    'en-US': 'Callback',
    'zh-CN': '回调记录',
    'zh-TW': '回調記錄',
    'zh-HK': '回調記錄',
  },
  'Callback Error': {
    'en-US': 'Callback Error',
    'zh-CN': '异常回调',
    'zh-TW': '異常回調',
    'zh-HK': '異常回調',
  },
  'History Callback': {
    'en-US': 'History Callback',
    'zh-CN': '历史回调',
    'zh-TW': '歷史回調',
    'zh-HK': '歷史回調',
  },
  Settings: {
    'en-US': 'Settings',
    'zh-CN': '设置',
    'zh-TW': '設置',
    'zh-HK': '設置',
  },
  'Payment Record': {
    'en-US': 'Payment Record',
    'zh-CN': '支付记录',
    'zh-TW': '支付記錄',
    'zh-HK': '支付記錄',
  },
  'Settlement Record': {
    'en-US': 'Settlement Record',
    'zh-CN': '结算记录',
    'zh-TW': '結算記錄',
    'zh-HK': '結算記錄',
  },
  'Payment Exception Record': {
    'en-US': 'Payment Exception Record',
    'zh-CN': '异常支付单记录',
    'zh-TW': '異常支付單記錄',
    'zh-HK': '異常支付單記錄',
  },
  'Order Record': {
    'en-US': 'Order Record',
    'zh-CN': '订单记录',
    'zh-TW': '訂單記錄',
    'zh-HK': '訂單記錄',
  },
  'Bulk Transfer Record': {
    'en-US': 'Bulk Transfer Record',
    'zh-CN': '批量转账记录',
    'zh-TW': '批量轉賬記錄',
    'zh-HK': '批量轉賬記錄',
  },
  'Refund Record': {
    'en-US': 'Refund Record',
    'zh-CN': '退款记录',
    'zh-TW': '退款記錄',
    'zh-HK': '退款記錄',
  },
  'Policy Settings': {
    'en-US': 'Policy Settings',
    'zh-CN': '策略',
    'zh-TW': '策略',
    'zh-HK': '策略',
  },
  Automation: {
    'en-US': 'Automation',
    'zh-CN': '自动化',
    'zh-TW': '自動化',
    'zh-HK': '自動化',
  },
  AML: {
    'en-US': 'AML',
    'zh-CN': 'AML',
    'zh-TW': 'AML',
    'zh-HK': 'AML',
  },
  'AML Query': {
    'en-US': 'AML Query',
    'zh-CN': 'AML查询',
    'zh-TW': 'AML查詢',
    'zh-HK': 'AML查詢',
  },
  'Query Records': {
    'en-US': 'Query Records',
    'zh-CN': '查询记录',
    'zh-TW': '查詢記錄',
    'zh-HK': '查詢記錄',
  },
  'Auto Rules': {
    'en-US': 'Auto Rules',
    'zh-CN': '自动规则',
    'zh-TW': '自動規則',
    'zh-HK': '自動規則',
  },
  Logs: {
    'en-US': 'Logs',
    'zh-CN': '日志',
    'zh-TW': '日誌',
    'zh-HK': '日誌',
  },
  'Address Book': {
    'en-US': 'Address Book',
    'zh-CN': '地址簿',
    'zh-TW': '地址簿',
    'zh-HK': '地址簿',
  },
  Whitelist: {
    'en-US': 'Whitelist',
    'zh-CN': '白名单',
    'zh-TW': '白名單',
    'zh-HK': '白名單',
  },
  Blacklist: {
    'en-US': 'Blacklist',
    'zh-CN': '黑名单',
    'zh-TW': '黑名單',
    'zh-HK': '黑名單',
  },
  Webhook: {
    'en-US': 'Webhook',
    'zh-CN': 'Webhook',
    'zh-TW': 'Webhook',
    'zh-HK': 'Webhook',
  },
  'Webhook Config': {
    'en-US': 'Configuration',
    'zh-CN': 'Webhook配置',
    'zh-TW': 'Webhook設定',
    'zh-HK': 'Webhook設定',
  },
  'Push Records': {
    'en-US': 'Delivery Logs',
    'zh-CN': '推送记录',
    'zh-TW': '推送記錄',
    'zh-HK': '推送記錄',
  },
  'Team Subscription': {
    'en-US': 'Team Subscription',
    'zh-CN': '团队订阅',
    'zh-TW': '團隊訂閱',
    'zh-HK': '團隊訂閱',
  },
  'Team Account Balance': {
    'en-US': 'Team Account Balance',
    'zh-CN': '团队账户',
    'zh-TW': '團隊賬戶',
    'zh-HK': '團隊賬戶',
  },
  'Order Management': {
    'en-US': 'Order Management',
    'zh-CN': '订单管理',
    'zh-TW': '訂單管理',
    'zh-HK': '訂單管理',
  },
  Member: {
    'en-US': 'Member',
    'zh-CN': '成员',
    'zh-TW': '成員',
    'zh-HK': '成員',
  },
  Role: {
    'en-US': 'Role',
    'zh-CN': '角色',
    'zh-TW': '角色',
    'zh-HK': '角色',
  },
  'Team Security': {
    'en-US': 'Team Security',
    'zh-CN': '团队安全',
    'zh-TW': '團隊安全',
    'zh-HK': '團隊安全',
  },
  'API Manage': {
    'en-US': 'API Manage',
    'zh-CN': 'API管理',
    'zh-TW': 'API管理',
    'zh-HK': 'API管理',
  },
  Overview: {
    'en-US': 'Overview',
    'zh-CN': '总览',
    'zh-TW': '總覽',
    'zh-HK': '總覽',
  },
  'Fee Records': {
    'en-US': 'Fee Records',
    'zh-CN': '费用记录',
    'zh-TW': '費用記錄',
    'zh-HK': '費用記錄',
  },
  'Gas Proxy Payment Records': {
    'en-US': 'Gas Proxy Payment Records',
    'zh-CN': 'Gas代付记录',
    'zh-TW': 'Gas代付記錄',
    'zh-HK': 'Gas代付記錄',
  },
};

export function createCregisModuleMenuShowcaseTranslate(
  locale: ShowcaseLocale,
): (text: string) => string {
  return (text: string) => {
    const entry = CREGIS_MODULE_MENU_SHOWCASE_LABELS[text];
    if (!entry) return text;
    return entry[locale] ?? entry['en-US'] ?? text;
  };
}

export function translateCregisModuleMenuPresetGroups(
  groups: ModuleMenuPresetGroup[],
  locale: ShowcaseLocale,
): ModuleMenuPresetGroup[] {
  const translate = createCregisModuleMenuShowcaseTranslate(locale);

  return groups.map((group) => ({
    ...group,
    title: group.title ? translate(group.title) : undefined,
    items: group.items.map((item) => ({
      ...item,
      label: translate(item.label),
      subitems: item.subitems?.map((subItem) => ({
        ...subItem,
        label: translate(subItem.label),
      })),
    })),
  }));
}
