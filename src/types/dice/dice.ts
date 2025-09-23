export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'UAH';

export type BetSide = 'under' | 'over';

export interface DiceBet {
  amount: number;
  target: number; // 0..100 (exclusive edge handling handled in logic)
  side: BetSide;
  currency: CurrencyCode;
}

export interface DiceRollResult {
  roll: number; // 0.00 .. 100.00
  rolledAt: string; // ISO string
  serverSeedHash: string;
  clientSeed: string;
  nonce: number;
}

export interface DiceOutcome {
  win: boolean;
  payoutMultiplier: number; // e.g. 1.98x
  winAmount: number; // amount * payoutMultiplier when win, else 0
}

export interface DiceHistoryItem extends DiceBet, DiceRollResult, DiceOutcome {
  id: string;
}

export interface PayoutConfig {
  houseEdgePercent: number; // e.g. 2 for 98% RTP
}

export const DEFAULT_PAYOUT_CONFIG: PayoutConfig = {
  houseEdgePercent: 2,
};

export function clampTarget(value: number): number {
  if (Number.isNaN(value)) return 1;
  if (value < 1) return 1;
  if (value > 99) return 99;
  return Math.floor(value);
}

export function calculateWinChance(side: BetSide, target: number): number {
  const t = clampTarget(target);
  return side === 'under' ? t : 100 - t;
}

export function calculatePayoutMultiplier(
  side: BetSide,
  target: number,
  config: PayoutConfig = DEFAULT_PAYOUT_CONFIG
): number {
  const winChance = calculateWinChance(side, target);
  const rtp = 100 - config.houseEdgePercent;
  if (winChance <= 0) return 0;
  const multiplier = rtp / winChance;
  return roundTo(multiplier, 4);
}

export function roundTo(value: number, decimals: number): number {
  const p = Math.pow(10, decimals);
  return Math.round(value * p) / p;
}

export function formatTwoDecimals(value: number): number {
  return roundTo(value, 2);
}


