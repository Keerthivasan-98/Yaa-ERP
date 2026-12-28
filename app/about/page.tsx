import Box from '@mui/material/Box';
import { Ledger, RatingPlate } from '@/components/company';
import { TextLink } from '@/components/links';
import { type Count, Tally } from '@/components/Tally';
import { CtaBand, FaqList, Heading, PageIntro, Section } from '@/components/ui';
import { MODULES, modulePath, REPORT_GROUPS, SUITES } from '@/content/modules';
import { GENERAL_FAQS } from '@/content/pages';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta('About: Facts and Limits', 'What YAA ERP is, who makes it, who it is for, what it does and what it does not do today. A plain fact sheet from YAA Creations.', '/about');

const FACTS: [string, string][] = [
  ['Product', 'Business software that runs in a web browser'],
  ['Made by', SITE.company],
  ['Made for', 'Traders, retailers, distributors, agencies and service businesses in India'],
  ['Suites', 'Sale Management and Client Management, in one login'],
  ['Output', 'Estimates, proformas, sales orders, challans, tax invoices, receipts, returns and 52 reports'],
  ['GST', 'GSTR\u20111, GSTR\u20112, GSTR\u20113B and GSTR\u20119 summaries'],
  ['Needs', 'An internet connection'],
  ['Free trial', '7 days'],
];

const line = { py: 0.85, borderTop: '1px solid rgba(183, 201, 210, 0.25)', lineHeight: 1.4 };
const Pairs = ({ rows, numbered }: { rows: [string, string][]; numbered?: boolean }) => (
  <Box component={numbered ? 'ol' : 'ul'}>
    {rows.map(([name, text], i) => <Box component="li" key={name} sx={{ ...line, display: 'grid', gridTemplateColumns: numbered ? '2rem minmax(0, 1fr)' : 'minmax(0, 1fr)' }}>{numbered ? <Box component="b" aria-hidden sx={{ color: 'secondary.main' }}>{i + 1}</Box> : null}<Box><b>{name}</b><Box component="span" sx={{ display: 'block', color: '#b7c9d2' }}>{text}</Box></Box></Box>)}
  </Box>
);
const PAIR = ['sale-management', 'client-management'] as const;
const most = Math.max(...REPORT_GROUPS.map((g) => g.count));

const COUNTS: Count[] = [
  { n: PAIR.length, name: 'suites', title: 'One for goods and one for clients. Use either, or both.', list: (
    <Box component="ul">{PAIR.map((id) => <Box component="li" key={id} sx={{ ...line, py: 2 }}><TextLink href={SUITES[id].path} color="inherit" sx={{ fontWeight: 800, fontSize: '1.4rem' }}>{SUITES[id].name}</TextLink><Box sx={{ mt: 0.5, color: 'secondary.main', fontWeight: 600 }}>{SUITES[id].for}</Box><Box sx={{ mt: 0.75, color: '#b7c9d2' }}>{MODULES.filter((m) => m.suite === id).map((m) => m.name).join(', ')}</Box></Box>)}</Box>
  ) },
  { n: MODULES.length, name: 'parts', title: 'Each one has its own page, so you can check what it does.', list: (
    <Box component="ul" sx={{ columnGap: 4, columns: { xs: 1, sm: 2 } }}>{MODULES.map((m) => <Box component="li" key={m.slug} sx={{ breakInside: 'avoid' }}><TextLink href={modulePath(m)} color="inherit" underline="hover" sx={{ display: 'block', py: 0.8, fontWeight: 600, lineHeight: 1.35, borderTop: '1px solid rgba(183, 201, 210, 0.25)' }}>{m.name}</TextLink></Box>)}</Box>
  ) },
  { n: REPORT_GROUPS.reduce((sum, g) => sum + g.count, 0), name: 'reports', title: 'In seven groups. Sales has the most.', list: (
    <Box component="ul">
      {REPORT_GROUPS.map((g) => (
        <Box component="li" key={g.name} sx={{ py: 0.6 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}><span>{g.name}</span><b>{g.count}</b></Box>
          <Box aria-hidden className="grow-x" sx={{ mt: 0.4, height: '0.6rem', borderRadius: '0 4px 4px 0', bgcolor: g.count === most ? 'secondary.main' : '#7fb2c8' }} style={{ width: `${(g.count / most) * 100}%` }} />
        </Box>
      ))}
      <Box component="li" sx={{ pt: 1.5 }}><TextLink href="/sale-management/reports" color="inherit" sx={{ display: 'inline-block', py: 1, fontWeight: 700 }}>See the reports</TextLink></Box>
    </Box>
  ) },
  { n: 7, name: 'papers in one sale', title: 'From the first price to the money back.', list: <Pairs numbered rows={[['Estimate', 'They ask for a price'], ['Proforma invoice', 'They need a paper to approve or pay against'], ['Sales order', 'They say yes'], ['Delivery challan', 'The goods leave'], ['Tax invoice', 'You bill the sale'], ['Payment receipt', 'The money arrives'], ['Sale return', 'Something comes back']]} /> },
  { n: 4, name: 'levels of access', title: 'Each one sees its own part, and nothing above it.', list: <Pairs numbered rows={[['Organization', 'Every firm and every branch'], ['Sub-organization', 'Its own branches'], ['Branch', 'Its own sales and staff'], ['Staff', 'The modules their role allows']]} /> },
  { n: 0, name: 'things to install', title: 'It opens in a web browser. This is all you need.', list: <Pairs rows={[['An internet connection', 'It doesn’t work offline'], ['A web browser', 'The one you’re reading this in will probably do'], ['Your mobile number', 'We send a one-time code to it when you start']]} /> },
];

export default function Page() {
  return (
    <>
      <PageIntro tall trail={[{ name: 'About' }]} heading="Plan. Manage." marked="Grow." answer={<>YAA ERP is made by <TextLink href={SITE.companyUrl}>{SITE.company}</TextLink>. It gives Indian businesses one place to bill, buy, track stock, collect dues and look after clients.</>} visual={<RatingPlate rows={FACTS} caution="Filing GST returns, e‑invoices, e‑way bills, bank connections or working offline" />} />
      <Section tone="white">
        <Heading title="Check our count" text="Tap a number to see what we counted." />
        <Tally counts={COUNTS} start={2} />
      </Section>
      <Section>
        <Heading title="Both sides of the account" text="What YAA ERP does, and what it leaves to you." />
        <Ledger />
      </Section>
      <Section tone="white"><FaqList title="The basics" items={GENERAL_FAQS.slice(0, 3)} schema={false} /></Section>
      <CtaBand />
    </>
  );
}
