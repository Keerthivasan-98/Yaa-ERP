import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { COLOR } from '@/lib/tokens';
import { SMALL } from './styles';

export const TONES = {
  good: [COLOR.goodSoft, COLOR.good],
  wait: [COLOR.warnSoft, COLOR.warn],
  bad: [COLOR.badSoft, COLOR.bad],
  info: [COLOR.tint, COLOR.ink],
} as const;

/** `onGold` keeps it visible on a highlighted line. */
export const Chip = ({
  tone,
  onGold,
  children,
}: {
  tone: keyof typeof TONES;
  onGold?: boolean;
  children: ReactNode;
}) => (
  <Box
    component="span"
    sx={{
      bgcolor: onGold ? '#fff' : TONES[tone][0],
      color: TONES[tone][1],
      px: 1,
      py: 0.25,
      borderRadius: '4px',
      fontSize: SMALL,
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </Box>
);
