import Box from '@mui/material/Box';
import { EmptyBill } from '@/components/not-found/EmptyBill';
import { Lost } from '@/components/not-found/Lost';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Signs } from '@/components/ui/Signs';

export default function NotFound() {
  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Page not found' }]}
        heading="We looked everywhere."
        marked="It isn’t in stock."
        answer="The link may be old or mistyped. Look up what you wanted here, or take one of the signs below."
        visual={<Lost />}
      >
        <EmptyBill />
      </PageIntro>
      <Section tone="white">
        <Box component="h2" className="visually-hidden">
          Where to go from here
        </Box>
        <Signs
          items={[
            { kind: 'Start again', name: 'Home', text: 'What YAA ERP does, in one page.', href: '/' },
            {
              kind: 'Look around',
              name: 'All features',
              text: 'Fifteen parts, by the job they do.',
              href: '/features',
            },
            {
              kind: 'Free',
              name: 'Resources',
              text: 'Calculators, messages and checklists, without an account.',
              href: '/resources',
            },
          ]}
        />
      </Section>
    </>
  );
}
