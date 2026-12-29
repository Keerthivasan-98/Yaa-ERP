import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { PriceAsk } from '@/components/pricing/PriceAsk';
import { SmallPrint } from '@/components/pricing/SmallPrint';
import { TrialWeek } from '@/components/pricing/TrialWeek';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { H1_BESIDE, Headline } from '@/components/ui/Headline';
import { TextLink } from '@/components/ui/links';
import { Section } from '@/components/ui/Section';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { PRICE_FAQS } from '@/content/company';
import { TRIAL } from '@/content/resources';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  'Pricing and 7-Day Free Trial',
  'Try YAA ERP free for 7 days with your own firm details. Then choose a plan based on the suites, firms and users you need. Ask us for current prices.',
  '/pricing',
);

// TODO(client): add the real plans and prices here once the business confirms them.
export default function Page() {
  return (
    <>
      <Box sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 7, md: 10 } }}>
        <Container>
          <Breadcrumbs trail={[{ name: 'Pricing' }]} />
          <PriceAsk>
            <Typography variant="h1" sx={{ ...H1_BESIDE, maxWidth: '11em', '& .unit': { display: 'inline-block' } }}>
              <Headline text="Start free." marked="Pay when it fits." />
            </Typography>
            <Typography sx={{ mt: 2.5, mb: 3.5, color: 'text.secondary', maxWidth: '36rem' }}>
              Try YAA ERP free for 7 days. After that, the price depends on the plan you choose. Tell us how big the
              business is, and we’ll send you the current plans and prices.
            </Typography>
            <TrialButtons place="pricing" />
          </PriceAsk>
        </Container>
      </Box>
      <Section tone="white">
        <Heading
          title="Start today. Know in a week."
          text={
            <>
              One small job a day, with your own bills. <TextLink href="/trial-plan">The trial plan</TextLink> has the
              steps, and a test for each day.
            </>
          }
        />
        <TrialWeek sides={TRIAL.map((t) => ({ name: t.name, jobs: t.days.map((d) => d.title) }))}>
          <p>
            <b>You decide</b> Take a plan and carry on.
          </p>
        </TrialWeek>
      </Section>
      <Section>
        <Heading
          title="Read any quotation like this"
          text="Ours too. Five ordinary lines, and the question each one leaves open."
        />
        <SmallPrint />
      </Section>
      <Section tone="white">
        <FaqList title="Prices and the trial" items={PRICE_FAQS} />
      </Section>
      <CtaBand
        title="Not sure which plan you need?"
        text="Try it first, or book a demo and we’ll walk through your own billing process."
      />
    </>
  );
}
