import PictureAsPdf from '@mui/icons-material/PictureAsPdf';
import Box from '@mui/material/Box';
import type { Say } from '@/content/proofs';
import { COLOR } from '@/lib/tokens';
import { Bubble } from './Bubble';

const PdfNote = ({ name }: { name: string }) => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 1.25,
      bgcolor: '#fff',
      color: 'text.primary',
      p: 1.25,
      mb: 1,
      borderRadius: '4px',
    }}
  >
    <PictureAsPdf aria-hidden sx={{ color: 'error.main' }} />
    <Box sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{name}</Box>
  </Box>
);

export const Chat = ({ says }: { says: Say[] }) => (
  <Box className="seq seq--chat" sx={{ p: { xs: 2, sm: 2.5 }, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
    {says.map((x, i) => {
      if ('me' in x)
        return (
          <Bubble key={i} mine>
            {x.pdf ? <PdfNote name={x.pdf} /> : null}
            {x.me}
          </Bubble>
        );
      if ('they' in x)
        return (
          <Bubble key={i} wide={!!x.rows}>
            {x.they}
            {x.rows ? (
              <Box
                component="ul"
                sx={{
                  listStyle: 'none',
                  m: 0,
                  mt: 1,
                  p: 0,
                  fontVariantNumeric: 'tabular-nums',
                  '& > li': {
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    py: 0.6,
                    borderTop: `1px solid ${COLOR.lineBlue}`,
                  },
                }}
              >
                {x.rows.map(([k, v]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <Box component="b" sx={{ whiteSpace: 'nowrap' }}>
                      {v}
                    </Box>
                  </li>
                ))}
              </Box>
            ) : null}
          </Bubble>
        );
      const stopped = x.done.startsWith('Cancel');
      return (
        <Box
          key={i}
          sx={{
            border: '2px solid',
            borderColor: stopped ? COLOR.lineStrong : 'secondary.main',
            borderRadius: '6px',
            p: 1.75,
          }}
        >
          <Box sx={{ fontWeight: 700 }}>{x.card}</Box>
          <Box sx={{ color: 'text.secondary' }}>{x.text}</Box>
          <Box
            sx={{
              mt: 1.25,
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              fontWeight: 700,
              color: stopped ? COLOR.note : 'success.main',
            }}
          >
            <span aria-hidden>{stopped ? '✕' : '✓'}</span>
            {x.done}
          </Box>
        </Box>
      );
    })}
  </Box>
);
