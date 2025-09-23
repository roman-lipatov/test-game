"use client";
import { Card, CardContent } from '@mui/material';
import { useDiceStore } from '@/store/dice/diceStore';

export default function GameStats() {
  const history = useDiceStore((s) => s.history);
  return (
    <Card className="bg-neutral-900 border border-neutral-800">
      <CardContent>
        <div className="text-sm text-neutral-400 mb-3">History</div>
        <div className="grid gap-2">
          {history.length === 0 && <div className="text-neutral-500">No bets yet</div>}
          {history.map((h) => (
            <div key={h.id} className="flex items-center justify-between text-sm">
              <div className={h.win ? 'text-emerald-400' : 'text-orange-400'}>
                {h.win ? 'Win' : 'Lose'} • {h.side} {h.target}
              </div>
              <div className="text-neutral-300">roll {h.roll.toFixed(2)}</div>
              <div className={h.win ? 'text-emerald-400' : 'text-neutral-400'}>
                {h.win ? `+${h.winAmount.toFixed(3)}` : '-'}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


