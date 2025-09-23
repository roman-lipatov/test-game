"use client";
import { Button, Card, CardContent, TextField } from '@mui/material';
import { useDiceStore } from '@/store/dice/diceStore';

export default function BetControls() {
  const { amount, balance, currency, setAmount, quickAdjust, quickAmount } = useDiceStore((s) => ({
    amount: s.amount,
    balance: s.balance,
    currency: s.currency,
    setAmount: s.setAmount,
    quickAdjust: s.quickAdjust,
    quickAmount: s.quickAmount,
  }));

  const quicksBelowOne = [0.001, 0.01, 0.1, 0.5];
  const quicksAboveOne = [1, 5, 10, 50];
  const quicks = balance < 1 ? quicksBelowOne : quicksAboveOne;

  return (
    <Card className="bg-neutral-900 border border-neutral-800">
      <CardContent className="grid gap-3">
        <div className="flex items-center justify-between">
          <div className="text-sm text-neutral-400">Balance</div>
          <div className="text-sm text-neutral-200">{balance.toFixed(3)} {currency}</div>
        </div>

        <TextField
          label={`Amount (${currency})`}
          type="number"
          value={amount}
          onChange={(e) => setAmount(parseFloat(e.target.value))}
          inputProps={{ step: '0.001', min: 0 }}
          size="small"
        />

        <div className="flex gap-2">
          <Button size="small" variant="outlined" onClick={() => quickAdjust('half')}>1/2</Button>
          <Button size="small" variant="outlined" onClick={() => quickAdjust('double')}>2x</Button>
          <Button size="small" variant="outlined" onClick={() => quickAdjust('max')}>Max</Button>
        </div>

        <div className="flex gap-2 flex-wrap">
          {quicks.map((q) => (
            <Button key={q} size="small" variant="contained" onClick={() => quickAmount(q)}>
              {q}
            </Button>
          ))}
        </div>

        <div className="text-sm text-neutral-400">Win Amount auto-calculated on roll</div>
      </CardContent>
    </Card>
  );
}


