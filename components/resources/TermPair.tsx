import Box from '@mui/material/Box';
import { TextLink } from '@/components/ui/links';
import { MIXED_UP } from '@/content/pages';
import { COLOR } from '@/lib/tokens';

const HALVES = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  '& > span:first-of-type': { pl: { xs: 2, sm: 3 }, pr: { xs: 3.5, sm: 4 } },
  '& > span:last-of-type': { pl: { xs: 3.5, sm: 4 }, pr: { xs: 2, sm: 3 } },
};

/** Two terms side by side, with the difference in one line under them. */
export const TermPair = ({ a, b, tell, name, href }: (typeof MIXED_UP)[number]) => (
  <Box
    component="li"
    sx={{
      display: 'flex',
      flexDirection: 'column',
      border: `1px solid ${COLOR.lineCool}`,
      borderRadius: '6px',
      overflow: 'hidden',
    }}
  >
    <Box
      sx={{
        position: 'relative',
        py: 3,
        background: `linear-gradient(90deg, ${COLOR.ink} 50%, ${COLOR.tintStrong} 50%)`,
      }}
    >
      <Box
        component="h3"
        sx={{
          ...HALVES,
          m: 0,
          color: 'primary.main',
          fontWeight: 800,
          fontSize: 'clamp(1.1rem, 1rem + 0.5vw, 1.45rem)',
          lineHeight: 1.25,
          letterSpacing: '-0.01em',
        }}
      >
        <Box component="span" sx={{ color: '#fff' }}>
          {a[0]}
        </Box>{' '}
        <Box
          component="b"
          sx={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'grid',
            placeItems: 'center',
            width: '2.25rem',
            height: '2.25rem',
            borderRadius: '50%',
            bgcolor: 'secondary.main',
            fontSize: '0.92rem',
            letterSpacing: 0,
          }}
        >
          or
        </Box>{' '}
        <span>{b[0]}</span>
      </Box>
      <Box component="p" sx={{ ...HALVES, m: 0, mt: 0.75 }}>
        <Box component="span" sx={{ color: COLOR.inkSoft }}>
          {a[1]}
        </Box>
        <Box component="span" sx={{ color: '#3f525c' }}>
          {b[1]}
        </Box>
      </Box>
    </Box>
    <Box sx={{ flex: 1, px: { xs: 2, sm: 3 }, pt: 2, pb: 1.5 }}>
      <Box>{tell}</Box>
      <TextLink href={href} sx={{ display: 'inline-block', mt: 0.75, py: 0.75, fontWeight: 700 }}>
        {name}
      </TextLink>
    </Box>
  </Box>
);
