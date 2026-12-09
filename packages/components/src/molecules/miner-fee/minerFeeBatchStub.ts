export type MinerFeeBatchStubKind = 'btc' | 'ada' | 'fil' | 'tron';

export type MinerFeeBatchProfileKind = 'evm' | 'ton-xrp' | 'tron' | 'operations';

export function resolveMinerFeeBatchStubKind(
  symbol: string,
  profileKind: MinerFeeBatchProfileKind,
  transactionCount: number,
): MinerFeeBatchStubKind | null {
  if (profileKind === 'operations') {
    return null;
  }
  if (profileKind === 'tron') {
    return 'tron';
  }
  if (!Number.isFinite(transactionCount) || transactionCount <= 1) {
    return null;
  }
  const ticker = symbol.trim().toUpperCase();
  if (ticker === 'BTC') return 'btc';
  if (ticker === 'ADA') return 'ada';
  if (ticker === 'FIL') return 'fil';
  return null;
}

export function minerFeeBatchStubMessageKey(kind: MinerFeeBatchStubKind): string {
  const keys: Record<MinerFeeBatchStubKind, string> = {
    btc: 'Miner fee batch stub btc',
    ada: 'Miner fee batch stub ada',
    fil: 'Miner fee batch stub fil',
    tron: 'Miner fee batch stub tron',
  };
  return keys[kind];
}

export function minerFeeBatchStubStreamerMessageKey(): string {
  return 'Miner fee batch stub tron streamer';
}

export function minerFeeTronStubRulesLinkKey(): string {
  return 'Miner fee tron deduction rules link';
}

/** 批量 stub 文案分段（TRON 为单段说明 + 独立链接 key，不再拆步）。 */
export function splitMinerFeeBatchStubParagraphs(
  kind: MinerFeeBatchStubKind | null,
  message: string,
): string[] {
  const text = message.trim();
  if (!text) return [];
  return [text];
}

export type MinerFeeBatchStubBlock =
  | { kind: 'lead'; text: string }
  | { kind: 'step'; title: string; body: string }
  | { kind: 'text'; text: string };

/** 各网络 stub 为单段 text（TRON 链接由 MinerFeeTronStubCopy 单独渲染）。 */
export function parseMinerFeeBatchStubBlocks(
  kind: MinerFeeBatchStubKind | null,
  message: string,
): MinerFeeBatchStubBlock[] {
  const paragraphs = splitMinerFeeBatchStubParagraphs(kind, message);
  return paragraphs.map((text) => ({ kind: 'text', text }));
}
