import type { ShowcaseLocale } from '@/data/i18n/types';
import type { ModuleMenuPresetGroup } from './cregisModuleMenuGroups';
import {
  createCregisModuleMenuShowcaseTranslate,
  translateCregisModuleMenuPresetGroups,
} from './cregisModuleMenuShowcaseTranslate';

type LocaleLabelMap = Partial<Record<ShowcaseLocale, string>> & { 'en-US': string };

/** UDun 专用或覆盖 Cregis 同名 key 的 Showcase 文案（canonical 仍为 en-US label）。 */
const UDUN_MODULE_MENU_SHOWCASE_LABELS: Record<string, LocaleLabelMap> = {
  /** 模块区标题（与 Nav Bar 模块 key 一致；Account Settings 展示为 Setting / 设置）。 */
  Wallet: {
    'en-US': 'Wallet',
    'zh-CN': '钱包',
    'zh-TW': '錢包',
    'zh-HK': '錢包',
  },
  Approval: {
    'en-US': 'Approval',
    'zh-CN': '审批',
    'zh-TW': '審批',
    'zh-HK': '審批',
  },
  Developer: {
    'en-US': 'Developer',
    'zh-CN': '开发者',
    'zh-TW': '開發者',
    'zh-HK': '開發者',
  },
  Bill: {
    'en-US': 'Bill',
    'zh-CN': '账单',
    'zh-TW': '賬單',
    'zh-HK': '賬單',
  },
  'Risk Control': {
    'en-US': 'Risk Control',
    'zh-CN': '风控',
    'zh-TW': '風控',
    'zh-HK': '風控',
  },
  Manage: {
    'en-US': 'Manage',
    'zh-CN': '管理',
    'zh-TW': '管理',
    'zh-HK': '管理',
  },
  'Auto-Signing': {
    'en-US': 'Auto-Signing',
    'zh-CN': '自动签名',
    'zh-TW': '自動簽名',
    'zh-HK': '自動簽名',
  },
  'Account Settings': {
    'en-US': 'Setting',
    'zh-CN': '设置',
    'zh-TW': '設置',
    'zh-HK': '設置',
  },
  Trade: {
    'en-US': 'Trade',
    'zh-CN': '交易',
    'zh-TW': '交易',
    'zh-HK': '交易',
  },
  Address: {
    'en-US': 'Address',
    'zh-CN': '地址',
    'zh-TW': '地址',
    'zh-HK': '地址',
  },
  Collections: {
    'en-US': 'Collections',
    'zh-CN': '归集',
    'zh-TW': '歸集',
    'zh-HK': '歸集',
  },
  'Address Management': {
    'en-US': 'Address Management',
    'zh-CN': '地址管理',
    'zh-TW': '地址管理',
    'zh-HK': '地址管理',
  },
  'Address Balance': {
    'en-US': 'Address Balance',
    'zh-CN': '地址余额',
    'zh-TW': '地址餘額',
    'zh-HK': '地址餘額',
  },
  'Execution Records': {
    'en-US': 'Execution Records',
    'zh-CN': '执行记录',
    'zh-TW': '執行記錄',
    'zh-HK': '執行記錄',
  },
  'Collection Record': {
    'en-US': 'Records',
    'zh-CN': '归集记录',
    'zh-TW': '歸集記錄',
    'zh-HK': '歸集記錄',
  },
  'Pending Approval': {
    'en-US': 'Pending Approval',
    'zh-CN': '待审批',
    'zh-TW': '待審批',
    'zh-HK': '待審批',
  },
  'Pending Signature': {
    'en-US': 'Pending Signature',
    'zh-CN': '待签名',
    'zh-TW': '待簽名',
    'zh-HK': '待簽名',
  },
  Processed: {
    'en-US': 'Processed',
    'zh-CN': '已办',
    'zh-TW': '已辦',
    'zh-HK': '已辦',
  },
  'API Withdrawal': {
    'en-US': 'API Withdrawal',
    'zh-CN': 'API提币',
    'zh-TW': 'API提幣',
    'zh-HK': 'API提幣',
  },
  'Manual Transfer': {
    'en-US': 'Manual Transfer',
    'zh-CN': '人工转账',
    'zh-TW': '人工轉賬',
    'zh-HK': '人工轉賬',
  },
  All: {
    'en-US': 'All',
    'zh-CN': '全部',
    'zh-TW': '全部',
    'zh-HK': '全部',
  },
  'Initiated by Me': {
    'en-US': 'Initiated by Me',
    'zh-CN': '我发起的',
    'zh-TW': '我發起的',
    'zh-HK': '我發起的',
  },
  'API Integration': {
    'en-US': 'API Integration',
    'zh-CN': 'API接入',
    'zh-TW': 'API接入',
    'zh-HK': 'API接入',
  },
  'IP Whitelist': {
    'en-US': 'IP Whitelist',
    'zh-CN': 'IP白名单',
    'zh-TW': 'IP白名單',
    'zh-HK': 'IP白名單',
  },
  Callbacks: {
    'en-US': 'Callbacks',
    'zh-CN': '回调',
    'zh-TW': '回調',
    'zh-HK': '回調',
  },
  'Error Callback': {
    'en-US': 'Error Callback',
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
  'Webhook Config': {
    'en-US': 'Webhook Configuration',
    'zh-CN': 'Webhook 配置',
    'zh-TW': 'Webhook 設定',
    'zh-HK': 'Webhook 設定',
  },
  'API Callback': {
    'en-US': 'API Callback',
    'zh-CN': 'API 回调',
    'zh-TW': 'API 回調',
    'zh-HK': 'API 回調',
  },
  'Webhook Push': {
    'en-US': 'Webhook Push',
    'zh-CN': 'Webhook 推送',
    'zh-TW': 'Webhook 推送',
    'zh-HK': 'Webhook 推送',
  },
  Setting: {
    'en-US': 'Setting',
    'zh-CN': '设置',
    'zh-TW': '設置',
    'zh-HK': '設置',
  },
  /** 底栏齿轮（canonical `Setting`；兼容旧 key）。 */
  Settings: {
    'en-US': 'Setting',
    'zh-CN': '设置',
    'zh-TW': '設置',
    'zh-HK': '設置',
  },
  Assets: {
    'en-US': 'Assets',
    'zh-CN': '资产',
    'zh-TW': '資產',
    'zh-HK': '資產',
  },
  Subscription: {
    'en-US': 'Subscription',
    'zh-CN': '订阅',
    'zh-TW': '訂閱',
    'zh-HK': '訂閱',
  },
  Team: {
    'en-US': 'Team',
    'zh-CN': '管理',
    'zh-TW': '管理',
    'zh-HK': '管理',
  },
  Account: {
    'en-US': 'Account',
    'zh-CN': '账户',
    'zh-TW': '賬戶',
    'zh-HK': '賬戶',
  },
  Benefits: {
    'en-US': 'Benefits',
    'zh-CN': '权益',
    'zh-TW': '權益',
    'zh-HK': '權益',
  },
  'Subscription Order': {
    'en-US': 'Subscription Order',
    'zh-CN': '订阅订单',
    'zh-TW': '訂閱訂單',
    'zh-HK': '訂閱訂單',
  },
  Member: {
    'en-US': 'Member',
    'zh-CN': '成员',
    'zh-TW': '成員',
    'zh-HK': '成員',
  },
  'Merchant Information': {
    'en-US': 'Merchant Information',
    'zh-CN': '商户信息',
    'zh-TW': '商戶信息',
    'zh-HK': '商戶信息',
  },
  'Execution Record': {
    'en-US': 'Execution Record',
    'zh-CN': '执行记录',
    'zh-TW': '執行記錄',
    'zh-HK': '執行記錄',
  },
  Log: {
    'en-US': 'Log',
    'zh-CN': '日志',
    'zh-TW': '日誌',
    'zh-HK': '日誌',
  },
  'Account Security': {
    'en-US': 'Account Security',
    'zh-CN': '账户与安全',
    'zh-TW': '賬戶與安全',
    'zh-HK': '賬戶與安全',
  },
  Preference: {
    'en-US': 'Preference',
    'zh-CN': '偏好',
    'zh-TW': '偏好',
    'zh-HK': '偏好',
  },
  'MPC Network': {
    'en-US': 'MPC Network',
    'zh-CN': 'MPC网络',
    'zh-TW': 'MPC網絡',
    'zh-HK': 'MPC網絡',
  },
  'About UDun': {
    'en-US': 'About UDun',
    'zh-CN': '关于 UDun',
    'zh-TW': '關於 UDun',
    'zh-HK': '關於 UDun',
  },
};

export function createUdunModuleMenuShowcaseTranslate(
  locale: ShowcaseLocale,
): (text: string) => string {
  const translateCregis = createCregisModuleMenuShowcaseTranslate(locale);

  return (text: string) => {
    const entry = UDUN_MODULE_MENU_SHOWCASE_LABELS[text];
    if (entry) return entry[locale] ?? entry['en-US'] ?? text;
    return translateCregis(text);
  };
}

export function translateUdunModuleMenuPresetGroups(
  groups: ModuleMenuPresetGroup[],
  locale: ShowcaseLocale,
): ModuleMenuPresetGroup[] {
  const translate = createUdunModuleMenuShowcaseTranslate(locale);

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
