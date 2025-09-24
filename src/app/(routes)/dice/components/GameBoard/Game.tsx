"use client";
import { useEffect, useMemo } from 'react';
import { useDiceStore } from '@/store/dice/diceStore';
import BetControls from '../BetControls';
import GameStats from '../GameStats';
import { 
  Slider, 
  ToggleButton, 
  ToggleButtonGroup, 
  Button, 
  Card, 
  CardContent, 
  Box, 
  Typography, 
} from '@mui/material';
import {  } from '@mui/material';
import { motion } from 'framer-motion';
import { playLose, playWin } from '@/utils/audio';

export default function Game() {
  const amount = useDiceStore(s => s.amount);
  const target = useDiceStore(s => s.target);
  const side = useDiceStore(s => s.side);
  const payoutMultiplier = useDiceStore(s => s.payoutMultiplier);
  const winChance = useDiceStore(s => s.winChance);
  const rolling = useDiceStore(s => s.rolling);
  const lastRoll = useDiceStore(s => s.lastRoll);
  const setTarget = useDiceStore(s => s.setTarget);
  const setSide = useDiceStore(s => s.setSide);
  const roll = useDiceStore(s => s.roll);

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
    const unlisten = useDiceStore.subscribe((state) => {
      const curr = state.history[0];
      if (!curr) return;
      if (curr.win) playWin(); else playLose();
    });
    return () => unlisten();
  }, []);

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { lg: '560px 1fr' }, gap: 3 }}>
      {/* Left Panel - Betting Controls */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <BetControls />
          <GameStats />
      </Box>

      {/* Right Panel - Game Area */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

        {/* Dice Display */}
        <Card 
          sx={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.9)',
            border: '1px solid #475569',
            borderRadius: '12px',
            padding: 4,
            textAlign: 'center',
            backdropFilter: 'blur(10px)'
          }}
        >
          <CardContent>
            <motion.div
              key={lastRoll}
              initial={{ 
                scale: 0.5, 
                opacity: 0,
                rotateY: -180,
                y: -50
              }}
              animate={{ 
                scale: rolling ? [1, 1.2, 1] : 1, 
                opacity: 1,
                rotateY: rolling ? [0, 360, 720] : 0,
                y: rolling ? [0, -20, 0] : 0,
                backgroundColor: rolling ? ['#10b981', '#f97316', '#10b981'] : '#ffffff'
              }}
              transition={{ 
                duration: rolling ? 6 : 0.8,
                type: rolling ? 'tween' : 'spring',
                stiffness: rolling ? undefined : 300,
                damping: rolling ? undefined : 25,
                times: rolling ? [0, 0.2, 0.4, 0.6, 0.8, 1] : undefined,
                ease: rolling ? 'easeInOut' : undefined
              }}
              style={{
                width: 128,
                height: 128,
                margin: '0 auto 16px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: rolling 
                  ? '0 0 40px rgba(16, 185, 129, 0.6), 0 8px 32px rgba(0, 0, 0, 0.3)' 
                  : '0 8px 32px rgba(0, 0, 0, 0.3)',
                border: rolling 
                  ? '2px solid #10b981' 
                  : '1px solid #e2e8f0',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {rolling && (
                <>
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ 
                        scale: 0,
                        opacity: 0,
                        x: 0,
                        y: 0
                      }}
                      animate={{ 
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                        x: Math.cos(i * 60 * Math.PI / 180) * 100,
                        y: Math.sin(i * 60 * Math.PI / 180) * 100
                      }}
                      transition={{ 
                        duration: 6,
                        delay: i * 0.3,
                        times: [0, 0.2, 0.4, 0.6, 0.8, 1]
                      }}
                      style={{
                        position: 'absolute',
                        width: 8,
                        height: 8,
                        backgroundColor: '#10b981',
                        borderRadius: '50%',
                        zIndex: 1
                      }}
                    />
                  ))}
                </>
              )}
              
              <Typography 
                variant="h3" 
                sx={{ 
                  color: rolling ? '#ffffff' : '#f97316', 
                  fontWeight: 'bold',
                  fontSize: '2rem',
                  textShadow: rolling ? '0 0 10px rgba(255, 255, 255, 0.8)' : 'none',
                  zIndex: 2,
                  position: 'relative'
                }}
              >
                {rolling ? '...' : (lastRoll?.toFixed(2) ?? '—')}
              </Typography>
            </motion.div>
            <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '14px' }}>
              Roll between 0.00 and 100.00
            </Typography>
          </CardContent>
        </Card>

        {/* Game Controls */}
        <Card 
          sx={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.9)',
            border: '1px solid #475569',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <CardContent sx={{ padding: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Mode Selection */}
              <motion.div
                animate={rolling ? {
                  scale: [1, 1.02, 1],
                  opacity: [1, 0.7, 1]
                } : {}}
                transition={rolling ? {
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  type: 'tween'
                } : {}}
              >
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <ToggleButtonGroup
                    value={side}
                    exclusive
                    onChange={(_, v) => v && setSide(v)}
                    disabled={rolling}
                    sx={{
                      '& .MuiToggleButton-root': {
                        color: rolling ? '#6b7280' : 'white',
                        borderColor: rolling ? '#374151' : '#475569',
                        backgroundColor: rolling ? '#1f2937' : '#1e293b',
                        padding: '8px 16px',
                        opacity: rolling ? 0.6 : 1,
                        transition: 'all 0.3s ease',
                        '&.Mui-selected': {
                          backgroundColor: rolling ? '#374151' : '#10b981',
                          color: rolling ? '#9ca3af' : 'white',
                          '&:hover': { 
                            backgroundColor: rolling ? '#374151' : '#059669' 
                          }
                        },
                        '&:hover': {
                          backgroundColor: rolling ? '#1f2937' : '#334155'
                        }
                      }
                    }}
                  >
                    <ToggleButton value="under">Roll Under</ToggleButton>
                    <ToggleButton value="over">Roll Over</ToggleButton>
                  </ToggleButtonGroup>
                </Box>
              </motion.div>

              {/* Target Slider */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '14px' }}>
                    Target: <Box component="span" sx={{ color: 'white', fontWeight: 600 }}>{target}</Box>
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '14px' }}>
                    Win Chance: <Box component="span" sx={{ color: '#10b981', fontWeight: 600 }}>{winChance.toFixed(2)}%</Box>
                  </Typography>
                </Box>
                
                <motion.div
                  animate={rolling ? {
                    scale: [1, 1.02, 1],
                    opacity: [1, 0.8, 1]
                  } : {}}
                  transition={rolling ? {
                    duration: 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    type: 'tween'
                  } : {}}
                >
                  <Box sx={{ padding: '0 12px' }}>
                    <Slider
                      value={target}
                      onChange={(_, v) => typeof v === 'number' && setTarget(v)}
                      step={0.25}
                      min={1}
                      max={99}
                      marks={marks}
                      disabled={rolling}
                      sx={{
                        '& .MuiSlider-rail': {
                          background: (side === 'under'
                            ? `linear-gradient(90deg, #10b981 0%, #10b981 ${target}%, #f97316 ${target}%, #f97316 100%)`
                            : `linear-gradient(90deg, #f97316 0%, #f97316 ${target}%, #10b981 ${target}%, #10b981 100%)`),
                          height: 12,
                          borderRadius: 6,
                          opacity: rolling ? 0.6 : 1,
                          transition: 'opacity 0.3s ease'
                        },
                        '& .MuiSlider-track': { 
                          display: 'none'
                        },
                        '& .MuiSlider-thumb': {
                          width: 24,
                          height: 24,
                          backgroundColor: rolling ? '#f97316' : 'white',
                          border: rolling ? '3px solid #ea580c' : '3px solid #1e293b',
                          boxShadow: rolling 
                            ? '0 0 20px rgba(249, 115, 22, 0.5), 0 2px 8px rgba(0, 0, 0, 0.3)'
                            : '0 2px 8px rgba(0, 0, 0, 0.3)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: rolling 
                              ? '0 0 20px rgba(249, 115, 22, 0.5), 0 0 0 8px rgba(249, 115, 22, 0.1)'
                              : '0 0 0 8px rgba(16, 185, 129, 0.1)'
                          }
                        },
                        '& .MuiSlider-mark': {
                          backgroundColor: rolling ? '#f97316' : '#64748b',
                          width: 2,
                          height: 8,
                          transition: 'all 0.3s ease',
                          '&.MuiSlider-markActive': {
                            backgroundColor: rolling ? '#ea580c' : 'white'
                          }
                        },
                        '& .MuiSlider-markLabel': {
                          color: rolling ? '#f97316' : '#94a3b8',
                          fontSize: '12px',
                          marginTop: '8px',
                          transition: 'color 0.3s ease'
                        }
                      }}
                    />
                  </Box>
                </motion.div>
              </Box>

              {/* Bet Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={rolling ? { 
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    '0 0 0 0 rgba(16, 185, 129, 0.4)',
                    '0 0 0 10px rgba(16, 185, 129, 0)',
                    '0 0 0 0 rgba(16, 185, 129, 0)'
                  ]
                } : {}}
                transition={rolling ? {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  type: 'tween'
                } : {}}
              >
                <Button 
                  variant="contained" 
                  disabled={rolling || amount <= 0} 
                  onClick={roll}
                  sx={{
                    backgroundColor: rolling ? '#f97316' : '#10b981',
                    color: 'white',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    padding: '16px 32px',
                    borderRadius: '12px',
                    textTransform: 'none',
                    width: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      backgroundColor: rolling ? '#ea580c' : '#059669',
                      transform: 'translateY(-1px)',
                      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                    },
                    '&:disabled': {
                      backgroundColor: '#374151',
                      color: '#6b7280',
                      transform: 'none',
                      boxShadow: 'none'
                    }
                  }}
                >
                  {rolling ? (
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                    >
                      Rolling...
                    </motion.span>
                  ) : (
                    'Bet Now'
                  )}
                </Button>
              </motion.div>
            </Box>
          </CardContent>
        </Card>

        {/* Game Info Block */}
        <Card 
          sx={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.9)',
            border: '1px solid #475569',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <CardContent sx={{ padding: 3 }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{
                flex: 1,
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                padding: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '12px', display: 'block', marginBottom: 1 }}>
                  Payout
                </Typography>
                <Typography variant="h6" sx={{ color: '#10b981', fontSize: '18px', fontWeight: 600 }}>
                  {payoutMultiplier.toFixed(4)}
                </Typography>
              </Box>
              <Box sx={{
                flex: 1,
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                padding: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '12px', display: 'block', marginBottom: 1 }}>
                  {side === 'under' ? 'Under' : 'Over'}
                </Typography>
                <Typography variant="h6" sx={{ color: 'white', fontSize: '18px', fontWeight: 600 }}>
                  {target.toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{
                flex: 1,
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                padding: 2,
                textAlign: 'center'
              }}>
                <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '12px', display: 'block', marginBottom: 1 }}>
                  Win Chance
                </Typography>
                <Typography variant="h6" sx={{ color: 'white', fontSize: '18px', fontWeight: 600 }}>
                  {winChance.toFixed(2)}%
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}