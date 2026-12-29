import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { BirdParts } from '@/components/illustrations/Bird';
import { TextLink } from '@/components/ui/links';
import { NAV, type NavLink, RESOURCES } from '@/content/nav';
import { SITE } from '@/lib/site';
import s from './Footer.module.css';

const menu = (name: string) => NAV.find((n) => n.name === name)?.items ?? [];

const resource = (group: string) => RESOURCES.find((g) => g.name === group)?.items ?? [];

/** A few links each. The single features and the other resources are one click further, on /features, the two suite pages and /resources. */
const GROUPS: { name: string; links: NavLink[] }[] = [
  { name: 'Product', links: menu('Product') },
  {
    name: 'Resources',
    links: [
      ...resource('Use it now'),
      { name: 'Guides', href: '/blog' },
      { name: 'All resources', href: '/resources' },
    ],
  },
  { name: 'Industries', links: menu('Industries') },
  {
    name: 'Company',
    links: [
      { name: 'Why YAA ERP', href: '/why-yaa-erp' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
  },
];

export const Footer = () => (
  <Box component="footer" className={`later ${s.footer}`}>
    <Container>
      <div className={s.top}>
        <div className={s.brand}>
          <TextLink href="/" underline="none" color="inherit" aria-label="YAA ERP home" className={s.logo}>
            <span className={s.bird} aria-hidden>
              <BirdParts />
            </span>
            <span>YAA</span>
            <b>ERP</b>
          </TextLink>
          <p>GST billing and client management for Indian businesses.</p>
          <TextLink href={`mailto:${SITE.email}`} color="inherit" className={s.mail}>
            {SITE.email}
          </TextLink>
        </div>
        <nav className={s.groups} aria-label="Footer">
          {GROUPS.map((g) => (
            <div key={g.name}>
              <h2>{g.name}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <TextLink href={l.href} underline="none" color="inherit" className={s.link}>
                      {l.name}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={s.fit}>
        <p className={s.line}>
          Plan. Manage. <b>Grow.</b>
        </p>
      </div>
      <div className={s.end}>
        <span>© 2026 {SITE.company}</span>
        <TextLink href="/privacy" underline="hover" color="inherit">
          Privacy
        </TextLink>
        <TextLink href="/terms" underline="hover" color="inherit">
          Terms
        </TextLink>
      </div>
    </Container>
  </Box>
);
