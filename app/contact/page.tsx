import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { ContactDesk } from '@/components/company/ContactDesk';
import { LobbyBoard } from '@/components/company/LobbyBoard';
import { SupportSlip } from '@/components/company/SupportSlip';
import { TrailData } from '@/components/seo/TrailData';
import { FaqList } from '@/components/ui/FaqList';
import { H1_BESIDE, Headline } from '@/components/ui/Headline';
import { Section } from '@/components/ui/Section';
import { CONTACT_TOPICS, QUICK_ANSWERS } from '@/content/company';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  'Talk to Us: Contact Sales and Support',
  'Ask the YAA ERP team about prices, setup or whether it fits the way you work. Send a message, or write to us by email.',
  '/contact',
);

export default function Page() {
  return (
    <>
      <Box sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 7, md: 10 } }}>
        <Container>
          <TrailData trail={[{ name: 'Talk to us' }]} />
          <ContactDesk topics={CONTACT_TOPICS} answers={QUICK_ANSWERS}>
            <Typography variant="h1" sx={H1_BESIDE}>
              <Headline text="Tell us how you work." marked="We’ll tell you if it fits." />
            </Typography>
            <Typography sx={{ mt: 2.5, color: 'text.secondary', maxWidth: '36rem' }}>
              Ask about prices, setup or a feature you need. If YAA ERP doesn’t do it, we’ll say so.
            </Typography>
          </ContactDesk>
        </Container>
      </Box>
      <Section tone="white">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: '1fr 1fr' },
            gap: { xs: 2, lg: 3 },
            '& > *': { minWidth: 0 },
          }}
        >
          <SupportSlip />
          <LobbyBoard />
        </Box>
      </Section>
      <Section>
        <FaqList
          title="Answers you can have now"
          items={QUICK_ANSWERS.map(({ q, a }) => ({ q, a }))}
          note="Type one of these questions into the form above, and the answer appears before you send it."
        />
      </Section>
    </>
  );
}
