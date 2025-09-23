"use client";
import { useEffect, useMemo } from 'react';
import { useDiceStore } from '@/store/dice/diceStore';
import BetControls from '../BetControls';
import GameStats from '../GameStats';
import { Slider, ToggleButton, ToggleButtonGroup, Button, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import { playLose, playWin } from '@/utils/audio';

export default function Game() {
  const { amount, target, side, payoutMultiplier, winChance, rolling, lastRoll, setTarget, setSide, roll } = useDiceStore(
    (s) => ({
      amount: s.amount,
      target: s.target,
      side: s.side,
      payoutMultiplier: s.payoutMultiplier,
      winChance: s.winChance,
      rolling: s.rolling,
      lastRoll: s.lastRoll,
      setTarget: s.setTarget,
      setSide: s.setSide,
      roll: s.roll,
    })
  );

  const marks = useMemo(
    () => [
      { value: 0, label: '0' },
      { value: 25, label: '25' },
      { value: 50, label: '50' },
      { value: 75, label: '75' },
      { value: 100, label: '100' },
    ],
    []
  );

  useEffect(() => {
    // Play feedback sound on new roll
    const unlisten = useDiceStore.subscribe((s) => s.history[0], (curr, prev) => {
      if (!curr || curr === prev) return;
      if (curr.win) playWin(); else playLose();
    });
    return () => unlisten();
  }, []);

  return (
    <div className="grid md:grid-cols-[1fr_360px] gap-6">
      <Card className="bg-neutral-900 border border-neutral-800">
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="text-neutral-400">Win Chance: <span className="text-neutral-100">{winChance.toFixed(2)}%</span></div>
            <div className="text-neutral-400">Payout: <span className="text-emerald-400">{payoutMultiplier.toFixed(2)}x</span></div>
          </div>
          <div className="relative h-24 mb-6">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                key={lastRoll}
                initial={{ scale: 0.9, opacity: 0.3 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="text-5xl font-bold tracking-tight"
              >
                {lastRoll?.toFixed(2) ?? '—'}
              </motion.div>
            </div>
          </div>

          <div className="mb-2 flex justify-center">
            <ToggleButtonGroup
              color="primary"
              size="small"
              exclusive
              value={side}
              onChange={(_, v) => v && setSide(v)}
            >
              <ToggleButton value="under">Roll Under</ToggleButton>
              <ToggleButton value="over">Roll Over</ToggleButton>
            </ToggleButtonGroup>
          </div>

          <div className="px-2">
            <Slider
              value={target}
              onChange={(_, v) => typeof v === 'number' && setTarget(v)}
              step={1}
              min={1}
              max={99}
              marks={marks}
              sx={{
                '& .MuiSlider-rail': {
                  background: (side === 'under'
                    ? `linear-gradient(90deg, rgba(16,185,129,0.5) 0%, rgba(16,185,129,0.5) ${target}%, rgba(234,88,12,0.5) ${target}%, rgba(234,88,12,0.5) 100%)`
                    : `linear-gradient(90deg, rgba(234,88,12,0.5) 0%, rgba(234,88,12,0.5) ${target}%, rgba(16,185,129,0.5) ${target}%, rgba(16,185,129,0.5) 100%)`),
                  opacity: 1,
                },
                '& .MuiSlider-track': { background: 'transparent', border: 'none' },
              }}
            />
          </div>

          <div className="text-center">
            <Button variant="contained" color="success" disabled={rolling} onClick={roll}>
              {rolling ? 'Rolling…' : 'Bet'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        <BetControls />
        <GameStats />
      </div>
    </div>
  );
}


