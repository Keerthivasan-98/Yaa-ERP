'use client';
import Close from '@mui/icons-material/Close';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import NextLink from 'next/link';
import type { ReactNode } from 'react';
import { SlugIcon, slugOf } from '@/components/ui/SlugIcon';
import { ButtonLink } from '@/components/ui/links';
import { NAV, type NavLink } from '@/content/nav';
import { LOGIN_URL, TRIAL_URL } from '@/lib/site';
import { COLOR } from '@/lib/tokens';

/** The menu of phones and tablets. The header fetches it when someone reaches for the button. */
export const MobileMenu = ({
  open,
  setOpen,
  logo,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  logo: ReactNode;
}) => {
  const drawerLink = (i: NavLink) => (
    <Box
      key={i.href}
      component={NextLink}
      href={i.href}
      onClick={() => setOpen(false)}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        minHeight: '2.75rem',
        py: 0.6,
        pl: 1.5,
        color: 'text.primary',
        textDecoration: 'none',
        '& .ico': { p: 0.8 },
      }}
    >
      <SlugIcon slug={slugOf(i.href)} size="1.15rem" />
      {i.name}
    </Box>
  );
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={() => setOpen(false)}
      slotProps={{ paper: { sx: { width: 'min(100%, 380px)', borderRadius: 0 } } }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
        {logo}
        <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
          <Close />
        </IconButton>
      </Box>
      <Box component="nav" aria-label="Mobile" sx={{ px: 2, pb: 3 }}>
        {NAV.map((n) => (
          <Box key={n.name} sx={{ borderTop: `1px solid ${COLOR.line}`, py: 1 }}>
            {n.items || n.groups ? (
              <Box
                component="details"
                sx={{
                  '& summary': {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 1.2,
                    fontWeight: 700,
                    cursor: 'pointer',
                    listStyle: 'none',
                    '&::-webkit-details-marker': { display: 'none' },
                  },
                  '& svg': { transition: 'transform 0.2s' },
                  '&[open] summary svg': { transform: 'rotate(180deg)' },
                }}
              >
                <summary>
                  {n.name}
                  <KeyboardArrowDown aria-hidden />
                </summary>
                {(n.groups ?? [{ name: '', items: n.items! }]).map((g) => (
                  <Box key={g.name} sx={{ pb: 1 }}>
                    {g.name ? (
                      <Box
                        sx={{
                          px: 1.5,
                          py: 0.9,
                          mb: 0.75,
                          borderRadius: '4px',
                          fontWeight: 700,
                          bgcolor: COLOR.ink,
                          color: COLOR.gold,
                        }}
                      >
                        {g.name}
                      </Box>
                    ) : null}
                    {g.items.map((i) => drawerLink(i))}
                  </Box>
                ))}
                {n.groups && n.href ? drawerLink({ name: `All ${n.name.toLowerCase()}`, href: n.href }) : null}
              </Box>
            ) : (
              <Box
                component={NextLink}
                href={n.href!}
                onClick={() => setOpen(false)}
                sx={{ display: 'block', py: 1.2, fontWeight: 700, color: 'text.primary', textDecoration: 'none' }}
              >
                {n.name}
              </Box>
            )}
          </Box>
        ))}
        <ButtonLink
          href={TRIAL_URL}
          event="start_trial_click"
          place="mobile_menu"
          fullWidth
          variant="contained"
          color="secondary"
          onClickCapture={() => setOpen(false)}
          sx={{ mt: 1 }}
        >
          Start free trial
        </ButtonLink>
        {LOGIN_URL ? (
          <ButtonLink href={LOGIN_URL} place="mobile_menu" fullWidth variant="outlined" sx={{ mt: 1 }}>
            Log in
          </ButtonLink>
        ) : null}
      </Box>
    </Drawer>
  );
};
