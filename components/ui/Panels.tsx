'use client';
import Box from '@mui/material/Box';
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { COLOR } from '@/lib/tokens';

const TAB = {
  textAlign: 'left',
  font: 'inherit',
  fontWeight: 700,
  color: 'primary.main',
  cursor: 'pointer',
  border: `1px solid ${COLOR.lineStrong}`,
  borderRadius: '4px',
  bgcolor: '#fff',
  px: 2,
  py: 1.25,
  minHeight: '3rem',
  transition: 'background-color 0.2s, color 0.2s',
  '&:hover': { borderColor: 'primary.main' },
  '&[aria-selected="true"]': { bgcolor: 'primary.main', borderColor: 'primary.main', color: '#fff' },
} as const;

/**
 * Shows one panel at a time. Every panel is in the page from the start, so search engines read them all.
 * An address that ends in #id opens that panel. `beside` puts the tabs in a column next to the panel, or above it where half a page is too narrow for both.
 */
export const Panels = ({
  label,
  tabs,
  beside,
  children,
}: {
  label: string;
  tabs: { id: string; name: string }[];
  beside?: boolean;
  children: ReactNode[];
}) => {
  const [open, setOpen] = useState(0);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const i = tabs.findIndex((t) => `#${t.id}` === window.location.hash);
      if (i < 0) return;
      setOpen(i);
      // The panel is still hidden when the browser looks for it, so scroll once it shows.
      requestAnimationFrame(() => document.getElementById(tabs[i].id)?.scrollIntoView());
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [tabs]);

  const choose = (i: number) => {
    setOpen(i);
    window.history.replaceState(null, '', `#${tabs[i].id}`);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (open + step + tabs.length) % tabs.length;
    choose(next);
    (bar.current?.children[next] as HTMLElement).focus();
  };

  return (
    <Box
      sx={
        beside
          ? {
              display: 'grid',
              gridTemplateColumns: { sm: '1fr 1.25fr', md: '1fr', lg: '1fr 1.25fr' },
              gap: { xs: 2.5, sm: 2, lg: 3 },
              alignItems: 'start',
            }
          : undefined
      }
    >
      <Box
        ref={bar}
        role="tablist"
        aria-label={label}
        aria-orientation={beside ? 'vertical' : 'horizontal'}
        onKeyDown={onKeyDown}
        className="no-print"
        sx={
          beside
            ? { display: 'grid', gridTemplateColumns: { md: '1fr 1fr', lg: '1fr' }, gap: 1 }
            : { display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }
        }
      >
        {tabs.map((t, i) => (
          <Box
            key={t.id}
            component="button"
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-controls={t.id}
            aria-selected={i === open}
            tabIndex={i === open ? 0 : -1}
            onClick={() => choose(i)}
            sx={TAB}
          >
            {t.name}
          </Box>
        ))}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        {tabs.map((t, i) => (
          <Box
            key={t.id}
            role="tabpanel"
            id={t.id}
            aria-labelledby={`tab-${t.id}`}
            hidden={i !== open}
            sx={{ scrollMarginTop: '6rem' }}
          >
            {children[i]}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
