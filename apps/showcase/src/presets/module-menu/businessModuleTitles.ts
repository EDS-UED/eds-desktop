import type { ShowcaseLocale } from '@/data/i18n/types';
import { resolveShowcaseDisplayText } from '@/data/i18n/showcaseDisplayText';
import { getShowcaseI18nRegistry } from '@/data/i18n/showcaseI18nRegistry';
import { showcaseText } from '@/data/showcasePropLabels';
import { createCregisModuleMenuShowcaseTranslate } from './cregisModuleMenuShowcaseTranslate';
import { createUdunModuleMenuShowcaseTranslate } from './udunModuleMenuShowcaseTranslate';

const defaultMenuSuffixZh = showcaseText('(default menu)', '（默认菜单）');

/** Cregis 业务场景 Module Menu 模块名 — 与 Cregis Nav Bar 一致。 */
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

/** UDun 业务场景 Module Menu 模块名 — 与 UDun Nav Bar 一致；与 Cregis 列表独立。 */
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

export type ModuleMenuBusinessScenario = 'cregis' | 'udun';

export const DEFAULT_CREGIS_MODULE_MENU_BUSINESS_TITLE: CregisModuleMenuBusinessTitle = 'Wallet';
export const DEFAULT_UDUN_MODULE_MENU_BUSINESS_TITLE: UdunModuleMenuBusinessTitle = 'Wallet';

/** Cregis：已在 `cregisModuleMenuByTitle` 单独维护菜单组数据的模块。 */
export const cregisModuleMenuBusinessTitlesWithMenuPreset: readonly CregisModuleMenuBusinessTitle[] =
  [
    'Wallet',
    'Tasks',
    'Payment Engine',
    'Risk Control',
    'Manage',
    'Notifications',
    'Account Settings',
  ];

/** UDun：已在 `udunModuleMenuByTitle` 单独维护菜单组数据的模块。 */
export const udunModuleMenuBusinessTitlesWithMenuPreset: readonly UdunModuleMenuBusinessTitle[] = [
  'Wallet',
  'Approval',
  'Developer',
  'Manage',
  'Auto-Signing',
  'Risk Control',
  'Account Settings',
];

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

export function moduleMenuBusinessTitleHasMenuPreset(
  scenario: ModuleMenuBusinessScenario,
  title: string,
): boolean {
  if (moduleMenuBusinessTitleUsesFlotationTitle(scenario, title)) return true;
  if (scenario === 'udun') {
    return (udunModuleMenuBusinessTitlesWithMenuPreset as readonly string[]).includes(title);
  }
  return (cregisModuleMenuBusinessTitlesWithMenuPreset as readonly string[]).includes(title);
}

export function moduleMenuBusinessTitleUsesFlotationTitle(
  scenario: ModuleMenuBusinessScenario,
  title: string,
): boolean {
  if (scenario === 'udun') {
    return (udunModuleMenuBusinessTitlesWithFlotationTitle as readonly string[]).includes(title);
  }
  return (cregisModuleMenuBusinessTitlesWithFlotationTitle as readonly string[]).includes(title);
}

export function buildModuleMenuBusinessTitleOptions(
  scenario: ModuleMenuBusinessScenario,
  locale: ShowcaseLocale = getShowcaseI18nRegistry().locale,
) {
  const suffix = resolveShowcaseDisplayText(defaultMenuSuffixZh, locale);
  const translate =
    scenario === 'udun'
      ? createUdunModuleMenuShowcaseTranslate(locale)
      : createCregisModuleMenuShowcaseTranslate(locale);

  return moduleMenuBusinessTitlesForScenario(scenario).map((title) => ({
    value: title,
    label: moduleMenuBusinessTitleHasMenuPreset(scenario, title)
      ? translate(title)
      : `${translate(title)}${suffix}`,
  }));
}

export function resolveModuleMenuBusinessTitleForScenario(
  scenario: ModuleMenuBusinessScenario,
  raw: unknown,
): string {
  const value = String(raw ?? defaultModuleMenuBusinessTitleForScenario(scenario)).trim();
  if (moduleMenuBusinessTitlesForScenario(scenario).includes(value)) {
    return value;
  }
  return defaultModuleMenuBusinessTitleForScenario(scenario);
}
