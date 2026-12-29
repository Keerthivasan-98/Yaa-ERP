import ArrowForward from '@mui/icons-material/ArrowForward';
import Check from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Picture } from '@/components/illustrations/Picture';
import { ButtonLink } from '@/components/ui/links';
import { SlugIcon } from '@/components/ui/SlugIcon';
import { INDUSTRIES } from '@/content/pages';
import { firstShot, INDUSTRY_PROOFS } from '@/content/proofs';
import { Doors } from './Doors';

const LINK: Record<string, string> = {
  retail: 'YAA ERP for shops',
  'wholesale-distribution': 'YAA ERP for wholesalers',
  pharmacy: 'YAA ERP for pharmacies',
  'agencies-services': 'YAA ERP for agencies',
};

export const TradeDoors = () => (
  <Doors
    doors={INDUSTRIES.map((i) => ({
      name: i.name,
      icon: <SlugIcon slug={i.slug} />,
      promise: i.marked,
      inside: (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { sm: 'minmax(0, 1fr) minmax(0, 1fr)' },
            gap: { xs: 2.5, md: 4 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 'clamp(1.5rem, 1.1rem + 1.4vw, 2.6rem)',
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                textWrap: 'balance',
              }}
            >
              {i.heading} {i.marked}
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, mb: 2.75, p: 0 }}>
              {i.needs.map(([need]) => (
                <Box
                  component="li"
                  key={need}
                  sx={{ display: 'flex', gap: 1.25, py: 0.85, borderTop: '1px solid #33566a' }}
                >
                  <Check aria-hidden sx={{ color: 'secondary.main', fontSize: '1.4rem' }} />
                  {need}
                </Box>
              ))}
            </Box>
            <ButtonLink
              href={`/industries/${i.slug}`}
              place="home_industries"
              variant="contained"
              color="secondary"
              endIcon={<ArrowForward />}
            >
              {LINK[i.slug]}
            </ButtonLink>
          </Box>
          <Box sx={{ width: '100%', maxWidth: '30rem', justifySelf: 'center' }}>
            <Picture shot={firstShot(INDUSTRY_PROOFS[i.slug][0])} />
          </Box>
        </Box>
      ),
    }))}
  />
);
