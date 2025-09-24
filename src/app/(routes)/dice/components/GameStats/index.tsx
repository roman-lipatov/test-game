"use client";
import { Card, CardContent, Box, Typography } from '@mui/material';
import { useDiceStore } from '@/store/dice/diceStore';

export default function GameStats() {
  const history = useDiceStore((s) => s.history);
  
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
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="body2" sx={{ color: 'white', fontSize: '14px', fontWeight: 600 }}>
              History
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '12px' }}>
              {history.length} bets
            </Typography>
          </Box>
          
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '4px', 
              maxHeight: '240px', 
              overflowY: 'auto',
              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#1e293b',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#475569',
                borderRadius: '3px',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                backgroundColor: '#64748b',
              },
            }}
          >
            {history.length === 0 ? (
              <Box sx={{ textAlign: 'center', padding: '32px 0' }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '12px' }}>
                  No bets yet
                </Typography>
                <Typography variant="caption" sx={{ color: '#6b7280', fontSize: '12px' }}>
                  Start betting to see your history
                </Typography>
              </Box>
            ) : (
              history.map((h) => (
                <Box 
                  key={h.id} 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    padding: '8px', 
                    borderRadius: '6px', 
                    border: h.win 
                      ? '1px solid rgba(16, 185, 129, 0.3)' 
                      : '1px solid rgba(239, 68, 68, 0.3)',
                    backgroundColor: h.win 
                      ? 'rgba(16, 185, 129, 0.1)' 
                      : 'rgba(239, 68, 68, 0.1)'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Box 
                      sx={{ 
                        width: '6px', 
                        height: '6px', 
                        borderRadius: '50%', 
                        backgroundColor: h.win ? '#10b981' : '#ef4444' 
                      }} 
                    />
                    <Box>
                      <Typography variant="body2" sx={{ color: 'white', fontSize: '12px', fontWeight: 500 }}>
                        {h.side === 'under' ? 'Under' : 'Over'} {h.target}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '12px' }}>
                        {h.roll.toFixed(2)}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: h.win ? '#10b981' : '#ef4444', 
                        fontSize: '12px', 
                        fontWeight: 600 
                      }}
                    >
                      {h.win ? `+${h.winAmount.toFixed(2)}` : `-${h.amount.toFixed(2)}`}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6b7280', fontSize: '12px' }}>
                      {new Date(h.rolledAt).toLocaleTimeString()}
                    </Typography>
                  </Box>
                </Box>
              ))
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}