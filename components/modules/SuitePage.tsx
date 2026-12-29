import { ProductVisual } from '@/components/illustrations/ProductVisual';
import { Explain } from '@/components/seo/Explain';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { SUITES } from '@/content/modules';
import { DAYS, SUITE_FAQS } from '@/content/pages';
import type { SuitePageContent } from '@/content/suites';
import { DayLine } from './DayLine';
import { Everywhere } from './Everywhere';
import { SuiteFloor } from './SuiteFloor';

/** Both suite pages. The words are in content/suites.ts. */
export const SuitePage = ({ suite, story, meta, intro, visual, floor, day }: SuitePageContent) => (
  <>
    <PageIntro trail={[{ name: SUITES[suite].name }]} {...intro} visual={<ProductVisual kind={visual} />}>
      <TrialButtons place="suite" />
    </PageIntro>
    <Section tone="white">
      <Heading {...floor} />
      <SuiteFloor suite={suite} />
    </Section>
    <Section>
      <Heading {...day} />
      <DayLine moments={DAYS[story]} />
    </Section>
    <Section tone="white">
      <Heading title="And in every room" text="These three come with your account, whichever suite you use." />
      <Everywhere />
    </Section>
    <Section>
      <Explain id={suite} page={meta} />
      <FaqList items={SUITE_FAQS[story]} />
    </Section>
    <CtaBand />
  </>
);
