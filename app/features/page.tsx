import ArrowForward from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Check, X } from 'lucide-react';
import { Finder } from '@/components/Finder';
import { ButtonLink, TextLink } from '@/components/links';
import { Reveal } from '@/components/motion';
import { OneEntry } from '@/components/OneEntry';
import { type Part, PartBook } from '@/components/PartBook';
import { CtaBand, Heading, JsonLd, ModuleIcon, PageIntro, Section } from '@/components/ui';
import { ProductVisual } from '@/components/visuals';
import { BALANCES, ENTRIES, ENTRIES_NOTE, JOBS, NOT_YET } from '@/content/features';
import { type ModuleContent, modulePath, MODULES, modulesOf } from '@/content/modules';
import { INDUSTRIES } from '@/content/pages';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta('ERP Features: GST Billing, Inventory and CRM', 'See everything in YAA ERP: GST billing, batch-wise inventory, purchases, collections, 52 reports, leads, subscriptions, AI Copilot and WhatsApp sharing.', '/features');

/** Tablets: the picture and the points share the width. */
const HALVES = '@media (min-width: 700px) and (max-width: 1199.95px)';
const TICK = { width: '1.25rem', height: '1.25rem', marginTop: '0.2rem' };
/** What a tile opens to: a picture, the promise, all four points, the old way beside the new one, and the way in. */
const Panel = ({ m }: { m: ModuleContent }) => {
  const [before, now] = m.swaps[0];
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { lg: '1fr 1.65fr' }, gridTemplateAreas: { xs: '"head" "picture" "points" "foot"', lg: '"picture head" "picture points" "picture foot"' }, gridTemplateRows: { lg: 'auto auto 1fr' }, columnGap: { xs: 3, lg: 5, xl: 6 }, rowGap: { xs: 2.5, lg: 3 }, '& > *': { minWidth: 0 }, [HALVES]: { gridTemplateColumns: '1.1fr 1fr', gridTemplateAreas: '"head head" "picture points" "foot foot"' } }}>
      <Typography sx={{ gridArea: 'head', fontWeight: 800, fontSize: 'clamp(1.3rem, 1.05rem + 1vw, 2.1rem)', letterSpacing: '-0.03em', lineHeight: 1.2, color: 'primary.main', textWrap: 'balance' }}>{m.benefit}</Typography>
      <Box sx={{ gridArea: 'picture', alignSelf: { lg: 'center' } }}><ProductVisual kind={m.visual} /></Box>
      <Box component="ul" sx={{ gridArea: 'points', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, columnGap: { xs: 3, lg: 4 }, rowGap: { xs: 2, lg: 2.5 }, alignContent: 'start', [HALVES]: { gridTemplateColumns: '1fr' } }}>
        {m.points.map((p) => (
          <Box component="li" key={p.title} sx={{ display: 'grid', gridTemplateColumns: '1.25rem 1fr', columnGap: 1.25 }}>
            <Check aria-hidden className="draw" strokeWidth={3} style={{ ...TICK, color: '#116a33' }} />
            <span><b>{p.title}</b><Box component="span" sx={{ display: 'block', mt: 0.25, fontSize: '0.96rem', color: 'text.secondary' }}>{p.text}</Box></span>
          </Box>
        ))}
      </Box>
      <Box sx={{ gridArea: 'foot', display: 'grid', gridTemplateColumns: { sm: '1fr auto' }, gap: 2, alignItems: 'center', alignSelf: 'end' }}>
        <Box component="dl" sx={{ m: 0, bgcolor: '#fff', borderRadius: '6px', display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, '& > div': { px: 2, py: 1.5 }, '& dt': { fontWeight: 700, fontSize: '0.92rem' }, '& dd': { m: 0, mt: 0.25, lineHeight: 1.45 } }}>
          <Box sx={{ color: 'text.secondary' }}><dt>Before</dt><dd>{before}</dd></Box>
          <Box sx={{ borderLeft: { sm: '1px solid #cfd8dc' }, borderTop: { xs: '1px solid #cfd8dc', sm: 0 } }}><Box component="dt" sx={{ color: 'primary.main' }}>With YAA ERP</Box><Box component="dd" sx={{ fontWeight: 600 }}>{now}</Box></Box>
        </Box>
        <ButtonLink href={modulePath(m)} place="features_part" variant="contained" endIcon={<ArrowForward />}>See {m.name}</ButtonLink>
      </Box>
    </Box>
  );
};
const parts = (suite: ModuleContent['suite']): Part[] => modulesOf(suite).map((m) => ({ slug: m.slug, name: m.name, icon: <ModuleIcon slug={m.slug} size="1.35rem" />, note: m.summary, panel: <Panel m={m} /> }));
/** Short names for the picker, in the order of INDUSTRIES. */
const TRADES: Record<string, string> = { retail: 'Retail shop', 'wholesale-distribution': 'Wholesale', pharmacy: 'Pharmacy', 'agencies-services': 'Agency' };

