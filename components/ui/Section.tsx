import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import type { ReactNode } from 'react';
import { COLOR } from '@/lib/tokens';

/** `--tint` is the colour for quiet panels: white on the grey page, pale blue on white, so they show on both. */
export const Section = ({
  children,
  tone = 'page',
  id,
  narrow,
}: {
  children: ReactNode;
  tone?: 'page' | 'white' | 'ink';
  id?: string;
  narrow?: boolean;
}) => (
  <Box
    component="section"
    className="later"
    id={id}
    sx={{
      '--tint': tone === 'white' ? COLOR.panel : '#fff',
      py: { xs: 7, md: 11 },
      bgcolor: tone === 'white' ? 'background.paper' : tone === 'ink' ? 'primary.main' : 'transparent',
      color: tone === 'ink' ? '#fff' : 'text.primary',
    }}
  >
    <Container maxWidth={narrow ? 'md' : false}>{children}</Container>
  </Box>
);
