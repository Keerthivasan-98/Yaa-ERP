import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { COLOR } from '@/lib/tokens';

export const Bubble = ({ mine, wide, children }: { mine?: boolean; wide?: boolean; children: ReactNode }) => (
  <Box
    sx={{
      alignSelf: mine ? 'flex-end' : 'flex-start',
      maxWidth: wide ? '100%' : '88%',
      px: 1.75,
      py: 1.25,
      borderRadius: '6px',
      bgcolor: mine ? 'primary.main' : COLOR.panel,
      color: mine ? '#fff' : 'text.primary',
    }}
  >
    {children}
  </Box>
);
