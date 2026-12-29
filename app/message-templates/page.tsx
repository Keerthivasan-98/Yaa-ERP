import Box from '@mui/material/Box';
import { AskedTwice } from '@/components/illustrations/AskedTwice';
import { FourLines } from '@/components/resources/FourLines';
import { MessageBoard } from '@/components/resources/MessageBoard';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { Signs } from '@/components/ui/Signs';
import { FOUR_LINES, FOUR_RULES, LANGS, MESSAGE_FAQS, MESSAGE_GROUPS } from '@/content/messages';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  'Payment Reminder Messages for WhatsApp',
  'Ready messages in English, Tamil and Hindi for payment reminders, quotes, delays and renewals. Fill in the name and amount, then copy or send.',
  '/message-templates',
);

export default function Page() {
  return (
    <>
      <PageIntro
        trail={[{ name: 'Resources', href: '/resources' }, { name: 'Message templates' }]}
        heading="Say it politely."
        marked="Get paid anyway."
        answer="Twelve short WhatsApp messages for the moments that are awkward to type: the first reminder, the third one, a price you can’t lower, an order that’s late. Fill in the name and amount once, and every message updates in English, Tamil and Hindi. Then copy it, or open it in WhatsApp."
        visual={
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <AskedTwice />
          </Box>
        }
      />
      <Section tone="white">
        <MessageBoard groups={MESSAGE_GROUPS} langs={LANGS} />
      </Section>
      <Section>
        <Heading
          title="Write your own in four lines"
          text="Every message above follows the same order. Use it for the ones we haven’t thought of: change a line, and watch the message."
        />
        <FourLines rules={FOUR_RULES} kinds={FOUR_LINES} />
      </Section>
      <Section tone="white">
        <FaqList items={MESSAGE_FAQS} />
      </Section>
      <Section>
        <Heading title="Where to go from here" />
        <Signs
          items={[
            {
              kind: 'In YAA ERP',
              name: 'Customers and collections',
              text: 'Overdue lists by age, an owner for each customer, and a reminder with the balance filled in.',
              href: '/sale-management/customers-and-collections',
            },
            {
              kind: 'Free tool',
              name: 'Late payment cost',
              text: 'See what the wait is costing you before you decide how firm to be.',
              href: '/tools/late-payment-cost',
            },
            {
              kind: 'Guide',
              name: 'Five habits that get invoices paid sooner',
              text: 'What to change before the bill goes out, so you need fewer reminders.',
              href: '/blog/get-paid-on-time',
            },
          ]}
        />
      </Section>
      <CtaBand
        title="Stop looking up who owes what."
        text="YAA ERP keeps the balance, the due date and the phone number together. Try it free for 7 days."
      />
    </>
  );
}
