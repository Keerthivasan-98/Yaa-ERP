import { ProblemPicker } from '@/components/resources/ProblemPicker';
import { ResourceTiles } from '@/components/resources/ResourceTiles';
import { ToolCards } from '@/components/resources/ToolCards';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { RESOURCES } from '@/content/nav';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Free Tools, Templates and GST Help',
  'Free calculators, WhatsApp message templates, checklists and GST help for Indian shops and service firms. Start with the problem you have today.',
  '/resources',
);

export default function Page() {
  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Resources' }]}
        heading="Start with the problem,"
        marked="not the menu."
        answer="Pick what’s bothering you today. Each answer has something to do now, something for this week and a way to fix it for good. The tools, messages and checklists are free. You don’t need an account, and what you type stays in your browser."
        visual={<ProblemPicker />}
      />
      <Section tone="white">
        <Heading
          title="Six tools for the counter"
          text="Open one, type two or three numbers and get the answer. They work on a phone."
        />
        <ToolCards />
      </Section>
      <Section>
        <Heading title="Everything in one place" />
        <ResourceTiles />
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          '@type': 'CollectionPage',
          '@id': `${SITE.url}/resources#page`,
          name: 'Resources',
          url: `${SITE.url}/resources`,
          inLanguage: 'en-IN',
          isPartOf: { '@id': `${SITE.url}/#site` },
          hasPart: RESOURCES.flatMap((g) => g.items).map((r) => ({
            '@type': 'WebPage',
            name: r.name,
            description: r.note,
            url: SITE.url + r.href,
          })),
        }}
      />
    </>
  );
}
