import type { CregisNavBarModulePreset } from './cregisNavBarPreset';

/** UDun 主模块（与 udunModuleMenuBusinessTitles 前五项一致）。 */
export const udunNavBarModules: readonly CregisNavBarModulePreset[] = [
  { label: 'Wallet', icon: 'eds-wallet', focusIcon: 'eds-wallet-fill' },
  { label: 'Approval', icon: 'eds-stamp', focusIcon: 'eds-stamp-fill' },
  { label: 'Developer', icon: 'eds-developers-code', focusIcon: 'eds-developers-code-fill' },
  { label: 'Bill', icon: 'eds-bill', focusIcon: 'eds-bill-fill' },
  { label: 'Risk Control', icon: 'eds-database-safety', focusIcon: 'eds-database-safety-fill' },
  { label: 'Manage', icon: 'eds-categorization', focusIcon: 'eds-categorization-fill' },
];

/** Module Divider 下独立区（Auto-Signing）。 */
export const udunNavBarAppEntries: readonly CregisNavBarModulePreset[] = [
  {
    label: 'Auto-Signing',
    icon: 'eds-text-signed',
    focusIcon: 'eds-text-signed-fill',
  },
];

type NavBarDeclarativeAttrs = Record<string, string | number>;

export function buildUDunNavBarDeclarativeAttrs(
  translate?: (text: string) => string,
): NavBarDeclarativeAttrs {
  const t = (text: string) => (translate ? translate(text) : text);
  const attrs: NavBarDeclarativeAttrs = {
    moduleCount: udunNavBarModules.length,
    appEntryCount: udunNavBarAppEntries.length,
  };

  udunNavBarModules.forEach((module, index) => {
    const slot = index + 1;
    attrs[`moduleLabel${slot}`] = t(module.label);
    attrs[`moduleIcon${slot}`] = module.icon;
    attrs[`moduleFocusIcon${slot}`] = module.focusIcon;
  });

  udunNavBarAppEntries.forEach((entry, index) => {
    const slot = index + 1;
    attrs[`appEntryLabel${slot}`] = t(entry.label);
    attrs[`appEntryIcon${slot}`] = entry.icon;
    attrs[`appEntryFocusIcon${slot}`] = entry.focusIcon;
  });

  return attrs;
}