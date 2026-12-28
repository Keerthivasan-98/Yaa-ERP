import ArrowForward from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Fragment, type ReactNode, ViewTransition } from 'react';
import type { Faq } from '@/content/modules';
import { SITE, TRIAL_URL } from '@/lib/site';
import { title as tidy, whole } from '@/lib/text';
import { FaqItem } from './FaqItem';
import { SlugIcon } from './icons';
import { ButtonLink, TextLink } from './links';
import { Reveal } from './motion';
import { YourBill } from './YourBill';

/** A heading whose words arrive one after another. The gold block, the same mark the app and the logo use, then runs in behind the last ones. `.unit` holds those words together; when they need two lines, each line gets its own block. */
export const Headline = ({ text, marked }: { text: string; marked?: string }) => {
  const words = (part: string, from: number) => tidy(part).split(' ').map((word, i) => <Fragment key={i}>{i ? ' ' : ''}<span className="word" style={{ '--i': from + i } as object}>{word}</span></Fragment>);
  const count = text.split(' ').length;
  return <>{words(text, 0)}{marked ? <> <span className="unit"><Box component="mark" className="gold" style={{ '--i': count } as object} sx={{ color: 'primary.main', px: '0.18em', pb: '0.06em', whiteSpace: { sm: 'nowrap' } }}>{words(marked, count)}</Box></span></> : null}</>;
};

/** A page heading that shares the width with a picture or a form. From 900px its column is narrow, so it starts smaller there. It is never a whole line wide, so it breaks in the same place before and after the font arrives. */
export const H1_BESIDE = { maxWidth: '12.2em', fontSize: { xs: 'clamp(1.85rem, 1.1rem + 2.5vw, 4rem)', md: 'clamp(1.9rem, 3.9vw - 0.13rem, 4rem)' }, textWrap: 'balance', '& mark': { whiteSpace: 'normal' }, '& .unit': { display: { sm: 'inline-block' } } } as const;

/** `--tint` is the colour for quiet panels: white on the grey page, pale blue on white, so they show on both. */
export const Section = ({ children, tone = 'page', id, narrow }: { children: ReactNode; tone?: 'page' | 'white' | 'ink'; id?: string; narrow?: boolean }) => (
  <Box component="section" id={id} sx={{ '--tint': tone === 'white' ? '#e9eff2' : '#fff', py: { xs: 7, md: 11 }, bgcolor: tone === 'white' ? 'background.paper' : tone === 'ink' ? 'primary.main' : 'transparent', color: tone === 'ink' ? '#fff' : 'text.primary' }}>
    <Container maxWidth={narrow ? 'md' : false}>{children}</Container>
  </Box>
);

export const Heading = ({ title, text, onInk }: { title: ReactNode; text?: ReactNode; onInk?: boolean }) => (
  <Box sx={{ maxWidth: '48rem', mb: { xs: 4, md: 6 } }}>
    <Typography variant="h2" sx={{ textWrap: 'balance' }}>{typeof title === 'string' ? tidy(title) : title}</Typography>
    {text ? <Typography sx={{ mt: 2, color: onInk ? '#b7c9d2' : 'text.secondary' }}>{text}</Typography> : null}
  </Box>
);

/** `more` is the second button. The features page needs its own, because the usual one leads there. */
export const TrialButtons = ({ place, onInk, more = { name: 'See all features', href: '/features' } }: { place: string; onInk?: boolean; more?: { name: string; href: string } }) => (
  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, '& > *': { flex: { xs: '1 1 auto', sm: '0 0 auto' } } }}>
    <ButtonLink href={TRIAL_URL} event="start_trial_click" place={place} variant="contained" color={onInk ? 'secondary' : 'primary'} size="large" endIcon={<ArrowForward />}>Start 7-day free trial</ButtonLink>
    {TRIAL_URL === '/demo' ? null : <ButtonLink href="/demo" event="book_demo_click" place={place} variant="outlined" color="inherit" size="large">Book a demo</ButtonLink>}
    {TRIAL_URL === '/demo' ? <ButtonLink href={more.href} place={place} variant="outlined" color="inherit" size="large">{more.name}</ButtonLink> : null}
  </Box>
);

/** Large phones held sideways, and tablets */
const TABLET = '@media (min-width: 700px) and (max-width: 899.95px)';
/** The last thing on every page: a bill that comes out of the edge of the band, waiting for the visitor’s name. */
export const CtaBand = ({ title = 'Make your next bill here.', text = 'Add your firm, bill a real sale and see how it feels. The trial is free for 7 days.', more }: { title?: string; text?: string; more?: { name: string; href: string } }) => (
  <Section tone="ink">
    <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1.2fr 1fr' }, columnGap: { md: 6, lg: 10 }, rowGap: 5, alignItems: 'center', '& > *': { minWidth: 0 }, [TABLET]: { gridTemplateColumns: '1fr 1fr', columnGap: 4 } }}>
      <Box>
        <Typography variant="h2" sx={{ fontSize: 'clamp(1.9rem, 1.2rem + 2.6vw, 4rem)', textWrap: 'balance' }}>{tidy(title)}</Typography>
        <Typography sx={{ mt: 2, mb: 4, color: '#b7c9d2', maxWidth: '36rem' }}>{text}</Typography>
        <TrialButtons place="cta_band" onInk more={more} />
      </Box>
      <Reveal sx={{ mt: { md: -11 }, alignSelf: 'start', justifySelf: { md: 'end' }, width: '100%', maxWidth: { sm: '30rem', xl: '34rem' }, [TABLET]: { mt: -7 } }}><YourBill /></Reveal>
    </Box>
  </Section>
);

