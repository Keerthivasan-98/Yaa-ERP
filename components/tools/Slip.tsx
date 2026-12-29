'use client';
import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { COLOR } from '@/lib/tokens';

export type Row = [string, string];

/** The answer, on paper. The line in gold is read out when it changes. */
export const Slip = ({
  title,
  rows,
  total,
  words,
  children,
}: {
  title: string;
  rows: Row[];
  total: Row;
  words?: string;
  children?: ReactNode;
}) => (
  <Box sx={{ filter: 'drop-shadow(0 1rem 1.25rem rgba(6, 22, 31, 0.45))' }}>
    <Box
      className="torn"
      sx={{ bgcolor: '#fff', color: 'text.primary', borderRadius: '2px', px: { xs: 2, sm: 2.5 }, pt: 2, pb: 3.5 }}
    >
      <Box
        sx={{
          fontWeight: 800,
          fontSize: '1.1rem',
          color: 'primary.main',
          pb: 1.25,
          borderBottom: `2.5px solid ${COLOR.ink}`,
        }}
      >
        {title}
      </Box>
      <Box component="dl" sx={{ m: 0, fontVariantNumeric: 'tabular-nums' }}>
        {rows.map(([k, v]) => (
          <Box
            key={k}
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              columnGap: 2,
              py: 1,
              borderBottom: `1px solid ${COLOR.line}`,
            }}
          >
            <Box component="dt" sx={{ color: 'text.secondary' }}>
              {k}
            </Box>
            <Box component="dd" sx={{ m: 0, ml: 'auto', fontWeight: 700, textAlign: 'right' }}>
              {v}
            </Box>
          </Box>
        ))}
      </Box>
      <Box
        component="output"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          columnGap: 2,
          mt: 1.5,
          px: 1.5,
          py: 1.1,
          bgcolor: 'secondary.main',
          color: 'primary.main',
          fontWeight: 800,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span>{total[0]}</span>
        <Box
          component="span"
          sx={{ ml: 'auto', fontSize: '1.35rem', lineHeight: 1.25, textAlign: 'right', overflowWrap: 'anywhere' }}
        >
          {total[1]}
        </Box>
      </Box>
      {words ? <Box sx={{ mt: 1.25, fontSize: '0.92rem', color: 'text.secondary' }}>{words}</Box> : null}
      {children ? <Box sx={{ mt: 2 }}>{children}</Box> : null}
    </Box>
  </Box>
);

/** Slip rows as plain text, for the copy button. */
export const asText = (...rows: Row[]) => rows.map(([k, v]) => `${k}: ${v}`).join('\n');
