import ArrowDownward from '@mui/icons-material/ArrowDownward';
import Box from '@mui/material/Box';
import type { Sum } from '@/content/proofs';
import { COLOR } from '@/lib/tokens';
import { mono } from './styles';

export const PaperTrail = ({ stops }: { stops: Sum[] }) => (
  <Box component="ol" className="seq" sx={{ listStyle: 'none', m: 0, p: 2.5 }}>
    {stops.map(([name, no], i) => (
      <li key={name}>
        {i ? (
          <Box aria-hidden sx={{ pl: 1.5, color: COLOR.steel, lineHeight: 0, py: 0.4 }}>
            <ArrowDownward sx={{ fontSize: '1.1rem' }} />
          </Box>
        ) : null}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            px: 1.75,
            py: 1,
            borderRadius: '4px',
            bgcolor: i === stops.length - 1 ? 'secondary.main' : COLOR.panel,
            fontWeight: 700,
          }}
        >
          <span>{name}</span>
          <Box component="span" sx={{ ...mono, fontWeight: 400 }}>
            {no}
          </Box>
        </Box>
      </li>
    ))}
  </Box>
);
