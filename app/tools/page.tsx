import Box from '@mui/material/Box';
import { ToolCards } from '@/components/resources/ToolCards';
import { JsonLd } from '@/components/seo/JsonLd';
import { GstCalculator } from '@/components/tools/GstCalculator';
import { Homework } from '@/components/tools/Homework';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { toolPath, TOOLS } from '@/content/tools';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Free GST and Shop Calculators',
  'Six free calculators for Indian shops: GST, GST number check, cash count, discount, reorder level and late payment cost. No sign-up needed.',
  '/tools',
);

const FAQS = [
  {
    q: 'Are these calculators free?',
    a: 'Yes. You don’t need an account or an email address, and there’s no limit on how often you use them.',
  },
  {
    q: 'Is what I type sent to you?',
    a: 'No. The sums run in your browser. If you accept analytics, we count that a tool was used, never what you typed into it.',
  },
  {
    q: 'Can I use the results in my GST return?',
    a: 'Use them to check a bill or a price. For a return, use the figures in your books, and ask your accountant if the two differ.',
  },
  {
    q: 'What’s the difference between these tools and YAA ERP?',
    a: 'A calculator answers one question and forgets it. YAA ERP keeps the bill, the stock, the cash and the customer’s balance together, so most of these sums are already done.',
  },
];

export default function Page() {
  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Free tools' }]}
        heading="Quick sums for"
        marked="a busy counter."
        answer="Six free calculators for the questions that come up in a shop every day: the GST inside a price, a buyer’s GST number, the cash in the drawer, a discount, when to reorder, and what a late payment costs you. They work on your phone, without a sign-up."
        visual={
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <GstCalculator />
          </Box>
        }
      />
      <Section tone="white">
        <ToolCards />
      </Section>
      <Section>
        <Heading
          title="Six easy mistakes, marked"
          text="Each tool shows its sum in plain words, a worked example and the mistake most people make, so you can explain the number to whoever asks."
        />
        <Homework />
      </Section>
      <Section tone="white">
        <FaqList items={FAQS} />
      </Section>
      <CtaBand
        title="Tired of doing the sum twice?"
        text="In YAA ERP the bill, the stock and the cash update together. Try it free for 7 days with your own products."
      />
      <JsonLd
        data={{
          '@type': 'ItemList',
          name: 'Free tools',
          itemListElement: TOOLS.map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: t.name,
            url: SITE.url + toolPath(t.slug),
          })),
        }}
      />
    </>
  );
}
