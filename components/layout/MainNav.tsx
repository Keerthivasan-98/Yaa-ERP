'use client';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import clsx from 'clsx';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GoArrow } from '@/components/ui/GoArrow';
import { SlugIcon, slugOf } from '@/components/ui/SlugIcon';
import { NAV, type NavLink } from '@/content/nav';
import { FULL_MENU } from '@/lib/tokens';
import s from './MainNav.module.css';

const look = {
  px: { md: 0.75, lg: 1.5 },
  fontSize: { md: '0.94rem', lg: '1rem' },
  fontWeight: 600,
  whiteSpace: 'nowrap',
  '& .MuiButton-endIcon': { ml: { md: 0.25, lg: 1 }, mr: { md: 0, lg: -0.5 } },
} as const;

/** The menus of wide screens. They open under the mouse, and with a click, a tap or the keyboard. One is open at a time. */
export const MainNav = () => {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** The menu that the mouse opened. A click on its button must not close what the visitor just got. */
  const byMouse = useRef('');

  const later = (name: string, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      byMouse.current = name;
      setOpen(name);
    }, ms);
  };
  const now = (name: string) => {
    clearTimeout(timer.current);
    byMouse.current = '';
    setOpen(name);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) now('');
    };
    // Escape also closes a menu that the mouse opened while the keyboard is elsewhere on the page.
    const escape = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (nav.current?.querySelector('[data-panel]:not([hidden])')?.contains(document.activeElement))
        nav.current.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      now('');
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  // A wide menu near the right edge moves left until it fits on the screen.
  useLayoutEffect(() => {
    const panel = nav.current?.querySelector<HTMLElement>('[data-panel]:not([hidden])');
    if (!panel) return;
    panel.style.left = '0px';
    const over = panel.getBoundingClientRect().right + 16 - document.documentElement.clientWidth;
    if (over > 0) panel.style.left = `${-over}px`;
  }, [open]);

  const keys = (e: KeyboardEvent<HTMLElement>, name: string) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const box = e.currentTarget;
    e.preventDefault();
    if (open !== name) now(name);
    // The menu is drawn first, so that its links can take the focus.
    requestAnimationFrame(() => {
      const links = [...box.querySelectorAll<HTMLElement>('[data-panel] a')];
      const at = links.indexOf(document.activeElement as HTMLElement);
      links
        .at(at < 0 ? (e.key === 'ArrowDown' ? 0 : -1) : (at + (e.key === 'ArrowDown' ? 1 : -1)) % links.length)
        ?.focus();
    });
  };

  const link = (l: NavLink, all?: boolean) => (
    <NextLink
      key={l.href}
      href={l.href}
      onClick={() => now('')}
      aria-current={path === l.href ? 'page' : undefined}
      className={clsx(s.link, all && s.all)}
    >
      {all ? null : <SlugIcon slug={slugOf(l.href)} size="1.15rem" />}
      {l.name}
      {all ? <GoArrow /> : null}
    </NextLink>
  );

  return (
    <Box
      component="nav"
      ref={nav}
      aria-label="Main"
      sx={{ display: 'none', [FULL_MENU]: { display: 'flex' }, ml: { md: 1, lg: 3 }, flex: 1 }}
    >
      {NAV.map((n) => {
        if (!n.items && !n.groups)
          return (
            <Button
              key={n.name}
              component={NextLink}
              href={n.href!}
              color="inherit"
              aria-current={path === n.href ? 'page' : undefined}
              sx={look}
            >
              {n.name}
            </Button>
          );
        const shown = open === n.name;
        const id = `menu-${n.name.toLowerCase()}`;
        return (
          <div
            key={n.name}
            className={s.item}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                if (shown) clearTimeout(timer.current);
                else later(n.name, open ? 0 : 70);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') later('', 200);
            }}
            onKeyDown={(e) => keys(e, n.name)}
            onBlur={(e) => {
              if (shown && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) now('');
            }}
          >
            <Button
              color="inherit"
              endIcon={<KeyboardArrowDown className={clsx(s.arrow, shown && s.up)} />}
              aria-expanded={shown}
              aria-controls={id}
              onClick={() => {
                if (shown && byMouse.current === n.name) return;
                now(shown ? '' : n.name);
              }}
              sx={look}
            >
              {n.name}
            </Button>
            <div id={id} data-panel hidden={!shown} className={s.panel}>
              <div className={clsx(s.sheet, n.groups && s.wide)}>
                {n.items?.map((l) => link(l))}
                {n.groups?.map((g) => (
                  <div key={g.name}>
                    <p>{g.name}</p>
                    {g.items.map((l) => link(l))}
                  </div>
                ))}
                {n.groups && n.href ? link({ name: `All ${n.name.toLowerCase()}`, href: n.href }, true) : null}
              </div>
            </div>
          </div>
        );
      })}
    </Box>
  );
};
