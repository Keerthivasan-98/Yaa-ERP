// A slip of paper with a torn lower edge, for lists with one line that matters. Small on purpose: client components use it too.
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { COLOR } from '@/lib/tokens';

export type SheetRow = [ReactNode, ReactNode];

/** Lines of paper: a name on the left, words on the right. The line numbered `gold` is the one to look at. */
export const Sheet = ({
  title,
  rows = [],
  gold,
  children,
}: {
  title: string;
  rows?: SheetRow[];
  gold?: number;
  children?: ReactNode;
}) => (
  <Box sx={{ filter: 'drop-shadow(0 1rem 1.25rem rgba(14, 42, 56, 0.25))' }}>
    <Box
      className="torn"
      sx={{
        bgcolor: '#fff',
        color: 'text.primary',
        borderRadius: '2px',
        px: { xs: 2, sm: 2.5, lg: 3.5 },
        pt: 2.5,
        pb: 4.5,
      }}
    >
      <Typography
        component="h2"
        variant="h3"
        sx={{ pb: 1.5, borderBottom: `2.5px solid ${COLOR.ink}`, color: 'primary.main' }}
      >
        {title}
      </Typography>
      {children}
      {rows.length ? (
        <Box component="dl" sx={{ m: 0 }}>
          {rows.map(([name, text], i) => (
            <Box
              key={i}
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                columnGap: 2,
                py: 1.25,
                mx: -1.5,
                px: 1.5,
                ...(i === gold
                  ? { bgcolor: 'secondary.main', color: 'primary.main', fontWeight: 700 }
                  : { borderBottom: `1px solid ${COLOR.line}`, color: 'text.secondary' }),
              }}
            >
              <Box
                component="dt"
                sx={{ fontWeight: i === gold ? 800 : 700, color: i === gold ? 'inherit' : 'text.primary' }}
              >
                {name}
              </Box>
              <Box component="dd" sx={{ m: 0 }}>
                {text}
              </Box>
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
  </Box>
);
