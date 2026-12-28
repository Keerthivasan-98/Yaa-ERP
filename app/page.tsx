import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { CloseFive, Shelf, SuiteCounter, TradeDoors } from '@/components/home';
import { ButtonLink } from '@/components/links';
import { CtaBand, FaqList, Heading, Headline, Section, TrialButtons } from '@/components/ui';
import { Flight } from '@/components/scenes/Flight';
import { ShopDay } from '@/components/scenes/ShopDay';
import { AskCopilot } from '@/components/story';
import { Bill, HeroBird } from '@/components/visuals';
import { DAYS, GENERAL_FAQS } from '@/content/pages';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = { ...pageMeta('GST Billing, Inventory and CRM Software', SITE.metaDescription, '/'), title: { absolute: 'YAA ERP: GST Billing, Inventory and CRM Software' } };

export default function Home() {
  return (
    <>
      <Box component="section" sx={{ position: 'relative', overflow: 'hidden', pt: { xs: 6, md: 11 }, pb: { xs: 7, md: 6 } }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 'auto 0 0 0', height: { xs: '15.625rem', md: '8.4375rem' }, bgcolor: 'primary.main' }} />
        <Container sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { md: '1.05fr 1fr' }, gap: { xs: 11, md: 6, lg: 9 }, alignItems: 'start' }}>
          <Box sx={{ pb: { md: 16 }, containerType: 'inline-size' }}>
            {/* Always two lines. The longer one is 9.1em wide, so beside the bill the size follows the column. */}
            <Typography variant="h1" sx={{ maxWidth: '14em', textWrap: 'balance', fontSize: { md: 'min(1.1rem + 3.6vw, 5rem, 100cqi / 9.3)' }, '& mark': { whiteSpace: 'nowrap' } }}><Headline text="Billing, stock and clients in" marked="one login." /></Typography>
            <Typography sx={{ mt: 3, mb: 4, fontSize: { xs: '1.05rem', sm: '1.15rem', xl: '1.25rem' }, color: 'text.secondary', maxWidth: '36rem' }}>Make the GST invoice, watch the stock, chase the payment and keep the client. YAA ERP does it all in your browser, for businesses across India.</Typography>
            <TrialButtons place="hero" />
          </Box>
          <Box sx={{ position: 'relative', '& .bill-caption': { color: '#b7c9d2' } }}><HeroBird /><Bill /></Box>
        </Container>
      </Box>

      <ShopDay moments={DAYS.home} title="One working day, start to finish" text="No feature list yet. Here’s where YAA ERP helps between opening the shutter and closing it." />

      <Section tone="white">
        <Heading title="Which side of the counter are you on?" text="Sell goods, serve clients, or do both with one login. Point at a part, and the screen shows it." />
        <SuiteCounter />
      </Section>

      <Flight title="Type it once. Let it travel." text="The estimate becomes the order, the challan and the bill, with the customer and items already filled in. Skip any stage you don’t use." />

      <Section tone="white">
        <Heading title="You sold it. 52 reports explain it." text="The figures come from bills you’ve already made. Pull out a binder to see what’s in it. You or your accountant file the GST return." />
        <Shelf><ButtonLink href="/sale-management/reports" place="home_reports" variant="outlined">See the reports</ButtonLink></Shelf>
      </Section>

      <Section>
        <Heading title="Five tools you can close" text="A billing app, a spreadsheet, a notebook, a calendar and a folder. Each one works, but none of them knows what the others know. Go on, close them." />
        <CloseFive />
        <Box sx={{ mt: 3 }}><ButtonLink href="/why-yaa-erp" place="home_why" variant="outlined">Compare the options</ButtonLink></Box>
      </Section>

      <Section tone="ink">
        <AskCopilot event="home_copilot" title="Ask a question. Approve the action." text="“Who hasn’t paid?” is easier to ask than to look up. AI Copilot answers from your own sales, stock and client data. When you want something done, it shows you what will happen and waits for your yes." questions={['Who hasn’t paid this month?', 'Show sales by month as a chart', 'Which items are low on stock?', 'How many leads became clients this month?']} />
      </Section>

      <Section tone="white">
        <Heading title="What do you sell?" text="Open the door to your kind of business." />
        <TradeDoors />
      </Section>

      <Section><FaqList items={GENERAL_FAQS} /></Section>
      <CtaBand />
    </>
  );
}
