import { notFound } from 'next/navigation';
import { withPictures } from '@/components/illustrations/Picture';
import { Handover } from '@/components/modules/Handover';
import { Proofs } from '@/components/modules/Proofs';
import { Swaps } from '@/components/modules/Swaps';
import { Explain } from '@/components/seo/Explain';
import { TradePicture } from '@/components/trades/TradePicture';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { TrialButtons } from '@/components/ui/TrialButtons';
import { INDUSTRIES } from '@/content/pages';
import { INDUSTRY_PROOFS } from '@/content/proofs';
import { TRADE_FAQS } from '@/content/search';
import { pageMeta } from '@/lib/site';

type Props = { params: Promise<{ industry: string }> };

const find = async ({ params }: Props) => {
  const { industry } = await params;
  return INDUSTRIES.find((i) => i.slug === industry);
};

export const dynamicParams = false;

export const generateStaticParams = () => INDUSTRIES.map((i) => ({ industry: i.slug }));

export async function generateMetadata(props: Props) {
  const i = await find(props);
  return i ? pageMeta(i.metaTitle, i.metaDescription, `/industries/${i.slug}`) : {};
}

export default async function Page(props: Props) {
  const i = await find(props);
  if (!i) notFound();
  return (
    <>
      <PageIntro
        trail={[{ name: i.name }]}
        heading={i.heading}
        marked={i.marked}
        answer={i.answer}
        visual={<TradePicture trade={i.slug} />}
      >
        <TrialButtons place="industry" />
      </PageIntro>
      <Section tone="white">
        <Heading title="Built around how you work" text="Pick what matters to you and see it work." />
        <Proofs
          items={withPictures(
            i.needs.map(([title, text]) => ({ title, text })),
            INDUSTRY_PROOFS[i.slug],
          )}
        />
      </Section>
      <Section>
        <Heading title="What changes in your day" />
        <Swaps rows={i.swaps} />
      </Section>
      <Section tone="white">
        <Heading title="The parts you’ll use most" />
        <Handover slug={i.slug} />
      </Section>
      <Section>
        <Explain id={i.slug} page={[i.metaTitle, i.metaDescription, `/industries/${i.slug}`]} />
        <FaqList items={[...i.faqs, ...TRADE_FAQS[i.slug]]} />
      </Section>
      <CtaBand />
    </>
  );
}
