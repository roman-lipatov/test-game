import type { BetSide, CurrencyCode, DiceRollResult, DiceOutcome } from '@/types/dice/dice';

export interface DiceRollRequestDto {
  amount: number;
  target: number;
  side: BetSide;
  currency: CurrencyCode;
  clientSeed?: string;
}

export interface DiceRollResponseDto {
  result: DiceRollResult;
  outcome: DiceOutcome;
  balanceAfter: number;
}