export const Breadcrumbs = ({ trail }: { trail: { name: string; href?: string }[] }) => {
  const all = [{ name: 'Home', href: '/' as string | undefined }, ...trail];
  return (
    <>
      <Box component="nav" aria-label="Breadcrumb" sx={{ mb: 2.25 }}>
        <Box component="ol" sx={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1, m: 0, p: 0, fontSize: '0.9rem', color: 'text.secondary' }}>
          {all.map((c, i) => (
            <Box component="li" key={c.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {i > 0 ? <span aria-hidden>/</span> : null}
              {c.href ? <TextLink href={c.href} color="inherit" underline="hover" sx={{ display: 'inline-block', py: 0.75 }}>{c.name}</TextLink> : <span aria-current="page">{c.name}</span>}
            </Box>
          ))}
        </Box>
      </Box>
      <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.href ? { item: SITE.url + c.href } : {}) })) }} />
    </>
  );
};

/** The icon of a module. It travels from the card that was clicked to the top of the page that opens. */
export const ModuleIcon = ({ slug, size }: { slug: string; size?: string }) => <ViewTransition name={`icon-${slug}`} share="travel" default="none"><SlugIcon slug={slug} size={size} /></ViewTransition>;

/** Top of every inner page. With `visual`, a product picture fills the right half on wide screens. `tool` gives a form the wider half, and keeps the words in view while the form is scrolled or changes height. `icon` is the slug of a module. `tall` puts a few short words under each other, large. */
export const PageIntro = ({ trail, heading, marked, answer, children, visual, tool, icon, tall }: { trail: { name: string; href?: string }[]; heading: string; marked?: string; answer: ReactNode; children?: ReactNode; visual?: ReactNode; tool?: boolean; icon?: string; tall?: boolean }) => {
  const words = (
    <Box sx={tool ? { position: { md: 'sticky' }, top: '6.5rem' } : undefined}>
      {icon ? <Box sx={{ mb: 2.5 }}><ModuleIcon slug={icon} size="2.1rem" /></Box> : null}
      <Typography variant="h1" sx={tall ? { fontSize: 'clamp(3.2rem, 1.4rem + 7.2vw, 9rem)', lineHeight: 1, '& > .word': { display: 'block' }, '& .unit': { display: 'block', mt: '0.06em' } } : visual ? H1_BESIDE : { maxWidth: '62rem', textWrap: 'balance' }}><Headline text={heading} marked={marked} /></Typography>
      <Typography sx={{ mt: 3, maxWidth: '46rem', fontSize: { xs: '1.05rem', sm: '1.13rem', xl: '1.2rem' }, color: 'text.secondary' }}>{typeof answer === 'string' ? whole(answer) : answer}</Typography>
      {children ? <Box sx={{ mt: 4 }}>{children}</Box> : null}
    </Box>
  );
  return (
    <Box sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 6, md: 9 } }}>
      <Container>
        <Breadcrumbs trail={trail} />
        {visual ? <Box sx={{ display: 'grid', gridTemplateColumns: { md: tool ? '1fr 1fr' : '1.15fr 1fr', lg: tool ? '1fr 1.35fr' : undefined }, gap: { xs: 5, md: 6, lg: tool ? 6 : 9 }, alignItems: tool ? 'start' : { xs: 'start', lg: 'center' }, '& > *': { minWidth: 0 } }}>{words}{visual}</Box> : words}
      </Container>
    </Box>
  );
};

/** FAQPage data for search engines. Use it once per page. */
export const FaqJsonLd = ({ items }: { items: Faq[] }) => (
  <JsonLd data={{ '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
);

/** Set `schema={false}` when a page has several lists, and add one FaqJsonLd for all of them. */
export const FaqList = ({ items, title = 'Common questions', schema = true, note }: { items: Faq[]; title?: string; schema?: boolean; note?: string }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 2fr' }, gap: { xs: 2, md: 6 } }}>
    <Box sx={{ position: { md: 'sticky' }, top: '6.5rem', alignSelf: 'start' }}>
      <Typography variant="h2">{title}</Typography>
      <Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: '24rem' }}>{note ?? <>Can’t find yours? <TextLink href="/contact">Ask us</TextLink>, and we’ll tell you plainly, even when the answer is no.</>}</Typography>
    </Box>
    <Box>
      {items.map((f, i) => <FaqItem key={f.q} {...f} open={!i} />)}
    </Box>
    {schema ? <FaqJsonLd items={items} /> : null}
  </Box>
);

export const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
);
