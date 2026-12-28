import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Image from 'next/image';
import { modulePath, modulesOf } from '@/content/modules';
import { NAV, type NavLink, RESOURCES } from '@/content/nav';
import { SITE } from '@/lib/site';
import { TextLink } from './links';

const Column = ({ title, links }: { title: string; links: NavLink[] }) => (
  <Box>
    <Box component="h2" sx={{ m: 0, mb: 1.5, fontSize: '1rem', fontWeight: 700, color: '#fff' }}>{title}</Box>
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>{links.map((l) => <Box component="li" key={l.href}><TextLink href={l.href} underline="hover" sx={{ color: '#b7c9d2', display: 'block', py: { xs: 1.1, md: 0.6 } }}>{l.name}</TextLink></Box>)}</Box>
  </Box>
);

export const Footer = () => {
  const list = (s: 'sale-management' | 'client-management' | 'platform') => modulesOf(s).map((m) => ({ name: m.name, href: modulePath(m) }));
  const industries = NAV.find((n) => n.name === 'Industries')?.items ?? [];
  // About and Contact are in the Resources menu, but people look for them under the company.
  const all: NavLink[] = RESOURCES.flatMap((g) => g.items);
  const company = (l: NavLink) => ['/about', '/contact'].includes(l.href);
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.dark', color: '#b7c9d2', pt: 7, pb: { xs: 14, md: 4 } }}>
      <Container>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.3fr repeat(4, 1fr)' }, gap: 4, '@media (min-width: 700px) and (max-width: 899.95px)': { gridTemplateColumns: 'repeat(4, 1fr)', columnGap: 3 } }}>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Box sx={{ display: 'inline-flex', bgcolor: '#fff', p: 1.25, borderRadius: '6px' }}><Image src="/logo-full.png" alt="YAA ERP" width={720} height={187} style={{ height: '2.5rem', width: 'auto' }} /></Box>
            <Box sx={{ mt: 2, maxWidth: '18rem' }}>GST billing and client management for Indian businesses.</Box>
            <TextLink href={`mailto:${SITE.email}`} sx={{ color: '#fff', display: 'inline-block', mt: 1, py: 1 }}>{SITE.email}</TextLink>
          </Box>
          <Column title="Sale Management" links={list('sale-management')} />
          <Box sx={{ display: 'grid', gap: 3, alignContent: 'start' }}><Column title="Client Management" links={list('client-management')} /><Column title="In both suites" links={list('platform')} /></Box>
          <Column title="Resources" links={[...all.filter((l) => !company(l)), { name: 'All resources', href: '/resources' }]} />
          <Box sx={{ display: 'grid', gap: 3, alignContent: 'start' }}><Column title="Industries" links={industries} /><Column title="Company" links={[{ name: 'Why YAA ERP', href: '/why-yaa-erp' }, { name: 'Pricing', href: '/pricing' }, ...all.filter(company)]} /></Box>
        </Box>
        <Box sx={{ mt: 6, pt: 3, borderTop: '1px solid rgba(183,201,210,.22)', display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between', fontSize: '0.92rem' }}>
          <span>© 2026 {SITE.company}</span>
          <Box sx={{ display: 'flex', gap: 3 }}><TextLink href="/privacy" sx={{ color: '#b7c9d2', py: 0.75 }}>Privacy</TextLink><TextLink href="/terms" sx={{ color: '#b7c9d2', py: 0.75 }}>Terms</TextLink></Box>
        </Box>
      </Container>
    </Box>
  );
};
