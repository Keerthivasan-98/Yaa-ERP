import Box from '@mui/material/Box';
import { Letterhead } from './Letterhead';
import { mono, SMALL } from './styles';

/** What a customer gets when someone photographs the bill on the counter. */
export const BlurredPhoto = ({ name }: { name: string }) => (
  <Box
    sx={{
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '4px',
      background: 'linear-gradient(115deg, #7b6a55, #4d4136 70%)',
      height: '19rem',
    }}
  >
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: '2.4rem -1.5rem -4rem 1.5rem',
        transform: 'rotate(-7deg) skewX(4deg)',
        filter: 'blur(2.2px) brightness(0.8) sepia(0.25)',
      }}
    >
      <Letterhead name="Sample Traders" place="Salem, Tamil Nadu 636001" gstin="33AAAFS0000S1ZG" no="ST-0042" />
    </Box>
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 78% 22%, rgba(255,255,255,0.55), transparent 26%), linear-gradient(200deg, transparent 45%, rgba(0,0,0,0.55))',
      }}
    />
    <Box
      sx={{
        position: 'absolute',
        left: 12,
        bottom: 12,
        bgcolor: '#fff',
        color: 'text.primary',
        borderRadius: '4px',
        px: 1.25,
        py: 0.5,
        fontSize: SMALL,
        ...mono,
      }}
    >
      {name}
    </Box>
  </Box>
);
