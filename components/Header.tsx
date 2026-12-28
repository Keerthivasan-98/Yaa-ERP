'use client';
import Close from '@mui/icons-material/Close';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import ListSubheader from '@mui/material/ListSubheader';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Image from 'next/image';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, type NavLink } from '@/content/nav';
import { LOGIN_URL, TRIAL_URL } from '@/lib/site';
import { ButtonLink } from './links';

/** A menu button. With `groups` the links stand in columns, each under its own heading, with a link to all of them at the end. */
const DropDown = ({ label, items = [], groups, href }: (typeof NAV)[number] & { label: string }) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const id = `menu-${label.toLowerCase()}`;
  const item = (i: NavLink, sx: object = {}) => <MenuItem key={i.href} component={NextLink} href={i.href} onClick={() => setAnchor(null)} sx={{ py: 1.1, ...sx }}>{i.name}</MenuItem>;
  return (
    <>
      <Button color="inherit" endIcon={<KeyboardArrowDown />} aria-haspopup="menu" aria-controls={anchor ? id : undefined} aria-expanded={!!anchor} onClick={(e) => setAnchor(e.currentTarget)} sx={{ px: { md: 0.75, lg: 1.5 }, fontSize: { md: '0.94rem', lg: '1rem' }, fontWeight: 600 }}>{label}</Button>
      <Menu id={id} anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)} disableScrollLock slotProps={{ paper: { sx: { mt: 1, minWidth: '14.5rem', border: '1px solid #dddddd', boxShadow: '0 16px 32px -12px rgba(14,42,56,.3)' } }, list: groups ? { sx: { display: 'grid', gridTemplateColumns: `repeat(${groups.length}, auto)`, pb: 0 } } : {} }}>
        {items.map((i) => item(i))}
        {groups?.flatMap((g, col) => [
          <ListSubheader key={g.name} role="presentation" disableSticky sx={{ gridColumn: col + 1, gridRow: 1, lineHeight: 1.4, pt: 1.25, pb: 0.75, fontSize: '0.92rem', fontWeight: 700, color: '#5a6870', bgcolor: 'transparent' }}>{g.name}</ListSubheader>,
          ...g.items.map((i, row) => item(i, { gridColumn: col + 1, gridRow: row + 2 })),
        ])}
        {groups && href ? item({ name: `All ${label.toLowerCase()}`, href }, { gridColumn: '1 / -1', mt: 1, py: 1.5, borderTop: '1px solid #dddddd', bgcolor: '#e9eff2', fontWeight: 700, color: 'primary.main' }) : null}
      </Menu>
    </>
  );
};

export const Header = () => {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  const drawerLink = (i: NavLink) => <Box key={i.href} component={NextLink} href={i.href} onClick={() => setOpen(false)} sx={{ display: 'block', py: 1.2, pl: 1.5, color: 'text.secondary', textDecoration: 'none' }}>{i.name}</Box>;
  const logo = <NextLink href="/" aria-label="YAA ERP home" style={{ display: 'flex' }}><Image src="/logo-full.png" alt="YAA ERP" width={720} height={187} priority style={{ height: '2.625rem', width: 'auto' }} /></NextLink>;
  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ bgcolor: '#fff', borderBottom: '1px solid #dddddd', viewTransitionName: 'site-header' }}>
      <Container sx={{ display: 'flex', alignItems: 'center', minHeight: '4.375rem', gap: 1 }}>
        {logo}
        <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, ml: { md: 1, lg: 3 }, flex: 1 }}>
          {NAV.map((n) => (n.items || n.groups ? <DropDown key={n.name} label={n.name} {...n} /> : <Button key={n.name} component={NextLink} href={n.href!} color="inherit" aria-current={path === n.href ? 'page' : undefined} sx={{ px: { md: 0.75, lg: 1.5 }, fontSize: { md: '0.94rem', lg: '1rem' }, fontWeight: 600, whiteSpace: 'nowrap' }}>{n.name}</Button>))}
        </Box>
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
          {LOGIN_URL ? <ButtonLink href={LOGIN_URL} place="header" color="inherit" sx={{ whiteSpace: 'nowrap' }}>Log in</ButtonLink> : null}
          <ButtonLink href={TRIAL_URL} event="start_trial_click" place="header" variant="contained" color="secondary" sx={{ fontSize: { md: '0.94rem', lg: '1rem' }, whiteSpace: 'nowrap' }}>Start free trial</ButtonLink>
        </Box>
        <IconButton aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: 'none' }, ml: 'auto', color: 'primary.main' }}><MenuIcon /></IconButton>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 'min(100%, 380px)', borderRadius: 0 } } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>{logo}<IconButton aria-label="Close menu" onClick={() => setOpen(false)}><Close /></IconButton></Box>
        <Box component="nav" aria-label="Mobile" sx={{ px: 2, pb: 3 }}>
          {NAV.map((n) => (
            <Box key={n.name} sx={{ borderTop: '1px solid #dddddd', py: 1 }}>
              {n.items || n.groups ? (
                <Box component="details" sx={{ '& summary': { display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.2, fontWeight: 700, cursor: 'pointer', listStyle: 'none', '&::-webkit-details-marker': { display: 'none' } }, '& svg': { transition: 'transform 0.2s' }, '&[open] summary svg': { transform: 'rotate(180deg)' } }}>
                  <summary>{n.name}<KeyboardArrowDown aria-hidden /></summary>
                  {(n.groups ?? [{ name: '', items: n.items! }]).map((g) => (
                    <Box key={g.name} sx={{ pb: 1 }}>
                      {g.name ? <Box sx={{ pl: 1.5, pt: 0.5, fontSize: '0.92rem', fontWeight: 600, color: '#5a6870' }}>{g.name}</Box> : null}
                      {g.items.map((i) => drawerLink(i))}
                    </Box>
                  ))}
                  {n.groups && n.href ? drawerLink({ name: `All ${n.name.toLowerCase()}`, href: n.href }) : null}
                </Box>
              ) : <Box component={NextLink} href={n.href!} onClick={() => setOpen(false)} sx={{ display: 'block', py: 1.2, fontWeight: 700, color: 'text.primary', textDecoration: 'none' }}>{n.name}</Box>}
            </Box>
          ))}
          <ButtonLink href={TRIAL_URL} event="start_trial_click" place="mobile_menu" fullWidth variant="contained" color="secondary" onClickCapture={() => setOpen(false)} sx={{ mt: 1 }}>Start free trial</ButtonLink>
          {LOGIN_URL ? <ButtonLink href={LOGIN_URL} place="mobile_menu" fullWidth variant="outlined" sx={{ mt: 1 }}>Log in</ButtonLink> : null}
        </Box>
      </Drawer>
    </AppBar>
  );
};
