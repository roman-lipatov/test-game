"use client";
import { TextField } from '@mui/material';
import { useDiceStore } from '@/store/dice/diceStore';

export default function BetInput() {
  const { amount, currency, setAmount } = useDiceStore((s) => ({
    amount: s.amount,
    currency: s.currency,
    setAmount: s.setAmount,
  }));
  return (
    <TextField
      label={`Amount (${currency})`}
      type="number"
      value={amount}
      onChange={(e) => setAmount(parseFloat(e.target.value))}
      inputProps={{ step: '0.001', min: 0 }}
      size="small"
      fullWidth
    />
  );
}


