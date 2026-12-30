import { COUNTS } from '@/components/company/counts';
import { Ledger } from '@/components/company/Ledger';
import { RatingPlate } from '@/components/company/RatingPlate';
import { Tally } from '@/components/company/Tally';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { TextLink } from '@/components/ui/links';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { GENERAL_FAQS } from '@/content/pages';
import { REPORT_COUNT } from '@/content/reports';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'About YAA Creations: Facts and Limits',
  'What YAA ERP is, who makes it, who it is for, what it does and what it does not do today. A plain fact sheet from YAA Creations.',
  '/about',
);

const FACTS: [string, string][] = [
  ['Product', 'Business software that runs in a web browser'],
  ['Made by', SITE.company],
  ['Made for', 'Traders, retailers, distributors, agencies and service businesses in India'],
  ['Suites', 'Sale Management and Client Management, in one login'],
  [
    'Output',
    `Estimates, proformas, sales orders, challans, tax invoices, receipts, returns and ${REPORT_COUNT} reports`,
  ],
  ['GST', 'GSTR\u20111, GSTR\u20113B, GSTR\u20119, HSN and input tax credit summaries'],
  ['Needs', 'An internet connection'],
  ['Free trial', '7 days'],
];

export default function Page() {
  return (
    <>
      <PageIntro
        tall
        trail={[{ name: 'About' }]}
        heading="Plan. Manage."
        marked="Grow."
        answer={
          <>
            YAA ERP is made by <TextLink href={SITE.companyUrl}>{SITE.company}</TextLink>. It gives Indian businesses
            one place to bill, buy, track stock, collect dues and look after clients.
          </>
        }
        visual={
          <RatingPlate
            rows={FACTS}
            caution="Filing GST returns, e‑invoices, e‑way bills, bank connections or working offline"
          />
        }
      />
      <Section tone="white">
        <Heading title="Check our count" text="Tap a number to see what we counted." />
        <Tally counts={COUNTS} start={2} />
      </Section>
      <Section>
        <Heading title="Both sides of the account" text="What YAA ERP does, and what it leaves to you." />
        <Ledger />
      </Section>
      <Section tone="white">
        <FaqList title="The basics" items={GENERAL_FAQS.slice(0, 3)} schema={false} />
      </Section>
      <CtaBand />
    </>
  );
}
