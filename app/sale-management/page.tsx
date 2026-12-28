import { DayLine, Everywhere, SuiteFloor } from '@/components/story';
import { CtaBand, FaqList, Heading, PageIntro, Section, TrialButtons } from '@/components/ui';
import { ProductVisual } from '@/components/visuals';
import { DAYS, SUITE_FAQS } from '@/content/pages';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('Billing, Stock and Collections Software', 'GST billing, batch-wise stock, purchases, customer dues, cash and bank, and 52 reports in one place, for Indian traders, retailers and distributors.', '/sale-management');

export default function Page() {
  return (
    <>
      <PageIntro trail={[{ name: 'Sale Management' }]} heading={'Buy it, sell\u00a0it,'} marked="get paid for it." answer="Sale Management is the YAA ERP suite for businesses that buy and sell goods. It covers GST invoices, stock, purchases, customer dues, cash and bank, and 52 reports, for one firm or several." visual={<ProductVisual kind="reports" />}><TrialButtons place="suite" /></PageIntro>
      <Section tone="white"><Heading title="Eight parts that talk to each other" text="Walk through your own shop. Something happens in one room, and the others already know." /><SuiteFloor suite="sale-management" /></Section>
      <Section><Heading title="From delivery van to GST summary" text="A day in a trading business, and the part of YAA ERP that helps at each point." /><DayLine moments={DAYS.sale} /></Section>
      <Section tone="white"><Heading title="And in every room" text="These three come with your account, whichever suite you use." /><Everywhere /></Section>
      <Section><FaqList items={SUITE_FAQS.sale} /></Section>
      <CtaBand />
    </>
  );
}
