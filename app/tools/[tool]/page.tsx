import Check from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { JsonLd } from '@/components/seo/JsonLd';
import { FORMS } from '@/components/tools/forms';
import { PriceTags } from '@/components/tools/PriceTags';
import { Sums } from '@/components/tools/Sums';
import { TABLES } from '@/components/tools/tables';
import { WorkedSlip } from '@/components/tools/WorkedSlip';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Signs } from '@/components/ui/Signs';
import { TapedNotes } from '@/components/ui/TapedNotes';
import { findModule, modulePath } from '@/content/modules';
import { POSTS } from '@/content/pages';
import { findTool, toolPath, TOOLS } from '@/content/tools';
import { pageMeta, SITE } from '@/lib/site';
import { LIST } from '@/lib/styles';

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
    <Box
      key="rule"
      sx={{
        display: 'grid',
        gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1fr)' },
        gap: { xs: 5, md: 6, lg: 10 },
        alignItems: 'center',
      }}
    >
      <Box>
        <Typography variant="h2" sx={{ textWrap: 'balance', mb: 3 }}>
          {t.rule.title}
        </Typography>
        <Sums lines={t.rule.lines} />
      </Box>
      <WorkedSlip {...t.example} />
    </Box>,
    <Box
      key="trap"
      sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1.2fr' }, gap: { xs: 4, md: 8 }, alignItems: 'center' }}
    >
      <Box>
        <Typography variant="h2" sx={{ textWrap: 'balance' }}>
          {t.trap.title}
        </Typography>
        <Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: '40rem' }}>{t.trap.text}</Typography>
      </Box>
      <PriceTags {...t.trap} />
    </Box>,
    ...(table
      ? [
          <Box key="table">
            <Heading title={table.title} text={table.text} />
            {table.body}
          </Box>,
        ]
      : []),
    <Box key="tips">
      <Heading title={t.tips.title} />
      <TapedNotes items={t.tips.items} />
    </Box>,
    <FaqList key="faqs" items={t.faqs} />,
    <Box key="next">
      <Heading title="Where to go from here" />
      <Signs
        items={[
          { kind: 'In YAA ERP', name: module.name, text: module.summary, href: modulePath(module) },
          { kind: 'Guide', name: guide.title, text: guide.description, href: `/blog/${guide.slug}` },
          { kind: 'Another free tool', name: next.name, text: next.summary, href: toolPath(next.slug) },
        ]}
      />
    </Box>,
  ];

  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Free tools', href: '/tools' }, { name: t.name }]}
        heading={t.heading}
        marked={t.marked}
        answer={t.answer}
        visual={<Form />}
      >
        <Box
          component="ul"
          sx={{
            ...LIST,
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 3,
            rowGap: 1,
            fontWeight: 600,
          }}
        >
          {['Free, no sign-up', 'Stays in your browser'].map((point) => (
            <Box component="li" key={point} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Check aria-hidden sx={{ color: 'success.main', fontSize: '1.25rem' }} />
              {point}
            </Box>
          ))}
        </Box>
      </PageIntro>
      {sections.map((s, i) => (
        <Section key={i} tone={i % 2 ? 'page' : 'white'}>
          {s}
        </Section>
      ))}
      <CtaBand
        title="Let the bill do the sum."
        text="YAA ERP works these out from your own bills, stock and cash. The trial is free for 7 days."
      />
      <JsonLd
        data={{
          '@type': 'WebApplication',
          name: t.name,
          url: SITE.url + toolPath(t.slug),
          description: t.metaDescription,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript',
          inLanguage: 'en-IN',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
          publisher: { '@id': `${SITE.url}/#org` },
        }}
      />
    </>
  );
}
