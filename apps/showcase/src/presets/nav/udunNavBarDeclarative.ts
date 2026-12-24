/** UDun 场景：EgNavBar 声明式 props 默认值（与文档代码片段一致）。 */
export const udunNavBarDeclarativeProps = {
  moduleCount: 6,
  appEntryCount: 1,
  corporationTitle: '',
  corporationSubtitle: '',
  avatarInitials: 'U',
  moduleLabel1: 'Wallet',
  moduleLabel2: 'Approval',
  moduleLabel3: 'Developer',
  moduleLabel4: 'Bill',
  moduleLabel5: 'Risk Control',
  moduleLabel6: 'Manage',
  moduleIcon1: 'eds-wallet',
  moduleFocusIcon1: 'eds-wallet-fill',
  moduleIcon2: 'eds-stamp',
  moduleFocusIcon2: 'eds-stamp-fill',
  moduleIcon3: 'eds-developers-code',
  moduleFocusIcon3: 'eds-developers-code-fill',
  moduleIcon4: 'eds-bill',
  moduleFocusIcon4: 'eds-bill-fill',
  moduleIcon5: 'eds-database-safety',
  moduleFocusIcon5: 'eds-database-safety-fill',
  moduleIcon6: 'eds-categorization',
  moduleFocusIcon6: 'eds-categorization-fill',
  appEntryLabel1: 'Auto-Signing',
  appEntryIcon1: 'eds-text-signed',
  appEntryFocusIcon1: 'eds-text-signed-fill',
} as const;

export const udunNavBarUsageSnippet = `<EgNavBar
  module-count="6"
  app-entry-count="1"
  corporation-label="G"
  avatar-initials="U"
  module-label1="Wallet"
  module-label2="Approval"
  module-label3="Developer"
  module-label4="Bill"
  module-label5="Risk Control"
  module-label6="Manage"
  module-icon1="eds-wallet"
  module-focus-icon1="eds-wallet-fill"
  module-icon2="eds-stamp"
  module-focus-icon2="eds-stamp-fill"
  module-icon3="eds-developers-code"
  module-focus-icon3="eds-developers-code-fill"
  module-icon4="eds-bill"
  module-focus-icon4="eds-bill-fill"
  module-icon5="eds-database-safety"
  module-focus-icon5="eds-database-safety-fill"
  module-icon6="eds-categorization"
  module-focus-icon6="eds-categorization-fill"
  app-entry-label1="Auto-Signing"
  app-entry-icon1="eds-text-signed"
  app-entry-focus-icon1="eds-text-signed-fill"
/>`;