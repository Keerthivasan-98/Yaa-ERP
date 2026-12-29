import { Reveal } from '@/components/motion/Reveal';
import { Checklists } from '@/components/resources/Checklists';
import { ListForNow } from '@/components/resources/ListForNow';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Signs } from '@/components/ui/Signs';
import { CHECKLIST_FAQS, CHECKLISTS } from '@/content/resources';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Shop Checklists: Opening to Month-End',
  'Six short checklists for Indian shops: opening, closing, month-end, stock count, giving credit and changing software. Tick them off or print them.',
  '/checklists',
);

export default function Page() {
  return (
    <>
      <div className="no-print">
        <PageIntro
          trail={[{ name: 'Resources', href: '/resources' }, { name: 'Checklists' }]}
          heading="Don’t keep it in your head."
          marked="Tick it off."
          answer="Six short checklists for the jobs that go wrong when you’re tired: opening, closing, month-end, counting stock, giving credit and moving to new software. Each step says why it’s there. Your ticks stay on this device, and any list prints on its own page."
          visual={
            <Reveal component="figure" sx={{ m: 0, display: { xs: 'none', md: 'block' } }}>
              <ListForNow lists={CHECKLISTS.map(({ id, name, moment }) => ({ id, name, moment }))} />
            </Reveal>
          }
        />
      </div>
      <Section tone="white">
        <Checklists />
      </Section>
      <div className="no-print">
        <Section>
          <FaqList items={CHECKLIST_FAQS} />
        </Section>
        <Section tone="white">
          <Heading title="Where to go from here" />
          <Signs
            items={[
              {
                kind: 'Free tool',
                name: 'Cash counter',
                text: 'Add up the drawer by note and coin, and see where a gap may have come from.',
                href: '/tools/cash-counter',
              },
              {
                kind: 'Free tool',
                name: 'GSTIN checker',
                text: 'Check a buyer’s GST number before the first bill on credit.',
                href: '/tools/gstin-checker',
              },
              {
                kind: 'In YAA ERP',
                name: 'Reports',
                text: 'Profit, stock, dues, expenses and GST summaries you can export.',
                href: '/sale-management/reports',
              },
            ]}
          />
        </Section>
        <CtaBand
          title="Half of these steps can do themselves."
          text="Bills, stock, cash and dues update together in YAA ERP. Try it free for 7 days."
        />
      </div>
      <JsonLd
        data={{
          '@graph': CHECKLISTS.map((c) => ({
            '@type': 'ItemList',
            '@id': `${SITE.url}/checklists#${c.id}`,
            name: c.name,
            description: c.when,
            numberOfItems: c.steps.length,
            itemListElement: c.steps.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.do,
              description: s.why,
            })),
          })),
        }}
      />
    </>
  );
}
