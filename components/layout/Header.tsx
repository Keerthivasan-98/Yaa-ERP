'use client';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ButtonLink } from '@/components/ui/links';
import { LOGIN_URL, TRIAL_URL } from '@/lib/site';
import { COLOR, FULL_MENU } from '@/lib/tokens';
import { MainNav } from './MainNav';

const fetchMenu = () => import('./MobileMenu').then((m) => m.MobileMenu);

const MobileMenu = dynamic(fetchMenu, { ssr: false });

export const Header = () => {
  const [open, setOpen] = useState(false);
  /** The menu stays on the page once it has been opened, so that it can close with its movement. */
  const [wanted, setWanted] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  const logo = (
    <NextLink href="/" aria-label="YAA ERP home" style={{ display: 'flex' }}>
      <Image
        src="/logo-full.png"
        alt="YAA ERP"
        width={720}
        height={187}
        priority
        style={{ height: '2.625rem', width: 'auto' }}
      />
    </NextLink>
  );
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ bgcolor: '#fff', borderBottom: `1px solid ${COLOR.line}`, viewTransitionName: 'site-header' }}
    >
      <Container sx={{ display: 'flex', alignItems: 'center', minHeight: '4.375rem', gap: 1 }}>
        {logo}
        <MainNav />
        <Box sx={{ display: 'none', [FULL_MENU]: { display: 'flex' }, gap: 1 }}>
          {LOGIN_URL ? (
            <ButtonLink href={LOGIN_URL} place="header" color="inherit" sx={{ whiteSpace: 'nowrap' }}>
              Log in
            </ButtonLink>
          ) : null}
          <ButtonLink
            href={TRIAL_URL}
            event="start_trial_click"
            place="header"
            variant="contained"
            color="secondary"
            sx={{ fontSize: { md: '0.94rem', lg: '1rem' }, whiteSpace: 'nowrap' }}
          >
            Start free trial
          </ButtonLink>
        </Box>
        <IconButton
          aria-label="Open menu"
          aria-haspopup="dialog"
          onPointerDown={fetchMenu}
          onFocus={fetchMenu}
          onClick={() => {
            setWanted(true);
            setOpen(true);
          }}
          sx={{ [FULL_MENU]: { display: 'none' }, ml: 'auto', color: 'primary.main' }}
        >
          <MenuIcon />
        </IconButton>
      </Container>
      {wanted ? <MobileMenu open={open} setOpen={setOpen} logo={logo} /> : null}
    </AppBar>
  );
};
