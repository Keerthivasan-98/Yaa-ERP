import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CarbonCopies, Signs } from '@/components/desk';
import { TextLink } from '@/components/links';
import { SampleInvoice } from '@/components/SampleInvoice';
import { InvoiceRules } from '@/components/tools/InvoiceRules';
import { NumberBoxes } from '@/components/tools/NumberBoxes';
import { TurnoverLine } from '@/components/tools/TurnoverLine';
import { CtaBand, FaqList, Heading, JsonLd, PageIntro, Section } from '@/components/ui';
import { INVOICE_CHECKED, INVOICE_FAQS, INVOICE_PARTS, INVOICE_SOURCES, NUMBER_SAMPLES } from '@/content/resources';
import { pageMeta, SITE } from '@/lib/site';
import { whole } from '@/lib/text';

const title = 'GST Invoice Format: What to Write';
const description = 'See a sample GST tax invoice with all 16 parts marked and explained: numbering, HSN digits, place of supply, copies, signature and e-invoice rules.';
export const metadata = pageMeta(title, description, '/gst-invoice-format');

const COPIES = [
  { mark: 'Original for recipient', who: 'The buyer keeps it. They need it to claim input tax credit.', when: 'Goods and services' },
  { mark: 'Duplicate for transporter', who: 'It travels with the goods. For services there’s no transporter, so the duplicate is marked for the supplier.', when: 'Goods' },
  { mark: 'Triplicate for supplier', who: 'You keep it with your records.', when: 'Goods' },
];

export default function Page() {
  const checked = new Date(INVOICE_CHECKED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <>
      <PageIntro tool trail={[{ name: 'Resources', href: '/resources' }, { name: 'GST invoice format' }]} heading="A GST invoice," marked="part by part." answer="A GST tax invoice shows the seller’s name, address and GSTIN, a number of up to 16 characters, the date, the buyer’s details, HSN codes, quantity, taxable value, tax rate and amount, and a signature. Sales to another state also name the place of supply. Answer the questions to see what yours needs." visual={<InvoiceRules />}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>Checked against the CGST Rules on <time dateTime={INVOICE_CHECKED}>{checked}</time>. This is general information, not tax advice.</Typography>
      </PageIntro>

      <Section tone="white">
        <Heading title="Hold your own invoice next to this one" text="Tap a number on the sample to jump to what it means." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { lg: '1.2fr 1fr' }, gap: { xs: 4, lg: 5 }, alignItems: 'start', '& > *': { minWidth: 0 } }}>
          <Box sx={{ position: { lg: 'sticky' }, top: '5.5rem', '@media (max-height: 760px)': { position: 'static' } }}><SampleInvoice /></Box>
          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr', lg: '1fr', xl: '1fr 1fr' }, columnGap: 4 }}>
            {INVOICE_PARTS.map((p, i) => (
              <Box component="li" key={p.title} id={`part-${i + 1}`} className="part" sx={{ scrollMarginTop: '6rem', display: 'flex', gap: 1.5, py: 1.5, px: 1, borderTop: '1px solid #dddddd', transition: 'background-color 0.4s' }}>
                <Box aria-hidden sx={{ display: 'grid', placeItems: 'center', flexShrink: 0, width: '1.75rem', height: '1.75rem', borderRadius: '50%', bgcolor: 'primary.main', color: '#fff', fontWeight: 800, fontSize: '0.9rem' }}>{i + 1}</Box>
                <Box><Typography component="h3" variant="h3" sx={{ fontSize: '1.08rem' }}>{p.title}</Typography><Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>{whole(p.text)}</Typography></Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Section>

      <Section>
        <Heading title="Sixteen characters, slashes included" text="An invoice number can use letters, numbers, hyphens and slashes. It can’t repeat within a financial year, and you can run a separate series for each branch. Try yours." />
        <NumberBoxes samples={NUMBER_SAMPLES} />
      </Section>

      <Section tone="white">
        <Heading title="Who gets which copy" text="Three copies for goods, two for services. Each one says whose it is." />
        <CarbonCopies copies={COPIES} />
      </Section>

      <Section tone="ink">
        <TurnoverLine
          heading={<Typography variant="h2" sx={{ textWrap: 'balance' }}>Has your turnover ever crossed ₹5 crore?</Typography>}
          under={<>
            <h3>An ordinary tax invoice is enough</h3>
            <p>No IRN and no QR code from the government. The sample at the top of this page has everything you need.</p>
            <p>{whole('Look again when each financial year ends. One year above ₹5 crore brings in e-invoices from the next year, and they stay even if sales fall later.')}</p>
            <p>Count every branch and every state under your PAN, without the GST.</p>
            <p>YAA ERP makes this kind of invoice.</p>
          </>}
          over={<>
            <h3>{whole('Bills to registered buyers need an e-invoice')}</h3>
            <p>They go through the <TextLink href="https://einvoice1.gst.gov.in/">{whole('government’s e-invoice system')}</TextLink>, which returns an IRN and a QR code. Without them, the bill doesn’t count as an invoice. Some kinds of business are exempt.</p>
            <p>{whole('From 1 January 2027 it also covers the invoices you make to yourself for reverse-charge purchases, and imports of services. On a bill that doesn’t need an e-invoice, print the short declaration given in Rule 46.')}</p>
            <p>{whole('YAA ERP doesn’t create e-invoices. If they apply to you, choose software that does.')}</p>
          </>}
        />
      </Section>

      <Section tone="white">
        <FaqList items={INVOICE_FAQS} />
        <Box sx={{ mt: 5, pt: 3, borderTop: '1px solid #cfd8dc' }}>
          <Typography component="h2" variant="h3">Read the rules yourself</Typography>
          <Box component="ul" sx={{ m: 0, mt: 1, pl: 2.5 }}>{INVOICE_SOURCES.map((s) => <li key={s.href}><TextLink href={s.href} sx={{ display: 'inline-block', py: 0.6 }}>{s.name}</TextLink></li>)}</Box>
        </Box>
      </Section>
      <Section><Heading title="Where to go from here" /><Signs items={[
        { kind: 'Free tool', name: 'GST calculator', text: 'Work out CGST and SGST or IGST for one price, or take GST out of an MRP.', href: '/tools/gst-calculator' },
        { kind: 'Guide', name: 'CGST and SGST, or IGST? How to tell', text: 'How the place of supply decides, with a worked ₹10,000 example.', href: '/blog/cgst-sgst-or-igst' },
        { kind: 'In YAA ERP', name: 'GST billing', text: 'Tax invoices with the right GST split, your logo and your signature.', href: '/sale-management/billing-and-invoicing' },
      ]} /></Section>
      <CtaBand title="Print one with your own name on it." text="Add your firm and bill a real sale. The trial is free for 7 days." />
      <JsonLd data={{ '@type': 'Article', headline: title, description, datePublished: INVOICE_CHECKED, dateModified: INVOICE_CHECKED, inLanguage: 'en-IN', mainEntityOfPage: `${SITE.url}/gst-invoice-format`, author: { '@type': 'Organization', name: SITE.company }, publisher: { '@id': `${SITE.url}/#org` }, citation: INVOICE_SOURCES.map((s) => s.href) }} />
    </>
  );
}
