import { faker } from '@faker-js/faker';
import {
  calculatePayoutMultiplier,
  clampTarget,
  DEFAULT_PAYOUT_CONFIG,
  DiceOutcome,
  DiceRollResult,
  formatTwoDecimals,
  type BetSide,
} from '@/types/dice/dice';
import type { DiceRollRequestDto, DiceRollResponseDto } from './dice.types';

function simulateLatency(minMs = 250, maxMs = 600): Promise<void> {
  const delay = faker.number.int({ min: minMs, max: maxMs });
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function generateProvablyFair(
  clientSeed?: string,
  nonce?: number
): Pick<DiceRollResult, 'serverSeedHash' | 'clientSeed' | 'nonce'> {
  const serverSeed = faker.string.alphanumeric({ length: 32 });
  const serverSeedHash = faker.string.hexadecimal({ length: 64, casing: 'lower' });
  return {
    serverSeedHash,
    clientSeed: clientSeed ?? faker.string.alphanumeric({ length: 12 }),
    nonce: nonce ?? faker.number.int({ min: 1, max: 10_000 }),
  };
}

function rollNumber(): number {
  return formatTwoDecimals(faker.number.float({ min: 0, max: 100, fractionDigits: 2 }));
}

function evaluateOutcome(roll: number, side: BetSide, target: number, amount: number): DiceOutcome {
  const t = clampTarget(target);
  const payoutMultiplier = calculatePayoutMultiplier(side, t, DEFAULT_PAYOUT_CONFIG);
  const win = side === 'under' ? roll < t : roll > t;
  const winAmount = win ? formatTwoDecimals(amount * payoutMultiplier) : 0;
  return { win, payoutMultiplier, winAmount };
}

export async function postDiceRoll(
  req: DiceRollRequestDto,
  balanceBefore: number
): Promise<DiceRollResponseDto> {
  await simulateLatency();
  const roll = rollNumber();
  const pf = generateProvablyFair(req.clientSeed);
  const result: DiceRollResult = {
    roll,
    rolledAt: new Date().toISOString(),
    ...pf,
  };
  const outcome = evaluateOutcome(roll, req.side, req.target, req.amount);
  const balanceAfter = formatTwoDecimals(balanceBefore - req.amount + outcome.winAmount);
  return { result, outcome, balanceAfter };
}


