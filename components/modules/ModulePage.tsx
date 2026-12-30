import Typography from '@mui/material/Typography';
import { withPictures } from '@/components/illustrations/Picture';
import { ProductVisual } from '@/components/illustrations/ProductVisual';
import { Explain } from '@/components/seo/Explain';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { HowTo } from '@/components/ui/HowTo';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { type ModuleContent, modulePath, SUITES } from '@/content/modules';
import { REPORT_COUNT } from '@/content/reports';
import { MODULE_PROOFS } from '@/content/proofs';
import { UPDATED, updatedLabel } from '@/lib/site';
import { AskCopilot } from './AskCopilot';
import { Example } from './Example';
import { Handover } from './Handover';
import { Proofs } from './Proofs';
import { Shelf } from './Shelf';
import { Swaps } from './Swaps';

export const ModulePage = ({ m }: { m: ModuleContent }) => {
  const suite = SUITES[m.suite];
  // The reports page has one section more, so its white and grey sections trade places from there on.
  const more = m.slug === 'reports';
  const [a, b] = more ? (['white', 'page'] as const) : (['page', 'white'] as const);
  return (
    <>
      <PageIntro
        trail={[
          m.suite === 'platform' ? { name: 'Features', href: '/features' } : { name: suite.name, href: suite.path },
          { name: m.name },
        ]}
        icon={m.slug}
        heading={m.heading}
        marked={m.marked}
        answer={m.answer}
        visual={<ProductVisual kind={m.visual} />}
      >
        <TrialButtons place="module" />
      </PageIntro>
      <Section tone="white">
        <Heading title={m.benefit} text="Pick a point and see it work." />
        <Proofs items={withPictures(m.points, MODULE_PROOFS[m.slug])} />
      </Section>
      {more ? (
        <Section>
          <Heading
            title={`What’s in the ${REPORT_COUNT}`}
            text="Eight binders, each built around a question you already ask. Pull one out."
          />
          <Shelf />
        </Section>
      ) : null}
      <Section tone={a}>
        <Heading title="The same job, before and after" />
        <Swaps rows={m.swaps} />
      </Section>
      <Section tone={b}>
        <HowTo {...m.howTo} />
      </Section>
      <Section tone={a}>
        <Example {...m.example} />
      </Section>
      {m.ask ? (
        <Section tone="ink">
          <AskCopilot questions={m.ask} />
        </Section>
      ) : null}
      <Section tone={m.ask ? 'page' : b}>
        <Explain id={m.slug} page={[m.metaTitle, m.metaDescription, modulePath(m)]} />
        <FaqList items={m.faqs} />
      </Section>
      <Section tone={m.ask ? 'white' : a}>
        <Heading title={m.suite === 'platform' ? 'Goes well with' : 'Enter it here. It’s there too.'} />
        <Handover slug={m.slug} here={m} />
        <Typography variant="body2" sx={{ mt: 4, color: 'text.secondary' }}>
          Page updated <time dateTime={UPDATED}>{updatedLabel}</time>
        </Typography>
      </Section>
      <CtaBand />
    </>
  );
};
