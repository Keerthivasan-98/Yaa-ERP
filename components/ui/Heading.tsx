import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { title as tidy } from '@/lib/text';
import { COLOR } from '@/lib/tokens';

export const Heading = ({ title, text, onInk }: { title: ReactNode; text?: ReactNode; onInk?: boolean }) => (
  <Box sx={{ maxWidth: '48rem', mb: { xs: 4, md: 6 } }}>
    <Typography variant="h2" sx={{ textWrap: 'balance' }}>
      {typeof title === 'string' ? tidy(title) : title}
    </Typography>
    {text ? <Typography sx={{ mt: 2, color: onInk ? COLOR.inkSoft : 'text.secondary' }}>{text}</Typography> : null}
  </Box>
);
