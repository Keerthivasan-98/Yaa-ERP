import Box from '@mui/material/Box';
import type { Shot } from '@/content/proofs';
import { COLOR } from '@/lib/tokens';
import { SMALL } from './styles';

export const ColumnChart = ({ of, flat }: { of: Extract<Shot, { cols: string }>['of']; flat?: boolean }) => {
  const most = Math.max(...of.map((c) => c[1]));
  return (
    <Box
      component="ul"
      sx={{
        listStyle: 'none',
        m: 0,
        px: flat ? 0 : 2.5,
        pt: flat ? 0.5 : 2,
        pb: flat ? 0 : 1.75,
        display: 'grid',
        gridTemplateColumns: `repeat(${of.length}, 1fr)`,
        textAlign: 'center',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {of.map(([name, value], i) => (
        <Box component="li" key={name} sx={{ minWidth: 0 }}>
          <Box
            sx={{
              height: '9.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              px: 0.5,
              borderBottom: `1px solid ${COLOR.lineStrong}`,
            }}
          >
            <b>{value}</b>
            <Box
              aria-hidden
              className="grow"
              sx={{
                mx: 'auto',
                width: 'min(100%, 2.5rem)',
                height: `${(value / most) * 78}%`,
                bgcolor: COLOR.steel,
                borderRadius: '4px 4px 0 0',
                animationDelay: `${120 + i * 70}ms`,
              }}
            />
          </Box>
          <Box sx={{ mt: 0.75, fontSize: SMALL, color: 'text.secondary' }}>{name}</Box>
        </Box>
      ))}
    </Box>
  );
};
