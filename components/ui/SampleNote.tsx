import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { COLOR } from '@/lib/tokens';

/** The small line that says a picture or an example is made up. */
export const SampleNote = ({ children = 'Shown with sample data.' }: { children?: ReactNode }) => (
  <Typography variant="body2" sx={{ mt: 1.5, color: COLOR.note }}>
    {children}
  </Typography>
);
