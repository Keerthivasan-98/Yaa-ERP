import { Compare } from '@/components/Compare';
import { FitCheck } from '@/components/FitCheck';
import { ButtonLink } from '@/components/links';
import { Proofs } from '@/components/Proofs';
import { SameLogin } from '@/components/SameLogin';
import { withPictures } from '@/components/shots';
import { CtaBand, FaqList, Heading, PageIntro, Section, TrialButtons } from '@/components/ui';
import { Rows } from '@/components/visuals';
import { FIT, WHY_PROOFS } from '@/content/company';
import { COMPARISON, DIFFERENCES, GENERAL_FAQS } from '@/content/pages';
import { pageMeta, TRIAL_URL } from '@/lib/site';

export const metadata = pageMeta('Billing App vs Accounting Software vs CRM', 'How YAA ERP compares with billing apps, desktop accounting software and standalone CRMs, what it adds, and when another kind of tool may suit you better.', '/why-yaa-erp');

/** Menu names as they are in the app. */
const Switch = () => (
  <SameLogin sides={[
    { name: 'Sale Mgmt', menu: ['Dashboard', 'AI Copilot', 'Inventory', 'Purchase', 'Sales Hub', 'Cash & Bank', 'Sale Report'], title: 'Today at the counter', body: <Rows rows={[{ name: 'Sales', sub: '14 bills', value: '₹38,400' }, { name: 'Overdue', sub: '3 customers', value: '₹55,000', chip: ['wait', 'Call'] }, { name: 'Low stock', sub: 'Hand sanitiser 200 ml', value: '12 left', chip: ['bad', 'Order'] }, { name: 'Cash in hand', sub: 'After today’s bills', value: '₹14,200' }]} /> },
    { name: 'Client Mgmt', menu: ['Dashboard', 'AI Copilot', 'Clients & leads', 'Quotations', 'Invoices', 'Payments', 'Subscriptions'], title: 'Today with clients', body: <Rows rows={[{ name: 'Follow-ups', sub: 'Bakery website, 4 pm', value: '4 calls' }, { name: 'Quotations', sub: 'Waiting for a yes', value: '₹53,100', chip: ['info', 'Sent'] }, { name: 'Renewals', sub: 'Client A, ends 31 Dec', value: '₹24,000', chip: ['wait', 'Expiring soon'] }, { name: 'Unpaid', sub: '2 invoices', value: '₹33,100' }]} /> },
  ]} />
);

export default function Page() {
  return (
    <>
      <PageIntro trail={[{ name: 'Why YAA ERP' }]} heading="Your billing and your clients," marked="not two apps." answer="Many small businesses use one app for billing and another for managing clients. YAA ERP brings GST billing, inventory, purchases, collections, leads and subscriptions together in one login, with an AI assistant that works on your own business data." visual={<Switch />}><TrialButtons place="why" /></PageIntro>
      <Section tone="white">
        <Heading title="Five things you’ll notice" text="Pick one, and see it with sample data." />
        <Proofs items={withPictures(DIFFERENCES, WHY_PROOFS)} />
      </Section>
      <Section>
        <Heading title="What would change for you?" text="This compares types of software, not named products. Individual products vary, so check the ones you are considering." />
        <Compare columns={COMPARISON.columns} rows={COMPARISON.rows} />
      </Section>
      <Section tone="white">
        <Heading title="Three reasons to choose something else" text="We’d rather you knew now than on day six of the trial." />
        <FitCheck questions={FIT} go={<ButtonLink href={TRIAL_URL} event="start_trial_click" place="fit_check" variant="contained" color="secondary" size="large">Start 7-day free trial</ButtonLink>} stop={<ButtonLink href="/buying-guide" place="fit_check" variant="contained" color="secondary" size="large">Questions to ask them</ButtonLink>} />
      </Section>
      <Section><FaqList items={GENERAL_FAQS.slice(1)} schema={false} /></Section>
      <CtaBand />
    </>
  );
}
