import Check from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { notFound } from 'next/navigation';
import type { ComponentType, ReactNode } from 'react';
import { PriceTags, Signs, Sums, TapedNotes, WorkedSlip } from '@/components/desk';
import { Reckoner } from '@/components/resources';
import { CashCounter } from '@/components/tools/CashCounter';
import { DiscountCalculator } from '@/components/tools/DiscountCalculator';
import { GstCalculator } from '@/components/tools/GstCalculator';
import { GstinChecker } from '@/components/tools/GstinChecker';
import { LatePayment } from '@/components/tools/LatePayment';
import { ReorderLevel } from '@/components/tools/ReorderLevel';
import { CtaBand, FaqList, Heading, JsonLd, PageIntro, Section } from '@/components/ui';
import { findModule, modulePath } from '@/content/modules';
import { POSTS } from '@/content/pages';
import { findTool, type Tool, TOOLS, toolPath } from '@/content/tools';
import { discount, gst, lateCost, rupees, STATES } from '@/lib/calc';
import { pageMeta, SITE } from '@/lib/site';

const FORMS: Record<Tool['slug'], ComponentType> = {
  'gst-calculator': GstCalculator, 'gstin-checker': GstinChecker, 'cash-counter': CashCounter, 'discount-calculator': DiscountCalculator, 'reorder-level': ReorderLevel, 'late-payment-cost': LatePayment,
};

/** Extra tables. The figures come from the same functions as the tools. */
const TABLES: Partial<Record<Tool['slug'], { title: string; text: string; body: ReactNode }>> = {
  'gst-calculator': {
    title: 'Ready reckoner', text: 'Find the price before GST on the left. The other columns show what the customer pays at each rate.',
    body: <Reckoner head={['Before GST', '5%', '18%', '40%']} rows={[100, 250, 500, 1000, 2500, 5000, 10000].map((amount) => [rupees(amount), ...[5, 18, 40].map((rate) => rupees(gst({ amount, rate, inclusive: false, interState: true }).total))])} />,
  },
  'gstin-checker': {
    title: 'GST state codes', text: 'The first two digits of a GSTIN. Codes 25 and 28 appear only on old registrations.',
    body: <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, columnCount: { xs: 1, sm: 2, md: 3, xl: 4 }, columnGap: 5 }}>{Object.entries(STATES).sort(([a], [b]) => a.localeCompare(b)).map(([code, name]) => <Box component="li" key={code} sx={{ display: 'flex', gap: 2, py: 0.9, borderBottom: '1px solid #dddddd', breakInside: 'avoid' }}><Box component="span" sx={{ fontWeight: 800, color: 'primary.main', width: '1.6rem', fontVariantNumeric: 'tabular-nums' }}>{code}</Box>{name}</Box>)}</Box>,
  },
  'discount-calculator': {
    title: 'How many you’d have to sell', text: 'For every 10 you sell today, this is how many you’d need after the discount to make the same profit.',
    body: <Reckoner head={['Your margin', '5% off', '10% off', '15% off', '20% off']} rows={[15, 20, 25, 30, 40, 50].map((margin) => [`${margin}%`, ...[5, 10, 15, 20].map((off) => {
      const { times, left } = discount({ cost: 100 - margin, price: 100, off });
      return times ? String(Math.ceil(times * 10 - 1e-9)) : left < 0 ? 'A loss' : 'No profit';
    })])} />,
  },
  'late-payment-cost': {
    title: 'What ₹1,00,000 costs you while you wait', text: 'Days late on the left, and the interest you pay in a year across the top.',
    body: <Reckoner head={['Days late', '12%', '15%', '18%', '24%']} rows={[15, 30, 60, 90, 180].map((days) => [String(days), ...[12, 15, 18, 24].map((rate) => rupees(Math.round(lateCost({ amount: 100000, days, rate, margin: 0 }).cost)))])} />,
  },
};

type Props = { params: Promise<{ tool: string }> };
const find = async ({ params }: Props) => {
  const { tool } = await params;
  return TOOLS.find((t) => t.slug === tool);
};

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map((t) => ({ tool: t.slug }));

export async function generateMetadata(props: Props) {
  const t = await find(props);
  return t ? pageMeta(t.metaTitle, t.metaDescription, toolPath(t.slug)) : {};
}

export default async function Page(props: Props) {
  const t = await find(props);
  if (!t) notFound();
  const Form = FORMS[t.slug];
  const table = TABLES[t.slug];
  const guide = POSTS.find((p) => p.slug === t.guide)!;
  const module = findModule(t.module);
  const next = findTool(t.next);

  const sections: ReactNode[] = [
    <Box key="rule" sx={{ display: 'grid', gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1fr)' }, gap: { xs: 5, md: 6, lg: 10 }, alignItems: 'center' }}>
      <Box>
        <Typography variant="h2" sx={{ textWrap: 'balance', mb: 3 }}>{t.rule.title}</Typography>
        <Sums lines={t.rule.lines} />
      </Box>
      <WorkedSlip {...t.example} />
    </Box>,
    <Box key="trap" sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1.2fr' }, gap: { xs: 4, md: 8 }, alignItems: 'center' }}>
      <Box><Typography variant="h2" sx={{ textWrap: 'balance' }}>{t.trap.title}</Typography><Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: '40rem' }}>{t.trap.text}</Typography></Box>
      <PriceTags {...t.trap} />
    </Box>,
    ...(table ? [<Box key="table"><Heading title={table.title} text={table.text} />{table.body}</Box>] : []),
    <Box key="tips"><Heading title={t.tips.title} /><TapedNotes items={t.tips.items} /></Box>,
    <FaqList key="faqs" items={t.faqs} />,
    <Box key="next"><Heading title="Where to go from here" /><Signs items={[
      { kind: 'In YAA ERP', name: module.name, text: module.summary, href: modulePath(module) },
      { kind: 'Guide', name: guide.title, text: guide.description, href: `/blog/${guide.slug}` },
      { kind: 'Another free tool', name: next.name, text: next.summary, href: toolPath(next.slug) },
    ]} /></Box>,
  ];

  return (
    <>
      <PageIntro tool trail={[{ name: 'Resources', href: '/resources' }, { name: 'Free tools', href: '/tools' }, { name: t.name }]} heading={t.heading} marked={t.marked} answer={t.answer} visual={<Form />}>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1, fontWeight: 600 }}>
          {['Free, no sign-up', 'Stays in your browser'].map((point) => <Box component="li" key={point} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Check aria-hidden sx={{ color: 'success.main', fontSize: '1.25rem' }} />{point}</Box>)}
        </Box>
      </PageIntro>
      {sections.map((s, i) => <Section key={i} tone={i % 2 ? 'page' : 'white'}>{s}</Section>)}
      <CtaBand title="Let the bill do the sum." text="YAA ERP works these out from your own bills, stock and cash. The trial is free for 7 days." />
      <JsonLd data={{ '@type': 'WebApplication', name: t.name, url: SITE.url + toolPath(t.slug), description: t.metaDescription, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: 'en-IN', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' }, publisher: { '@id': `${SITE.url}/#org` } }} />
    </>
  );
}
