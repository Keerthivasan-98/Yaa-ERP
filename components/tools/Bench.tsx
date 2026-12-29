'use client';
import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { useToolUse } from '@/hooks/useToolUse';
import { TABLET } from '@/lib/styles';

/** Counts one `tool_use` per visit. Only the name of the tool is reported, never what was typed. */
export const Bench = ({
  tool,
  slip,
  below,
  children,
}: {
  tool: string;
  slip: ReactNode;
  below?: ReactNode;
  children: ReactNode;
}) => {
  const [report] = useToolUse(tool);
  const onChange = () => {
    report();
  };
  return (
    <Box
      onChange={onChange}
      sx={{
        bgcolor: 'primary.main',
        color: '#fff',
        borderRadius: '6px',
        p: { xs: 2, sm: 3, xl: 4 },
        display: 'grid',
        gridTemplateColumns: { lg: '1fr 1fr' },
        [TABLET]: { gridTemplateColumns: '1fr 1fr' },
        gap: { xs: 3, xl: 4 },
        alignItems: 'start',
        '& > *': { minWidth: 0 },
      }}
    >
      <Box sx={{ display: 'grid', gap: 2.5, '& > *': { minWidth: 0 } }}>{children}</Box>
      {slip}
      {below ? <Box sx={{ gridColumn: '1 / -1' }}>{below}</Box> : null}
    </Box>
  );
};
