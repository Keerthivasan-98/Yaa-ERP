import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import { Reveal } from '@/components/motion/Reveal';
import { MustHaves } from '@/components/resources/MustHaves';
import { VERDICTS } from '@/components/resources/verdicts';
import { CopyButton } from '@/components/ui/CopyButton';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Signs } from '@/components/ui/Signs';
import { BUYING, BUYING_FAQS } from '@/content/resources';
import { pageMeta } from '@/lib/site';
import { whole } from '@/lib/text';
import { COLOR } from '@/lib/tokens';

export const metadata = pageMeta(
  'Questions to Ask Before Buying Billing Software',
  'Twelve questions to ask any billing software company before you pay, why each one matters, and how YAA ERP answers them, even when the answer is no.',
  '/buying-guide',
);

const Score = () => (
  <Reveal component="figure" sx={{ m: 0 }}>
    <Box sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: '6px', p: { xs: 2.5, sm: 4 } }}>
      <Box component="h2" sx={{ m: 0, fontSize: '1.3rem', fontWeight: 800 }}>
        How we score on our own list
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: { xs: 1, sm: 2 }, mt: 2.5 }}>
        {(['yes', 'part', 'no'] as const).map((v) => {
          const [word, bg, ink] = VERDICTS[v];
          return (
            <Box key={v} sx={{ bgcolor: bg, color: ink, borderRadius: '4px', p: { xs: 1.5, sm: 2.5 } }}>
              <Box
                sx={{
                  fontWeight: 800,
                  fontSize: 'clamp(2.2rem, 1.6rem + 2.4vw, 4rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}
              >
                <Num>{BUYING.filter((b) => b.ours === v).length}</Num>
              </Box>
              <Box sx={{ mt: 0.75, fontWeight: 700 }}>{word}</Box>
            </Box>
          );
        })}
      </Box>
      <Box sx={{ mt: 2.5, color: COLOR.inkSoft }}>
        {whole(
          'The noes are GST return filing, e-invoices with e-way bills, and working offline. If you need one of those, it’s better to know now.',
        )}
      </Box>
    </Box>
  </Reveal>
);

export default function Page() {
  const all = `Questions before I buy:\n${BUYING.map((b, i) => `${i + 1}. ${b.q}`).join('\n')}`;
  return (
    <>
      <PageIntro
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Questions to ask first' }]}
        heading="Twelve questions to ask"
        marked="before you pay anyone."
        answer="Ask these before you pay for any billing software, ours included. They cover your data, your GST work, your staff and the cost of leaving. Under each one you’ll find why it matters, what a good answer sounds like, and what YAA ERP does today, even when that’s a no."
        visual={<Score />}
      >
        <CopyButton text={all} label="Copy the twelve questions" size="large" variant="contained" />
      </PageIntro>
      <Section tone="white">
        <Heading
          title="Tick your must-haves"
          text="Open a question to see why it matters. Mark the ones your business can’t do without, and the bar at the bottom tells you whether we’re a fit."
        />
        <MustHaves questions={BUYING} />
      </Section>
      <Section>
        <FaqList items={BUYING_FAQS} />
      </Section>
      <Section tone="white">
        <Heading title="Where to go from here" />
        <Signs
          items={[
            {
              kind: 'Compare',
              name: 'Why YAA ERP',
              text: 'How it compares with billing apps, desktop accounting and lead tracking apps.',
              href: '/why-yaa-erp',
            },
            {
              kind: 'Plan',
              name: 'Seven-day trial plan',
              text: 'One small job a day, and a test for each one.',
              href: '/trial-plan',
            },
            {
              kind: 'Checklist',
              name: 'Moving to new software',
              text: 'Eight steps to take before you switch, whichever software you choose.',
              href: '/checklists#new-software',
            },
          ]}
        />
      </Section>
      <CtaBand
        title="Ask us the awkward one first."
        text="Or skip the talking and test it with your own bills. The trial is free for 7 days."
      />
    </>
  );
}
