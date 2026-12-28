import { DayLine, Everywhere, SuiteFloor } from '@/components/story';
import { CtaBand, FaqList, Heading, PageIntro, Section, TrialButtons } from '@/components/ui';
import { ProductVisual } from '@/components/visuals';
import { DAYS, SUITE_FAQS } from '@/content/pages';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta('CRM, Quotation and Subscription Software', 'Follow each client from first enquiry to renewal. Leads, quotations, GST invoices, payments and subscriptions for Indian agencies and service firms.', '/client-management');

export default function Page() {
  return (
    <>
      <PageIntro trail={[{ name: 'Client Management' }]} heading={'Win clients. Bill\u00a0them.'} marked="Keep them." answer="Client Management is the YAA ERP suite for agencies and service businesses. It follows a client from first enquiry through quotation, invoice and payment to the next renewal." visual={<ProductVisual kind="leads" />}><TrialButtons place="suite" /></PageIntro>
      <Section tone="white"><Heading title="Four parts, one client record" text="Walk through your own office. Something happens in one room, and the others already know." /><SuiteFloor suite="client-management" /></Section>
      <Section><Heading title="From first call to first renewal" text="A client’s first year, and the part of YAA ERP that helps at each point." /><DayLine moments={DAYS.client} /></Section>
      <Section tone="white"><Heading title="And in every room" text="These three come with your account, whichever suite you use." /><Everywhere /></Section>
      <Section><FaqList items={SUITE_FAQS.client} /></Section>
      <CtaBand />
    </>
  );
}
