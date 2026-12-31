import { Reveal } from '@/components/motion/Reveal';
import { TrialDays } from '@/components/resources/TrialDays';
import { TrialGauge, type Zone } from '@/components/resources/TrialGauge';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Sheet } from '@/components/ui/Sheet';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { TRIAL, TRIAL_FAQS, TRIAL_KIT } from '@/content/resources';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Seven-Day Free Trial Plan',
  'Use all seven days of the YAA ERP trial. One small job a day for shops and for service firms, with a test each day that it has to pass.',
  '/trial-plan',
);

const ZONES: Zone[] = [
  {
    from: 0,
    to: 2,
    title: 'Fewer than three: leave it',
    text: 'Don’t pay for software you have to fight. Take the questions to ask first to the next company.',
    name: 'Questions to ask first',
    href: '/buying-guide',
  },
  {
    from: 3,
    to: 4,
    title: 'Three or four: talk to us',
    text: 'Tell us which tests failed. Some are a setting. Some are things we don’t do, and we’ll say so.',
    name: 'Talk to us',
    href: '/contact',
  },
  {
    from: 5,
    to: 7,
    title: 'Five or more: keep it',
    text: 'Choose a plan and carry on in the same account. What you’ve entered stays where it is.',
    name: 'See how pricing works',
    href: '/pricing',
  },
];

const Kit = () => (
  <Reveal component="figure" sx={{ m: 0 }}>
    <Sheet title="Have these ready" rows={[...TRIAL_KIT, ['To pay today', '₹0']]} gold={TRIAL_KIT.length} />
  </Reveal>
);

export default function Page() {
  return (
    <>
      <PageIntro
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Seven-day trial plan' }]}
        heading="Seven days free."
        marked="Use all seven."
        answer="Most free trials end with nobody having tried anything. This plan gives you one small job a day, with your own bills, products and customers, and a test for each one. By day seven you’ll know whether YAA ERP fits, from your own numbers and not from a demo."
        visual={<Kit />}
      >
        <TrialButtons place="trial_plan" />
      </PageIntro>
      <Section tone="white">
        <Heading
          title="One job a day"
          text="Choose your kind of business. Tick the tests that pass, and be strict about it."
        />
        <TrialDays />
      </Section>
      <Section>
        <Heading title="On day seven, be honest" text="Tick the tests in the plan above, or set the number here." />
        <TrialGauge zones={ZONES} />
      </Section>
      <Section tone="white">
        <FaqList items={TRIAL_FAQS} />
      </Section>
      <CtaBand
        title="Day one takes one real bill."
        text="Verify your mobile number, add your business details and make it. GST, PAN and signature can wait."
      />
      <JsonLd
        data={{
          '@type': 'HowTo',
          name: 'How to try YAA ERP in seven days',
          description: 'One job a day for a business that sells goods, with a test for each day.',
          totalTime: 'P7D',
          inLanguage: 'en-IN',
          url: `${SITE.url}/trial-plan`,
          step: TRIAL[0].days.map((d, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: `Day ${i + 1}: ${d.title}`,
            text: `${d.jobs.join(' ')} It passes if: ${d.pass}`,
          })),
        }}
      />
    </>
  );
}
