import { notFound } from 'next/navigation';
import { Proofs } from '@/components/Proofs';
import { withPictures } from '@/components/shots';
import { Handover, Swaps } from '@/components/story';
import { TradePicture } from '@/components/trades';
import { CtaBand, FaqList, Heading, PageIntro, Section, TrialButtons } from '@/components/ui';
import { INDUSTRIES } from '@/content/pages';
import { INDUSTRY_PROOFS } from '@/content/proofs';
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
      <PageIntro trail={[{ name: i.name }]} heading={i.heading} marked={i.marked} answer={i.answer} visual={<TradePicture trade={i.slug} />}><TrialButtons place="industry" /></PageIntro>
      <Section tone="white">
        <Heading title="Built around how you work" text="Pick what matters to you and see it work." />
        <Proofs items={withPictures(i.needs.map(([title, text]) => ({ title, text })), INDUSTRY_PROOFS[i.slug])} />
      </Section>
      <Section><Heading title="What changes in your day" /><Swaps rows={i.swaps} /></Section>
      <Section tone="white"><Heading title="The parts you’ll use most" /><Handover slug={i.slug} /></Section>
      <Section><FaqList items={i.faqs} /></Section>
      <CtaBand />
    </>
  );
}
