import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { INVOICE_PARTS } from '@/content/resources';
import { LIST } from '@/lib/styles';
import { whole } from '@/lib/text';
import { COLOR } from '@/lib/tokens';
import { SampleInvoice } from './SampleInvoice';

/** The sample invoice with its numbers, and what each number means beside it. */
export const MarkedInvoice = () => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: { lg: '1.2fr 1fr' },
      gap: { xs: 4, lg: 5 },
      alignItems: 'start',
      '& > *': { minWidth: 0 },
    }}
  >
    <Box sx={{ position: { lg: 'sticky' }, top: '5.5rem', '@media (max-height: 760px)': { position: 'static' } }}>
      <SampleInvoice />
    </Box>
    <Box
      component="ol"
      sx={{
        ...LIST,
        display: 'grid',
        gridTemplateColumns: { sm: '1fr 1fr', lg: '1fr', xl: '1fr 1fr' },
        columnGap: 4,
      }}
    >
      {INVOICE_PARTS.map((p, i) => (
        <Box
          component="li"
          key={p.title}
          id={`part-${i + 1}`}
          className="part"
          sx={{
            scrollMarginTop: '6rem',
            display: 'flex',
            gap: 1.5,
            py: 1.5,
            px: 1,
            borderTop: `1px solid ${COLOR.line}`,
            transition: 'background-color 0.4s',
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
              width: '1.75rem',
              height: '1.75rem',
              borderRadius: '50%',
              bgcolor: 'primary.main',
              color: '#fff',
              fontWeight: 800,
              fontSize: '0.9rem',
            }}
          >
            {i + 1}
          </Box>
          <Box>
            <Typography component="h3" variant="h3" sx={{ fontSize: '1.08rem' }}>
              {p.title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
              {whole(p.text)}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);
