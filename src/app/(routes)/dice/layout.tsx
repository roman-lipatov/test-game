"use client";
import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

export default function DiceLayout({ children }: { children: ReactNode }) {
  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        backgroundColor: '#2b394b',
        padding: 3
      }}
    >
      <Box sx={{ maxWidth: '1280px' }}>
        <Box sx={{ marginBottom: 4 }}>
          <Typography 
            variant="h3" 
            sx={{ 
              color: 'white', 
              fontWeight: 'bold', 
              marginBottom: 1,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            Dice Game
          </Typography>
          <Typography variant="body1" sx={{ color: '#64748b' }}>
            Roll the dice and win big!
          </Typography>
        </Box>
        {children}
      </Box>
    </Box>
  );
}