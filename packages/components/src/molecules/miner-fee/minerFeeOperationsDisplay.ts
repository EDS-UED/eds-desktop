import { formatGroupedAmountText } from '../../utils/formatGroupedAmountText';

export type OperationsLedgerSymbol = 'XLM' | 'XRP';

export type MinerFeeOperationsQuote = {
  operationCount: number;
  baseFee: string;
  cryptoAmount: string;
  usdApprox: string;
};

const USD_RATE_PER_UNIT: Record<OperationsLedgerSymbol, number> = {
  XLM: 0.12,
  XRP: 0.5,
};

const DEFAULT_BASE_FEE: Record<OperationsLedgerSymbol, string> = {
  XLM: '0.00001',
  XRP: '0.000012',
};

export function resolveOperationsLedgerSymbol(symbol: string): OperationsLedgerSymbol {
  return symbol.trim().toUpperCase() === 'XRP' ? 'XRP' : 'XLM';
}

function formatUsdApprox(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return '$0.00';
  }
  if (amount < 0.01) {
    return `$${amount.toFixed(4)}`;
  }
  return `$${amount.toFixed(2)}`;
}

function multiplyDecimalStrings(baseFee: string, count: number): string {
  const unit = Number.parseFloat(baseFee.replace(/,/g, ''));
  if (!Number.isFinite(unit) || count <= 0) {
    return baseFee;
  }
  const total = unit * count;
  const sourceFraction = baseFee.includes('.') ? baseFee.split('.')[1]?.length ?? 0 : 0;
  const totalFraction = String(total).includes('.') ? String(total).split('.')[1]?.length ?? 0 : 0;
  const digits = Math.max(sourceFraction, totalFraction, 5);
  return total.toFixed(digits).replace(/\.?0+$/, '') || '0';
}

export function resolveMinerFeeOperationsQuote(
  symbol: string,
  operationCount: number,
  baseFee?: string,
): MinerFeeOperationsQuote {
  const ledger = resolveOperationsLedgerSymbol(symbol);
  const ops = Math.max(1, Math.floor(operationCount));
  const fee = (baseFee ?? DEFAULT_BASE_FEE[ledger]).trim() || DEFAULT_BASE_FEE[ledger];
  const cryptoAmount = multiplyDecimalStrings(fee, ops);
  const cryptoValue = Number.parseFloat(cryptoAmount.replace(/,/g, ''));
  const usdValue = Number.isFinite(cryptoValue) ? cryptoValue * USD_RATE_PER_UNIT[ledger] : 0;

  return {
    operationCount: ops,
    baseFee: fee,
    cryptoAmount,
    usdApprox: formatUsdApprox(usdValue),
  };
}

export function buildMinerFeeOperationsDisplay(
  symbol: string,
  quote: MinerFeeOperationsQuote,
): string {
  const ticker = symbol.trim().toUpperCase() || '—';
  return formatGroupedAmountText(
    `${quote.cryptoAmount} ${ticker} ≈ ${quote.usdApprox}`,
  );
}
