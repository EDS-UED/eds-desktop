import { FILTER_CURRENCY_NETWORK_OPTIONS } from './filterCurrencyPresets';
import type { EgFilterFieldCurrencyOption } from './types';

/** 网络 key → 主网原生币种 ticker（EgNetworkTooltip 注释列）。 */
export const FILTER_NETWORK_NATIVE_SYMBOL: Readonly<Record<string, string>> = {
  'btc-omni': 'BTC',
  'eth-erc20': 'ETH',
  'tron-trc20': 'TRX',
  sol: 'SOL',
  'avax-c': 'AVAX',
  stellar: 'XLM',
  'xrp-ledger': 'XRP',
  linea: 'ETH',
  sei: 'SEI',
  ton: 'TON',
  base: 'ETH',
  bsc: 'BNB',
  unichain: 'ETH',
  arb: 'ETH',
};

/** EgNetworkTooltip 默认演示：网络列表（与币种选择同壳，值为 network key）。 */
export const FILTER_NETWORK_TOOLTIP_OPTIONS: readonly EgFilterFieldCurrencyOption[] =
  FILTER_CURRENCY_NETWORK_OPTIONS.map((network) => ({
    id: network.key,
    label: network.label,
    cryptoName: network.cryptoName,
    chainNativeSymbol: FILTER_NETWORK_NATIVE_SYMBOL[network.key] ?? '',
  }));

export function resolveNetworkTooltipOptionRemark(
  option: Pick<EgFilterFieldCurrencyOption, 'chainNativeSymbol'>,
): string | undefined {
  const symbol = option.chainNativeSymbol?.trim();
  return symbol || undefined;
}