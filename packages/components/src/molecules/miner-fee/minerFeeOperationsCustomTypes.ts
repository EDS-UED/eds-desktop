import type { MinerFeeCustomSaved } from './minerFeeCustomTypes';
import {
  DEFAULT_OPERATIONS_CUSTOM_RATE_PER_OP,
  operationsCustomRatePerOpToCryptoUnit,
  resolveMinerFeeOperationsQuote,
  resolveOperationsLedgerSymbol,
} from './minerFeeOperationsDisplay';

/** 每操作费率（Stellar：stroops；XRP Ledger：drops）。 */
export type MinerFeeOperationsCustomDraft = {
  baseFee: string;
};

export const DEFAULT_MINER_FEE_OPERATIONS_CUSTOM_DRAFT: MinerFeeOperationsCustomDraft = {
  baseFee: DEFAULT_OPERATIONS_CUSTOM_RATE_PER_OP.XLM,
};

export function defaultMinerFeeOperationsCustomDraft(symbol: string): MinerFeeOperationsCustomDraft {
  const ledger = resolveOperationsLedgerSymbol(symbol);
  return {
    baseFee: DEFAULT_OPERATIONS_CUSTOM_RATE_PER_OP[ledger],
  };
}

export function buildMinerFeeOperationsCustomPreview(
  draft: MinerFeeOperationsCustomDraft,
  symbol: string,
  operationCount: number,
): MinerFeeCustomSaved {
  const ops = Math.max(1, Math.floor(operationCount));
  const ratePerOp =
    draft.baseFee.trim() || defaultMinerFeeOperationsCustomDraft(symbol).baseFee;
  const cryptoPerOp = operationsCustomRatePerOpToCryptoUnit(symbol, ratePerOp);
  const quote = resolveMinerFeeOperationsQuote(symbol, ops, cryptoPerOp);
  const ticker = symbol.trim().toUpperCase() || '—';

  return {
    cryptoRange: `${quote.cryptoAmount} ${ticker}`,
    usdRange: `≈ ${quote.usdApprox}`,
  };
}