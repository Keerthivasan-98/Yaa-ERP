import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { whole } from '@/lib/text';
import { TrailData } from '@/components/seo/TrailData';
import { H1_BESIDE, Headline } from './Headline';
import { ModuleIcon } from './ModuleIcon';

/** Top of every inner page. With `visual`, a product picture fills the right half on wide screens. `tool` gives a form the wider half, and keeps the words in view while the form is scrolled or changes height. `icon` is the slug of a module. `tall` puts a few short words under each other, large. */
export const PageIntro = ({
  trail,
  heading,
  marked,
  answer,
  children,
  visual,
  tool,
  icon,
  tall,
}: {
  trail: { name: string; href?: string }[];
  heading: string;
  marked?: string;
  answer: ReactNode;
  children?: ReactNode;
  visual?: ReactNode;
  tool?: boolean;
  icon?: string;
  tall?: boolean;
}) => {
  const words = (
    <Box sx={tool ? { position: { md: 'sticky' }, top: '6.5rem' } : undefined}>
      {icon ? (
        <Box sx={{ mt: 1, mb: 2.5 }}>
          <ModuleIcon slug={icon} size="2.1rem" />
        </Box>
      ) : null}
      <Typography
        variant="h1"
        sx={
          tall
            ? {
                fontSize: 'clamp(3.2rem, 1.4rem + 7.2vw, 9rem)',
                lineHeight: 1,
                '& > .word': { display: 'block' },
                '& .unit': { display: 'block', mt: '0.06em' },
              }
            : visual
              ? H1_BESIDE
              : { maxWidth: '62rem', textWrap: 'balance' }
        }
      >
        <Headline text={heading} marked={marked} />
      </Typography>
      <Typography
        sx={{
          mt: 3,
          maxWidth: '46rem',
          fontSize: { xs: '1.05rem', sm: '1.13rem', xl: '1.2rem' },
          color: 'text.secondary',
        }}
      >
        {typeof answer === 'string' ? whole(answer) : answer}
      </Typography>
      {children ? <Box sx={{ mt: 4 }}>{children}</Box> : null}
    </Box>
  );
  return (
    <Box sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 6, md: 9 } }}>
      <Container>
        <TrailData trail={trail} />
        {visual ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { md: tool ? '1fr 1fr' : '1.15fr 1fr', lg: tool ? '1fr 1.35fr' : undefined },
              gap: { xs: 5, md: 6, lg: tool ? 6 : 9 },
              alignItems: tool ? 'start' : { xs: 'start', lg: 'center' },
              '& > *': { minWidth: 0 },
            }}
          >
            {words}
            {visual}
          </Box>
        ) : (
          words
        )}
      </Container>
    </Box>
  );
};
