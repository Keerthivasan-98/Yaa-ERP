'use client';
import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { useTicks } from '@/hooks/useTicks';

/** The whole row is the tick box, so it is easy to hit on a phone. */
export const Tick = ({
  list,
  id,
  daily,
  children,
}: {
  list: string;
  id: string;
  daily?: boolean;
  children: ReactNode;
}) => {
  const { ids, toggle } = useTicks(list, daily);
  return (
    <Box
      component="label"
      sx={{ position: 'relative', display: 'flex', gap: 1.5, alignItems: 'flex-start', minHeight: '2.75rem', py: 0.6 }}
    >
      <input className="tick" type="checkbox" checked={ids.includes(id)} onChange={() => toggle(id)} />
      <span aria-hidden>✓</span>
      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
        {children}
      </Box>
    </Box>
  );
};
