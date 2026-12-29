import { GuideCard } from '@/components/guides/GuideCard';
import { Reveal } from '@/components/motion/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { Heading } from '@/components/ui/Heading';
import { TextLink } from '@/components/ui/links';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Sheet } from '@/components/ui/Sheet';
import { PAPERS, POSTS } from '@/content/pages';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'GST, Billing and Stock Guides',
  'Short, practical guides for Indian businesses on GST invoices, GSTR-1 and GSTR-3B, delivery challans, expiry tracking and getting paid on time.',
  '/blog',
);

/** The first guide is the wide card at the top. */
const [LEAD, ...REST] = [...POSTS].sort(
  (a, b) => Number(b.slug === 'cgst-sgst-or-igst') - Number(a.slug === 'cgst-sgst-or-igst'),
);

export default function Page() {
  return (
    <>
      <PageIntro
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Guides' }]}
        heading="Short reads for"
        marked="real shop problems."
        answer="Practical answers to things that come up when you sell, bill, stock and collect. Each guide starts with the answer."
        visual={
          <Reveal component="figure" sx={{ m: 0 }}>
            <Sheet
              title="One sale, five papers"
              rows={PAPERS.map(([name, when, href]) => [
                <TextLink key={href} href={href} color="inherit" sx={{ display: 'inline-block', py: 0.25 }}>
                  {name}
                </TextLink>,
                when,
              ])}
              gold={3}
            />
          </Reveal>
        }
      />
      <Section tone="white">
        <Heading title="The answer is on the card" text="Open a guide for the example and the traps." />
        <Reveal
          sx={{
            display: 'grid',
            gridTemplateColumns: { sm: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
            gap: 2,
            '& > :first-of-type': { gridColumn: { sm: '1 / -1' } },
          }}
        >
          <GuideCard post={LEAD} lead level="h3" />
          {REST.map((p) => (
            <GuideCard key={p.slug} post={p} level="h3" />
          ))}
        </Reveal>
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          '@type': 'Blog',
          '@id': `${SITE.url}/blog#blog`,
          name: 'GST, billing and stock guides',
          url: `${SITE.url}/blog`,
          inLanguage: 'en-IN',
          publisher: { '@id': `${SITE.url}/#org` },
          blogPost: POSTS.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            url: `${SITE.url}/blog/${p.slug}`,
          })),
        }}
      />
    </>
  );
}
