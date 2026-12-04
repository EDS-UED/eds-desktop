import type { InjectionKey, Ref } from 'vue';

export const WALLET_BALANCE_VISIBLE_KEY: InjectionKey<Ref<boolean>> = Symbol(
  'edsWalletBalanceVisible',
);

/** 浮层打开或余额从隐藏切回显示时递增，驱动 EgOdometer remount。 */
export const WALLET_BALANCE_ODOMETER_REPLAY_KEY: InjectionKey<Ref<number>> = Symbol(
  'edsWalletBalanceOdometerReplay',
);

/** 总资产隐藏占位（8 个 *）。 */
export const WALLET_BALANCE_MASK_TOTAL = '********';

/** 钱包卡片余额隐藏占位（4 个 *）。 */
export const WALLET_BALANCE_MASK_CARD = '****';