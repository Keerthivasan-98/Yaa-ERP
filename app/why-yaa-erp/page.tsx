import { Compare } from '@/components/company/Compare';
import { FitCheck } from '@/components/company/FitCheck';
import { SuiteSwitch } from '@/components/company/SuiteSwitch';
import { withPictures } from '@/components/illustrations/Picture';
import { Proofs } from '@/components/modules/Proofs';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { ButtonLink } from '@/components/ui/links';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { FIT, WHY_PROOFS } from '@/content/company';
import { COMPARISON, DIFFERENCES, GENERAL_FAQS } from '@/content/pages';
import { pageMeta, TRIAL_URL } from '@/lib/site';

export const metadata = pageMeta(
  'Billing App vs Accounting Software vs CRM',
  'How YAA ERP compares with billing apps, desktop accounting software and standalone CRMs, what it adds, and when another kind of tool may suit you better.',
  '/why-yaa-erp',
);

export default function Page() {
  return (
    <>
      <PageIntro
        trail={[{ name: 'Why YAA ERP' }]}
        heading="Your billing and your clients,"
        marked="not two apps."
        answer="Many small businesses use one app for billing and another for managing clients. YAA ERP brings GST billing, inventory, purchases, collections, leads and subscriptions together in one login, with an AI assistant that works on your own business data."
        visual={<SuiteSwitch />}
      >
        <TrialButtons place="why" />
      </PageIntro>
      <Section tone="white">
        <Heading title="Five things you’ll notice" text="Pick one, and see it with sample data." />
        <Proofs items={withPictures(DIFFERENCES, WHY_PROOFS)} />
      </Section>
      <Section>
        <Heading
          title="What would change for you?"
          text="This compares types of software, not named products. Individual products vary, so check the ones you are considering."
        />
        <Compare columns={COMPARISON.columns} rows={COMPARISON.rows} />
      </Section>
      <Section tone="white">
        <Heading
          title="Three reasons to choose something else"
          text="We’d rather you knew now than on day six of the trial."
        />
        <FitCheck
          questions={FIT}
          go={
            <ButtonLink
              href={TRIAL_URL}
              event="start_trial_click"
              place="fit_check"
              variant="contained"
              color="secondary"
              size="large"
            >
              Start 7-day free trial
            </ButtonLink>
          }
          stop={
            <ButtonLink href="/buying-guide" place="fit_check" variant="contained" color="secondary" size="large">
              Questions to ask them
            </ButtonLink>
          }
        />
      </Section>
      <Section>
        <FaqList items={GENERAL_FAQS.slice(1)} schema={false} />
      </Section>
      <CtaBand />
    </>
  );
}
