import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { notFound } from 'next/navigation';
import { GuideCard } from '@/components/guides/GuideCard';
import { ShortAnswer } from '@/components/guides/ShortAnswer';
import { Reveal } from '@/components/motion/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { TextLink } from '@/components/ui/links';
import { Section } from '@/components/ui/Section';
import { Signs } from '@/components/ui/Signs';
import { restOf } from '@/content/guides';
import { findModule, modulePath } from '@/content/modules';
import { POSTS, termId } from '@/content/pages';
import { GUIDE_FAQS } from '@/content/search';
import { longDate } from '@/lib/dates';
import { pageMeta, SITE, UPDATED, updatedLabel } from '@/lib/site';
import { title, whole } from '@/lib/text';
import s from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return POSTS.find((p) => p.slug === slug);
};

export const dynamicParams = false;

export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata(props: Props) {
  const p = await find(props);
  return p ? pageMeta(p.title, p.description, `/blog/${p.slug}`) : {};
}

export default async function Page(props: Props) {
  const p = await find(props);
  if (!p) notFound();
  const related = findModule(p.related);
  const rest = restOf(p);
  /** The three that follow this one in the list, starting again at the top. */
  const at = POSTS.indexOf(p);
  const next = [1, 2, 3].map((n) => POSTS[(at + n) % POSTS.length]);
  return (
    <>
      <div aria-hidden className={s.read} />
      <Container sx={{ pt: { xs: 4, md: 5 } }}>
        <Breadcrumbs
          trail={[{ name: 'Resources', href: '/resources' }, { name: 'Guides', href: '/blog' }, { name: p.title }]}
        />
        <Typography variant="h1" sx={{ maxWidth: '62rem', textWrap: 'balance' }}>
          {title(p.title)}
        </Typography>
        <Typography sx={{ mt: 2, mb: { xs: 3.5, md: 5 }, color: 'text.secondary' }}>
          By {SITE.company}, <time dateTime={p.date}>{longDate(p.date)}</time>. Updated{' '}
          <time dateTime={UPDATED}>{updatedLabel}</time>
        </Typography>
        <ShortAnswer post={p} />
        <div className={s.page}>
          <nav className={s.contents} aria-label="In this guide">
            <b>In this guide</b>
            <ol>
              {rest.map((x) => (
                <li key={x.h}>
                  <TextLink href={`#${termId(x.h)}`} color="inherit">
                    {whole(x.h)}
                  </TextLink>
                </li>
              ))}
            </ol>
          </nav>
          <article className={s.article}>
            {rest.map((x) => (
              <section key={x.h} id={termId(x.h)} className={x.h === 'An example' ? s.example : undefined}>
                <h2>{whole(x.h)}</h2>
                {x.p.map((text) => (
                  <p key={text}>{whole(text)}</p>
                ))}
              </section>
            ))}
            <p className={s.notice}>
              This is general information, not tax advice. GST rules change, so check with your accountant.
            </p>
          </article>
          <aside className={s.aside}>
            <Typography variant="h2" sx={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.75vw, 2rem)', mb: 2 }}>
              Now do it
            </Typography>
            <Signs
              stack
              items={[
                { kind: 'Free', name: p.now[0], text: p.now[1], href: p.now[2] },
                { kind: 'In YAA ERP', name: related.name, text: related.summary, href: modulePath(related) },
              ]}
            />
          </aside>
        </div>
      </Container>
      <Section tone="white">
        <FaqList title="People also ask" items={GUIDE_FAQS[p.slug]} />
      </Section>
      <Section>
        <Heading title="Read next" />
        <Reveal sx={{ display: 'grid', gridTemplateColumns: { md: 'repeat(3, minmax(0, 1fr))' }, gap: 2 }}>
          {next.map((x) => (
            <GuideCard key={x.slug} post={x} level="h3" />
          ))}
        </Reveal>
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          '@type': 'Article',
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: UPDATED,
          inLanguage: 'en-IN',
          mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
          author: { '@type': 'Organization', name: SITE.company },
          publisher: { '@id': `${SITE.url}/#org` },
        }}
      />
    </>
  );
}
