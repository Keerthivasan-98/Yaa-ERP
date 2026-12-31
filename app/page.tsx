import Box from '@mui/material/Box';
import { CloseFive } from '@/components/home/CloseFive';
import { Hero } from '@/components/home/Hero';
import { SuiteCounter } from '@/components/home/SuiteCounter';
import { TradeDoors } from '@/components/home/TradeDoors';
import { AskCopilot } from '@/components/modules/AskCopilot';
import { Shelf } from '@/components/modules/Shelf';
import { Flight } from '@/components/scenes/Flight';
import { ShopDay } from '@/components/scenes/ShopDay';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Heading } from '@/components/ui/Heading';
import { ButtonLink } from '@/components/ui/links';
import { Section } from '@/components/ui/Section';
import { DAYS, GENERAL_FAQS } from '@/content/pages';
import { REPORT_COUNT } from '@/content/reports';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = {
  ...pageMeta('GST Billing, Inventory and Client Management', SITE.metaDescription, '/'),
  title: { absolute: 'YAA ERP: GST Billing, Inventory and Client Management' },
};

export default function Home() {
  return (
    <>
      <Hero />

      <ShopDay
        moments={DAYS.home}
        title="One working day, start to finish"
        text="No feature list yet. Here’s where YAA ERP helps between opening the shutter and closing it."
      />

      <Section tone="white">
        <Heading
          title="Which side of the counter are you on?"
          text="Sell goods, serve clients, or do both with one login. Point at a part, and the screen shows it."
        />
        <SuiteCounter />
      </Section>

      <Flight
        title="Type it once. Let it travel."
        text="The estimate becomes the order, the challan and the bill, with the customer and items already filled in. Skip any stage you don’t use."
      />

      <Section tone="white">
        <Heading
          title={`You sold it. ${REPORT_COUNT} reports explain it.`}
          text="The figures come from bills you’ve already made. Pull out a binder to see what’s in it. You or your accountant file the GST return."
        />
        <Shelf>
          <ButtonLink href="/sale-management/reports" place="home_reports" variant="outlined">
            See the reports
          </ButtonLink>
        </Shelf>
      </Section>

      <Section>
        <Heading
          title="Five tools you can close"
          text="A billing app, a spreadsheet, a notebook, a calendar and a folder. Each one works, but none of them knows what the others know. Go on, close them."
        />
        <CloseFive />
        <Box sx={{ mt: 3 }}>
          <ButtonLink href="/why-yaa-erp" place="home_why" variant="outlined">
            Compare the options
          </ButtonLink>
        </Box>
      </Section>

      <Section tone="ink">
        <AskCopilot
          event="home_copilot"
          title="Ask a question. Approve the action."
          text="“Who hasn’t paid?” is easier to ask than to look up. AI Copilot answers from your own sales, stock and client data. When you want something done, it shows you what will happen and waits for your yes."
          questions={[
            'Who hasn’t paid this month?',
            'Show sales by month as a chart',
            'Which items are low on stock?',
            'How many leads became clients this month?',
          ]}
        />
      </Section>

      <Section tone="white">
        <Heading title="What do you sell?" text="Open the door to your kind of business." />
        <TradeDoors />
      </Section>

      <Section>
        <FaqList items={GENERAL_FAQS} />
      </Section>
      <CtaBand />
    </>
  );
}
