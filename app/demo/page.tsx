import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { DemoPlanner } from '@/components/enquiry/DemoPlanner';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FaqItem } from '@/components/ui/FaqItem';
import { H1_BESIDE, Headline } from '@/components/ui/Headline';
import { HowTo } from '@/components/ui/HowTo';
import { TextLink } from '@/components/ui/links';
import { Section } from '@/components/ui/Section';
import { SlugIcon } from '@/components/ui/SlugIcon';
import { DEMO_TOPICS } from '@/content/pages';
import { BUYING } from '@/content/resources';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Book a GST Billing and ERP Demo',
  'See YAA ERP with an example from your own business: a GST bill, a batch of stock or a client renewal. Pick what you want to see, and we’ll call to fix a time.',
  '/demo',
);

/** The ones a sales call likes to skip, answered here first. */
const AWKWARD = ['price', 'returns', 'offline', 'export'].map((id) => BUYING.find((b) => b.id === id)!);

export default function Page() {
  return (
    <>
      <Box sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 7, md: 10 } }}>
        <Container>
          <Breadcrumbs trail={[{ name: 'Book a demo' }]} />
          <DemoPlanner topics={DEMO_TOPICS.map(({ slug, ...t }) => ({ ...t, icon: <SlugIcon slug={slug} /> }))}>
            <Typography variant="h1" sx={{ ...H1_BESIDE, '& .unit': { display: 'inline-block' } }}>
              <Headline text="Bring a real bill." marked="We’ll show you the rest." />
            </Typography>
            <Typography sx={{ mt: 2.5, color: 'text.secondary', maxWidth: '36rem' }}>
              Pick what you want to see and leave your number. We’ll call to fix a time, then show you YAA ERP using a
              sale or client like yours. Prefer email? Write to{' '}
              <TextLink href={`mailto:${SITE.email}`}>{SITE.email}</TextLink>.
            </Typography>
          </DemoPlanner>
        </Container>
      </Box>
      <Section tone="white">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: '1fr 1.25fr' },
            gap: { xs: 7, md: 6, lg: 9 },
            alignItems: 'start',
            '& > *': { minWidth: 0 },
          }}
        >
          <Box>
            <HowTo
              q="What happens after you send it?"
              steps={[
                'We call the number you left and agree on a time.',
                'You pick one real sale, or one client, to use as the example.',
                'We go through your plan in YAA ERP, in the order on your slip.',
                'You try it yourself, free for 7 days, before you decide.',
              ]}
            />
          </Box>
          <Box>
            <Typography variant="h2" sx={{ fontSize: 'clamp(1.45rem, 1.2rem + 1vw, 2.1rem)', textWrap: 'balance' }}>
              Four awkward questions, answered before we call
            </Typography>
            <Box sx={{ mt: 1.5 }}>
              {AWKWARD.map((b) => (
                <FaqItem key={b.id} q={b.q} a={b.answer} />
              ))}
            </Box>
            <Typography sx={{ mt: 2 }}>
              <TextLink href="/buying-guide" sx={{ display: 'inline-block', py: 1, fontWeight: 700 }}>
                See all twelve questions to ask any software company
              </TextLink>
            </Typography>
          </Box>
        </Box>
      </Section>
    </>
  );
}
