// Sections of the home page. The reports page uses the shelf too.
import ArrowForward from '@mui/icons-material/ArrowForward';
import Check from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { findModule, type ModuleContent, modulePath, modulesOf, REPORT_GROUPS, SUITES } from '@/content/modules';
import { INDUSTRIES, REPLACES } from '@/content/pages';
import { firstShot, INDUSTRY_PROOFS, MODULE_PROOFS, REPORT_SHOTS } from '@/content/proofs';
import { CloseTabs } from './CloseTabs';
import { Counter, type CounterPart } from './Counter';
import { Doors } from './Doors';
import { SlugIcon } from './icons';
import { ButtonLink, TextLink } from './links';
import { ReportShelf } from './ReportShelf';
import { Picture } from './shots';

/** The point whose picture suits the screen best, where that isn’t the first one. */
const BEST: Record<string, number> = { 'multi-firm-and-branches': 2, 'security-and-roles': 1 };
const part = (m: ModuleContent): CounterPart => ({
  slug: m.slug, name: m.name, icon: <SlugIcon slug={m.slug} />,
  view: (
    <>
      <Box sx={{ width: '100%', maxWidth: '30rem', mx: 'auto', my: { lg: 'auto' } }}><Picture shot={firstShot(MODULE_PROOFS[m.slug][BEST[m.slug] ?? 0])} /></Box>
      <Box sx={{ bgcolor: '#fff', borderRadius: '4px', p: 1.75 }}>
        <Typography sx={{ lineHeight: 1.45 }}>{m.summary}</Typography>
        <TextLink href={modulePath(m)} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 0.5, py: 0.5, fontWeight: 700 }}>{m.name}<ArrowForward aria-hidden sx={{ fontSize: '1.15rem' }} /></TextLink>
      </Box>
    </>
  ),
});

export const SuiteCounter = () => (
  <Counter
    sides={[
      { name: 'You sell goods', text: `${SUITES['sale-management'].for}.`, parts: modulesOf('sale-management').map(part), button: <ButtonLink href="/sale-management" place="home_suites" variant="contained" endIcon={<ArrowForward />}>See Sale Management</ButtonLink> },
      { name: 'You serve clients', text: `${SUITES['client-management'].for}.`, parts: modulesOf('client-management').map(part), more: { name: 'On both sides', parts: modulesOf('platform').map(part) }, button: <ButtonLink href="/client-management" place="home_suites" variant="contained" endIcon={<ArrowForward />}>See Client Management</ButtonLink> },
    ]}
  />
);

export const Shelf = ({ children }: { children?: ReactNode }) => (
  <ReportShelf binders={REPORT_GROUPS.map((g) => ({ name: g.name, count: g.count, ask: g.ask, items: g.items, picture: <Picture shot={REPORT_SHOTS[g.name]} /> }))}>{children}</ReportShelf>
);

export const CloseFive = () => (
  <CloseTabs tools={REPLACES.map(({ slug, ...r }) => { const m = findModule(slug); return { ...r, link: <TextLink href={modulePath(m)} sx={{ fontWeight: 700 }}>{m.name}</TextLink> }; })} />
);

const LINK: Record<string, string> = { retail: 'YAA ERP for shops', 'wholesale-distribution': 'YAA ERP for wholesalers', pharmacy: 'YAA ERP for pharmacies', 'agencies-services': 'YAA ERP for agencies' };
export const TradeDoors = () => (
  <Doors
    doors={INDUSTRIES.map((i) => ({
      name: i.name, icon: <SlugIcon slug={i.slug} />,
      inside: (
        <Box sx={{ display: 'grid', gridTemplateColumns: { sm: 'minmax(0, 1fr) minmax(0, 1fr)' }, gap: { xs: 2.5, md: 4 }, alignItems: 'center' }}>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 'clamp(1.5rem, 1.1rem + 1.4vw, 2.6rem)', lineHeight: 1.15, letterSpacing: '-0.03em', textWrap: 'balance' }}>{i.heading} {i.marked}</Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, mb: 2.75, p: 0 }}>{i.needs.map(([need]) => <Box component="li" key={need} sx={{ display: 'flex', gap: 1.25, py: 0.85, borderTop: '1px solid #33566a' }}><Check aria-hidden sx={{ color: 'secondary.main', fontSize: '1.4rem' }} />{need}</Box>)}</Box>
            <ButtonLink href={`/industries/${i.slug}`} place="home_industries" variant="contained" color="secondary" endIcon={<ArrowForward />}>{LINK[i.slug]}</ButtonLink>
          </Box>
          <Box sx={{ width: '100%', maxWidth: '30rem', justifySelf: 'center' }}><Picture shot={firstShot(INDUSTRY_PROOFS[i.slug][0])} /></Box>
        </Box>
      ),
    }))}
  />
);
