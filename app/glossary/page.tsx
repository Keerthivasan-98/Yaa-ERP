import Box from '@mui/material/Box';
import { Finder } from '@/components/Finder';
import { IndexCards } from '@/components/IndexCards';
import { TextLink } from '@/components/links';
import { Reveal } from '@/components/motion';
import { CtaBand, Heading, JsonLd, PageIntro, Section } from '@/components/ui';
import { GLOSSARY, GLOSSARY_EXAMPLES, GLOSSARY_PLACES, MIXED_UP, termId } from '@/content/pages';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta('GST and Billing Terms Explained', 'Plain definitions of GSTIN, CGST, SGST, IGST, HSN, input tax credit, place of supply, proforma invoice, delivery challan and other billing terms.', '/glossary');

const HALVES = { display: 'grid', gridTemplateColumns: '1fr 1fr', '& > span:first-of-type': { pl: { xs: 2, sm: 3 }, pr: { xs: 3.5, sm: 4 } }, '& > span:last-of-type': { pl: { xs: 3.5, sm: 4 }, pr: { xs: 2, sm: 3 } } };
/** Two terms side by side, with the difference in one line under them. */
const Pair = ({ a, b, tell, name, href }: (typeof MIXED_UP)[number]) => (
  <Box component="li" sx={{ display: 'flex', flexDirection: 'column', border: '1px solid #cfd8dc', borderRadius: '6px', overflow: 'hidden' }}>
    <Box sx={{ position: 'relative', py: 3, background: 'linear-gradient(90deg, #153a4c 50%, #dce6ea 50%)' }}>
      <Box component="h3" sx={{ ...HALVES, m: 0, color: 'primary.main', fontWeight: 800, fontSize: 'clamp(1.1rem, 1rem + 0.5vw, 1.45rem)', lineHeight: 1.25, letterSpacing: '-0.01em' }}>
        <Box component="span" sx={{ color: '#fff' }}>{a[0]}</Box>{' '}
        <Box component="b" sx={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', display: 'grid', placeItems: 'center', width: '2.25rem', height: '2.25rem', borderRadius: '50%', bgcolor: 'secondary.main', fontSize: '0.92rem', letterSpacing: 0 }}>or</Box>{' '}
        <span>{b[0]}</span>
      </Box>
      <Box component="p" sx={{ ...HALVES, m: 0, mt: 0.75 }}><Box component="span" sx={{ color: '#b7c9d2' }}>{a[1]}</Box><Box component="span" sx={{ color: '#3f525c' }}>{b[1]}</Box></Box>
    </Box>
    <Box sx={{ flex: 1, px: { xs: 2, sm: 3 }, pt: 2, pb: 1.5 }}><Box>{tell}</Box><TextLink href={href} sx={{ display: 'inline-block', mt: 0.75, py: 0.75, fontWeight: 700 }}>{name}</TextLink></Box>
  </Box>
);

export default function Page() {
  return (
    <>
      <PageIntro tool trail={[{ name: 'Resources', href: '/resources' }, { name: 'GST and billing terms' }]} heading="GST and billing terms," marked="in plain words." answer="Short definitions of words you’ll see on invoices, returns and reports. This is general information, not tax advice." visual={<Finder tool="find-a-term" label="Which word is on your bill?" tries={['HSN', 'ITC', 'Place of supply', 'FEFO', 'MRP']} items={GLOSSARY.map(([name, text]) => ({ name, text }))} />} />
      <Section tone="white">
        <Heading title="Words that get mixed up" text="Six pairs, and the quickest way to tell them apart." />
        <Reveal component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { md: '1fr 1fr', xl: 'repeat(3, 1fr)' }, gap: 2 }}>{MIXED_UP.map((m) => <Pair key={m.name} {...m} />)}</Reveal>
      </Section>
      <Section>
        <Heading title="Every term, A to Z" text="Each card has an example from a shop. Pick a place, and its cards come to the front." />
        <IndexCards places={GLOSSARY_PLACES.map((p) => p.name)} cards={GLOSSARY.map(([term, text]) => ({ id: termId(term), term, text, example: GLOSSARY_EXAMPLES[term], place: GLOSSARY_PLACES.findIndex((p) => p.terms.includes(term)) }))} />
      </Section>
      <CtaBand />
      <JsonLd data={{ '@type': 'DefinedTermSet', name: 'GST and billing terms', hasDefinedTerm: GLOSSARY.map(([name, description]) => ({ '@type': 'DefinedTerm', name, description, url: `${SITE.url}/glossary#${termId(name)}` })) }} />
    </>
  );
}
