import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { COLOR } from '@/lib/tokens';
import { line, SMALL, TEXT } from './styles';

export const Screen = ({ title, children }: { title: string; children: ReactNode }) => (
  <Box
    className="tilt"
    sx={{
      bgcolor: '#fff',
      color: 'text.primary',
      borderRadius: '6px',
      overflow: 'hidden',
      border: line,
      fontSize: TEXT,
    }}
  >
    <Box sx={{ bgcolor: 'primary.main', color: '#fff', px: 2.5, py: 1.5, fontWeight: 700 }}>{title}</Box>
    {children}
  </Box>
);

export const CaptionedScreen = ({
  title,
  tip,
  children,
}: {
  title: string;
  /** What there is to do in the picture. */ tip?: string;
  children: ReactNode;
}) => (
  <Reveal component="figure" sx={{ m: 0 }}>
    <Screen title={title}>{children}</Screen>
    <Box component="figcaption" sx={{ mt: 1, fontSize: SMALL, color: COLOR.caption }}>
      {tip ? `${tip} ` : ''}Illustration with sample data
    </Box>
  </Reveal>
);
