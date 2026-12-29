import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Bill } from '@/components/illustrations/Bill';
import { HeroBird } from '@/components/illustrations/Bird';
import { Headline } from '@/components/ui/Headline';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { COLOR } from '@/lib/tokens';

/** The first screen: the promise, and a real-looking bill that the logo bird has just brought. */
export const Hero = () => (
  <Box
    component="section"
    sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 6, md: 11 }, pb: { xs: 7, md: 6 } }}
  >
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 'auto 0 0 0',
        height: { xs: '15.625rem', md: '8.4375rem' },
        bgcolor: 'primary.main',
      }}
    />
    <Container
      sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { md: '1.05fr 1fr' },
        gap: { xs: 11, md: 6, lg: 9 },
        alignItems: 'start',
      }}
    >
      <Box sx={{ pb: { md: 16 }, containerType: 'inline-size' }}>
        {/* Always two lines. The longer one is 9.1em wide, so beside the bill the size follows the column. */}
        <Typography
          variant="h1"
          sx={{
            maxWidth: '14em',
            textWrap: 'balance',
            fontSize: { md: 'min(1.1rem + 3.6vw, 5rem, 100cqi / 9.3)' },
            '& mark': { whiteSpace: 'nowrap' },
          }}
        >
          <Headline text="Billing, stock and clients in" marked="one login." />
        </Typography>
        <Typography
          sx={{
            mt: 3,
            mb: 4,
            fontSize: { xs: '1.05rem', sm: '1.15rem', xl: '1.25rem' },
            color: 'text.secondary',
            maxWidth: '36rem',
          }}
        >
          Make the GST invoice, watch the stock, chase the payment and keep the client. YAA ERP does it all in your
          browser, for businesses across India.
        </Typography>
        <TrialButtons place="hero" />
      </Box>
      <Box sx={{ position: 'relative', '& .bill-caption': { color: COLOR.inkSoft } }}>
        <HeroBird />
        <Bill />
      </Box>
    </Container>
  </Box>
);