export default function Page() {
  return (
    <>
      <PageIntro tool trail={[{ name: 'Features' }]} heading="Name the job." marked="Find the part." answer="YAA ERP’s features come in two suites. Sale Management covers GST billing, stock, purchases, collections, cash and bank, and 52 reports. Client Management covers leads, quotes, subscriptions and dashboards. AI Copilot, WhatsApp sharing and staff roles work across both." visual={<Finder tool="find-a-feature" label="What do you need done?" tries={['batch expiry', 'split payment', 'low stock', 'lead follow-up', 'renewal', 'staff permissions', 'e-way bill']} items={JOBS} />} />

      <Section tone="white" id="parts">
        <Heading title="Fifteen parts. Open any one." text="Pick your kind of business, and we’ll mark the three to begin with. The other twelve can wait." />
        <PartBook
          groups={[
            { name: 'Sale Management', text: 'Buy, stock, sell and collect', parts: parts('sale-management') },
            { name: 'Client Management', text: 'Win, bill and renew', parts: parts('client-management') },
            { name: 'In both suites', text: 'Works wherever you are', parts: parts('platform') },
          ]}
          trades={INDUSTRIES.map((i) => ({ name: TRADES[i.slug] ?? i.name, slugs: i.modules }))}
        />
      </Section>

      <Section tone="ink">
        <Heading onInk title="Type one thing. Watch the rest catch up." text="The parts share one set of books. Tick what happened, and see which balances move without being told." />
        <OneEntry entries={ENTRIES} balances={BALANCES} note={ENTRIES_NOTE} />
      </Section>

      <Section>
        <Heading title="Four jobs it leaves to you" text={<>Better to know now than on day six of the trial. <TextLink href="/why-yaa-erp">See when something else suits you better</TextLink>.</>} />
        <Reveal component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, columnGap: { sm: 3, xl: 5 }, rowGap: 3 }}>
          {NOT_YET.map((n) => (
            <Box component="li" key={n.title} sx={{ borderTop: '2.5px solid #153a4c', pt: 2 }}>
              <X aria-hidden className="draw" strokeWidth={3} style={{ width: '1.6rem', height: '1.6rem', color: '#8a979e' }} />
              <Typography component="h3" variant="h3" sx={{ mt: 1 }}>{n.title}</Typography>
              <Typography sx={{ mt: 1, color: 'text.secondary' }}>{n.text}</Typography>
            </Box>
          ))}
        </Reveal>
      </Section>

      <CtaBand title="Try the three you need first." text="Add your firm and make a real bill. The trial is free for 7 days." more={{ name: 'Plan your 7 days', href: '/trial-plan' }} />
      <JsonLd data={{ '@type': 'ItemList', name: `${SITE.name} features`, numberOfItems: MODULES.length, itemListElement: MODULES.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, description: m.summary, url: SITE.url + modulePath(m) })) }} />
    </>
  );
}
