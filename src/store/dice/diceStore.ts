import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { nanoid } from 'nanoid/non-secure';
import {
  calculatePayoutMultiplier,
  calculateWinChance,
  clampTarget,
  DEFAULT_PAYOUT_CONFIG,
  type DiceHistoryItem,
  type BetSide,
} from '@/types/dice/dice';
import type { DiceStore } from './DiceStore.types';
import { postDiceRoll } from '@/api/mocks/dice/dice';

function recalc(state: DiceStore): void {
  state.target = clampTarget(state.target);
  state.winChance = calculateWinChance(state.side, state.target);
  state.payoutMultiplier = calculatePayoutMultiplier(state.side, state.target, DEFAULT_PAYOUT_CONFIG);
}

const initialState: Omit<DiceStore, keyof ReturnType<typeof create>> = {
  balance: 100,
  currency: 'USD',
  amount: 1,
  target: 50,
  side: 'under',
  payoutMultiplier: 1.98,
  winChance: 50,
  rolling: false,
  lastRoll: undefined,
  history: [],
  setAmount: () => {},
  setTarget: () => {},
  setSide: () => {},
  setCurrency: () => {},
  quickAdjust: () => {},
  quickAmount: () => {},
  roll: async () => {},
  reset: () => {},
};

export const useDiceStore = create<DiceStore>()(
  immer((set, get) => ({
    ...initialState,
    setAmount: (amount) =>
      set((state) => {
        state.amount = Math.max(0, Number.isNaN(amount) ? 0 : amount);
      }),
    setTarget: (target) =>
      set((state) => {
        state.target = target;
        recalc(state as DiceStore);
      }),
    setSide: (side) =>
      set((state) => {
        state.side = side as BetSide;
        recalc(state as DiceStore);
      }),
    setCurrency: (currency) =>
      set((state) => {
        state.currency = currency;
      }),
    quickAdjust: (type) =>
      set((state) => {
        if (type === 'half') state.amount = Math.max(0.00000001, state.amount / 2);
        if (type === 'double') state.amount = state.amount * 2;
        if (type === 'max') state.amount = state.balance;
      }),
    quickAmount: (value) =>
      set((state) => {
        state.amount = value;
      }),
    roll: async () => {
      const { amount, target, side, currency, balance } = get();
      if (amount <= 0 || amount > balance) return;
      set((s) => void (s.rolling = true));
      try {
        await new Promise(resolve => setTimeout(resolve, 4000));
        
        const res = await postDiceRoll({ amount, target, side, currency }, balance);
        set((state) => {
          state.balance = res.balanceAfter;
          state.lastRoll = res.result.roll;
          const item: DiceHistoryItem = {
            id: nanoid(),
            amount,
            target,
            side,
            currency,
            ...res.result,
            ...res.outcome,
          };
          state.history.unshift(item);
          if (state.history.length > 20) state.history.pop();
        });
      } finally {
        set((s) => void (s.rolling = false));
      }
    },
    reset: () =>
      set((state) => {
        state.balance = 100;
        state.amount = 1;
        state.target = 50;
        state.side = 'under';
        state.history = [];
        recalc(state as DiceStore);
      }),
  }))
);

// Initialize derived values
useDiceStore.setState((s) => {
  const draft = { ...(s as DiceStore) };
  recalc(draft);
  return draft;
});


