import type { BetSide, CurrencyCode, DiceHistoryItem } from '@/types/dice/dice';

export interface DiceState {
  balance: number;
  currency: CurrencyCode;
  amount: number;
  target: number;
  side: BetSide;
  payoutMultiplier: number;
  winChance: number;
  rolling: boolean;
  lastRoll?: number;
  history: DiceHistoryItem[];
}

export interface DiceActions {
  setAmount: (amount: number) => void;
  setTarget: (target: number) => void;
  setSide: (side: BetSide) => void;
  setCurrency: (currency: CurrencyCode) => void;
  quickAdjust: (type: 'half' | 'double' | 'max') => void;
  quickAmount: (value: number) => void;
  roll: () => Promise<void>;
  reset: () => void;
}

export type DiceStore = DiceState & DiceActions;


