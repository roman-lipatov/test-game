"use client";
import { Button, Card, CardContent, TextField, Box, Typography } from '@mui/material';
import { useDiceStore } from '@/store/dice/diceStore';

export default function BetControls() {
  const amount = useDiceStore(s => s.amount);
  const balance = useDiceStore(s => s.balance);
  const currency = useDiceStore(s => s.currency);
  const setAmount = useDiceStore(s => s.setAmount);
  const quickAdjust = useDiceStore(s => s.quickAdjust);
  const quickAmount = useDiceStore(s => s.quickAmount);

  const quicksBelowOne = [0.001, 0.01, 0.1, 0.5];
  const quicksAboveOne = [1, 5, 10, 50];
  const quicks = balance < 1 ? quicksBelowOne : quicksAboveOne;

  return (
    <Card 
      sx={{ 
        backgroundColor: 'rgba(30, 41, 59, 0.9)',
        border: '1px solid #475569',
        borderRadius: '12px',
        height: 'fit-content',
        width: '100%',
        backdropFilter: 'blur(10px)'
      }}
    >
      <CardContent sx={{ padding: '16px' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Amount Input */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '14px' }}>
              Amount
            </Typography>
            <Box sx={{ position: 'relative' }}>
              <TextField
                fullWidth
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#1e293b',
                    borderRadius: '6px',
                    '& fieldset': {
                      borderColor: '#475569',
                    },
                    '&:hover fieldset': {
                      borderColor: '#64748b',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#10b981',
                    },
                  },
                  '& .MuiInputBase-input': {
                    color: 'white',
                    padding: '8px 12px',
                    fontSize: '14px',
                  },
                }}
              />
              <Typography 
                variant="caption" 
                sx={{ 
                  position: 'absolute', 
                  right: '8px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#94a3b8', 
                  fontSize: '12px' 
                }}
              >
                ≈{currency}
              </Typography>
            </Box>
          </Box>

          {/* Quick Adjust Buttons */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Box sx={{ display: 'flex', gap: '4px' }}>
              <Button 
                size="small" 
                variant="outlined" 
                onClick={() => quickAdjust('half')}
                sx={{ 
                  borderColor: '#475569', 
                  color: '#1e293b',
                  borderRadius: '4px',
                  fontSize: '12px',
                  padding: '4px 8px',
                  minWidth: 'auto',
                  backgroundColor: 'white',
                  '&:hover': { 
                    borderColor: '#64748b', 
                    color: 'white', 
                    backgroundColor: '#1e293b' 
                  }
                }}
              >
                1/2
              </Button>
              <Button 
                size="small" 
                variant="outlined" 
                onClick={() => quickAdjust('double')}
                sx={{ 
                  borderColor: '#475569', 
                  color: '#1e293b',
                  borderRadius: '4px',
                  fontSize: '12px',
                  padding: '4px 8px',
                  minWidth: 'auto',
                  backgroundColor: 'white',
                  '&:hover': { 
                    borderColor: '#64748b', 
                    color: 'white', 
                    backgroundColor: '#1e293b' 
                  }
                }}
              >
                2x
              </Button>
              <Button 
                size="small" 
                variant="outlined" 
                onClick={() => quickAdjust('max')}
                sx={{ 
                  borderColor: '#475569', 
                  color: '#1e293b',
                  borderRadius: '4px',
                  fontSize: '12px',
                  padding: '4px 8px',
                  minWidth: 'auto',
                  backgroundColor: 'white',
                  '&:hover': { 
                    borderColor: '#64748b', 
                    color: 'white', 
                    backgroundColor: '#1e293b' 
                  }
                }}
              >
                Max
              </Button>
            </Box>
          </Box>

          {/* Quick Amount Buttons */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
              {quicks.map((q) => (
                <Button 
                  key={q} 
                  size="small" 
                  variant="contained" 
                  onClick={() => quickAmount(q)}
                  sx={{
                    backgroundColor: '#1e293b',
                    color: 'white',
                    borderRadius: '4px',
                    fontSize: '12px',
                    padding: '4px 8px',
                    minWidth: 'auto',
                    '&:hover': { backgroundColor: '#334155' }
                  }}
                >
                  {q}
                </Button>
              ))}
            </Box>
          </Box>

          {/* Bet Amount Display */}
          <Box 
            sx={{ 
              backgroundColor: '#1e293b', 
              borderRadius: '8px', 
              padding: '12px',
              border: '1px solid #475569'
            }}
          >
            <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '12px', display: 'block', marginBottom: '4px' }}>
              Bet Amount
            </Typography>
            <Typography variant="body2" sx={{ color: 'white', fontSize: '14px', fontWeight: 600 }}>
              {amount.toFixed(3)} {currency}
            </Typography>
          </Box>

          {/* Demo Mode Notice */}
          {amount === 0 && (
            <Box 
              sx={{ 
                backgroundColor: '#1e293b', 
                borderRadius: '8px', 
                padding: '8px',
                border: '1px solid #475569'
              }}
            >
              <Typography variant="caption" sx={{ color: '#6b7280', fontSize: '12px' }}>
                Betting with 0 will result in demo mode.
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}