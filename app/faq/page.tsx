import { type Answered, Answers } from '@/components/resources/Answers';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { type Entry, Finder } from '@/components/ui/Finder';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { modulePath, MODULES } from '@/content/modules';
import { GENERAL_FAQS } from '@/content/pages';
import { BUYING, TRIAL_FAQS } from '@/content/resources';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  'GST Billing Software: Questions Answered',
  'Straight answers about YAA ERP: GST invoices, batch tracking, several firms, WhatsApp sharing, AI Copilot, the free trial, and what it doesn’t do.',
  '/faq',
);

const pick = (slugs: string[]): Answered[] =>
  MODULES.filter((m) => slugs.includes(m.slug)).flatMap((m) =>
    m.faqs.map((f) => ({ ...f, from: [m.name, modulePath(m)] })),
  );

const GROUPS: { title: string; items: Answered[] }[] = [
  { title: 'About YAA ERP', items: GENERAL_FAQS },
  { title: 'Billing and stock', items: pick(['billing-and-invoicing', 'sales-workflow', 'inventory']) },
  {
    title: 'Money and reports',
    items: pick(['customers-and-collections', 'cash-and-bank', 'purchases', 'reports']).filter(
      (f) => f.q !== 'Does YAA ERP file my GST returns?',
    ),
  },
  {
    title: 'Clients and renewals',
    items: pick(['leads-and-clients', 'quotes-and-invoices', 'subscriptions-and-payments', 'reports-and-dashboards']),
  },
  {
    title: 'AI, WhatsApp and access',
    items: pick(['ai-copilot', 'whatsapp-integration', 'multi-firm-and-branches', 'security-and-roles']),
  },
];

const ALL = GROUPS.flatMap((g) => g.items);

/** What people type when they mean one of these. */
const ALSO: Record<string, string> = {
  'Do I need to install anything?': 'mobile phone android iphone desktop computer laptop',
  'What can I still open if I stop paying?': 'cancel end expire leave',
  'Can I take my data out again?': 'export backup leave',
};

/** The look-up box also knows the answers from the pricing page, the trial plan and the buying questions. */
const LOOK_UP: Entry[] = [
  {
    name: 'What does YAA ERP cost?',
    text: 'The first 7 days are free. After that, the price depends on the plan. Tell us how your business works, and we’ll send you the current plans and prices.',
    also: 'how much price pricing plans fee charges renewal',
  },
  ...ALL.map((f) => ({ name: f.q, text: f.a, also: ALSO[f.q] })),
  ...TRIAL_FAQS.filter((f) => !ALL.some((x) => x.q === f.q)).map((f) => ({ name: f.q, text: f.a })),
  ...BUYING.filter((b) => b.id !== 'returns' && b.id !== 'price').map((b) => ({
    name: b.q,
    text: b.answer,
    also: `${b.name} ${ALSO[b.q] ?? ''}`,
  })),
];

export default function Page() {
  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Common questions' }]}
        heading="Ask us anything."
        marked="Yes, that too."
        answer="Short answers about what YAA ERP does and doesn’t do. If yours isn’t here, send us a message from the Talk to us page."
        visual={
          <Finder
            tool="find-an-answer"
            label="Ask it in a word or two"
            tries={['e-way bill', 'batch', 'WhatsApp', 'offline', 'trial']}
            items={LOOK_UP}
          />
        }
      />
      <Section tone="white">
        <Heading
          title={`${ALL.length} questions, straight answers`}
          text="Where the answer is yes or no, you can read it off the list."
        />
        <Answers groups={GROUPS} />
      </Section>
      <FaqJsonLd items={ALL} />
      <CtaBand />
    </>
  );
}
