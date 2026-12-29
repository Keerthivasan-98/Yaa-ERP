import { Reveal } from '@/components/motion/Reveal';
import { IndexCards } from '@/components/resources/IndexCards';
import { TermPair } from '@/components/resources/TermPair';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Finder } from '@/components/ui/Finder';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { GLOSSARY, GLOSSARY_EXAMPLES, GLOSSARY_PLACES, MIXED_UP, termId } from '@/content/pages';
import { GLOSSARY_FAQS } from '@/content/search';
import { pageMeta, SITE } from '@/lib/site';
import { LIST } from '@/lib/styles';

export const metadata = pageMeta(
  'GST and Billing Terms Explained',
  'Plain definitions of GSTIN, CGST, SGST, IGST, HSN, input tax credit, place of supply, proforma invoice, delivery challan and other billing terms.',
  '/glossary',
);

export default function Page() {
  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'GST and billing terms' }]}
        heading="GST and billing terms,"
        marked="in plain words."
        answer="Short definitions of words you’ll see on invoices, returns and reports. This is general information, not tax advice."
        visual={
          <Finder
            tool="find-a-term"
            label="Which word is on your bill?"
            tries={['HSN', 'ITC', 'Place of supply', 'FEFO', 'MRP']}
            items={GLOSSARY.map(([name, text]) => ({ name, text }))}
          />
        }
      />
      <Section tone="white">
        <Heading title="Words that get mixed up" text="Six pairs, and the quickest way to tell them apart." />
        <Reveal
          component="ul"
          sx={{
            ...LIST,
            display: 'grid',
            gridTemplateColumns: { md: '1fr 1fr', xl: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {MIXED_UP.map((m) => (
            <TermPair key={m.name} {...m} />
          ))}
        </Reveal>
      </Section>
      <Section>
        <Heading
          title="Every term, A to Z"
          text="Each card has an example from a shop. Pick a place, and its cards come to the front."
        />
        <IndexCards
          places={GLOSSARY_PLACES.map((p) => p.name)}
          cards={GLOSSARY.map(([term, text]) => ({
            id: termId(term),
            term,
            text,
            example: GLOSSARY_EXAMPLES[term],
            place: GLOSSARY_PLACES.findIndex((p) => p.terms.includes(term)),
          }))}
        />
      </Section>
      <Section tone="white">
        <FaqList items={GLOSSARY_FAQS} />
      </Section>
      <CtaBand />
      <JsonLd
        data={{
          '@type': 'DefinedTermSet',
          name: 'GST and billing terms',
          hasDefinedTerm: GLOSSARY.map(([name, description]) => ({
            '@type': 'DefinedTerm',
            name,
            description,
            url: `${SITE.url}/glossary#${termId(name)}`,
          })),
        }}
      />
    </>
  );
}
