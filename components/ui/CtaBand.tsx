import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Reveal } from '@/components/motion/Reveal';
import { TABLET } from '@/lib/styles';
import { title as tidy } from '@/lib/text';
import { COLOR } from '@/lib/tokens';
import { Section } from './Section';
import { TrialButtons } from './TrialButtons';
import { YourBill } from './YourBill';

/** The last thing on every page: a bill that comes out of the edge of the band, waiting for the visitor’s name. */
export const CtaBand = ({
  title = 'Make your next bill here.',
  text = 'Add your firm, bill a real sale and see how it feels. The trial is free for 7 days.',
  more,
}: {
  title?: string;
  text?: string;
  more?: { name: string; href: string };
}) => (
  <Section tone="ink">
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { md: '1.2fr 1fr' },
        columnGap: { md: 6, lg: 10 },
        rowGap: 5,
        alignItems: 'center',
        '& > *': { minWidth: 0 },
        [TABLET]: { gridTemplateColumns: '1fr 1fr', columnGap: 4 },
      }}
    >
      <Box>
        <Typography variant="h2" sx={{ fontSize: 'clamp(1.9rem, 1.2rem + 2.6vw, 4rem)', textWrap: 'balance' }}>
          {tidy(title)}
        </Typography>
        <Typography sx={{ mt: 2, mb: 4, color: COLOR.inkSoft, maxWidth: '36rem' }}>{text}</Typography>
        <TrialButtons place="cta_band" onInk more={more} />
      </Box>
      <Reveal
        sx={{
          mt: { md: -11 },
          alignSelf: 'start',
          justifySelf: { md: 'end' },
          width: '100%',
          maxWidth: { sm: '30rem', xl: '34rem' },
          [TABLET]: { mt: -7 },
        }}
      >
        <YourBill />
      </Reveal>
    </Box>
  </Section>
);
