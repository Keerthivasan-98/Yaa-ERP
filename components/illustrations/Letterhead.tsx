import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';
import { line, mono, SMALL } from './styles';

const Bone = ({ w }: { w: string }) => (
  <Box
    component="span"
    sx={{ display: 'block', width: w, height: '0.6rem', borderRadius: '3px', bgcolor: COLOR.tintStrong }}
  />
);

export const Letterhead = ({ name, place, gstin, no }: { name: string; place: string; gstin: string; no: string }) => {
  const [mark, ink] = name.endsWith('Traders') ? [COLOR.ink, COLOR.gold] : [COLOR.gold, COLOR.ink];
  return (
    <Box
      className="tilt"
      sx={{
        bgcolor: '#fff',
        color: 'text.primary',
        borderRadius: '2px',
        p: { xs: 2, sm: 2.5 },
        fontSize: { xs: '0.92rem', xl: '1rem' },
        boxShadow: '0 1rem 2rem -1rem rgba(14, 42, 56, 0.45)',
      }}
    >
      <Box sx={{ display: 'flex', gap: 1.5, pb: 1.75, borderBottom: `3px solid ${mark}` }}>
        <Box
          aria-hidden
          sx={{
            width: '3rem',
            height: '3rem',
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            borderRadius: mark === COLOR.ink ? '4px' : '50%',
            bgcolor: mark,
            color: ink,
            fontWeight: 800,
            fontSize: '1.25rem',
          }}
        >
          {name
            .split(' ')
            .map((w) => w[0])
            .join('')}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ fontWeight: 800, fontSize: '1.15em' }}>{name}</Box>
          <Box sx={{ fontSize: SMALL, color: 'text.secondary' }}>
            {place}
            <br />
            <Box component="span" sx={mono}>
              GSTIN {gstin}
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, fontWeight: 800 }}>
        <span>TAX INVOICE</span>
        <Box component="span" sx={{ ...mono, fontWeight: 400 }}>
          {no}
        </Box>
      </Box>
      {[
        ['58%', '18%'],
        ['44%', '14%'],
      ].map(([a, b]) => (
        <Box key={a} aria-hidden sx={{ display: 'flex', justifyContent: 'space-between', py: 1.1, borderTop: line }}>
          <Bone w={a} />
          <Bone w={b} />
        </Box>
      ))}
      <Box sx={{ mt: 1.5, ml: 'auto', width: '11.5rem', textAlign: 'center' }}>
        <svg
          aria-hidden
          viewBox="0 0 140 40"
          width="100%"
          height="2.4rem"
          fill="none"
          stroke={COLOR.ink}
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path
            className="sign"
            pathLength={1}
            d="M8 30c10-22 18-28 20-20s-10 24-4 20 14-20 20-18-4 16 4 14 10-14 18-12-2 14 8 10 12-10 20-8 14 6 38-6"
          />
        </svg>
        <Box sx={{ borderTop: `1px solid ${COLOR.text}`, pt: 0.5, fontSize: SMALL, whiteSpace: 'nowrap' }}>
          Authorised signatory
        </Box>
      </Box>
    </Box>
  );
};
