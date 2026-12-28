'use client';
import Box from '@mui/material/Box';
import { Fragment, type ReactNode, useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { useHeld } from './useHeld';

export type Part = { slug: string; name: string; /** Shown on a tile that is two wide. */ note: string; icon: ReactNode; panel: ReactNode };
type Group = { name: string; text: string; parts: Part[] };

const from = (width: number) => window.matchMedia(`(min-width: ${width}px)`).matches;
/** Where each group starts on the wide board: eight tiles, a gap, four, a gap, and three. */
const COLUMN = [1, 6, 9];
/** Where a tile is too narrow for the icon and the name side by side. */
const NARROW = '@media (max-width: 359.95px), (min-width: 600px) and (max-width: 779.95px)';
const ORDER = ['Start here', 'Next', 'Then'];
const OPEN = { bgcolor: 'primary.main', borderColor: 'primary.main', color: '#fff', '& .ico': { bgcolor: 'primary.light', color: 'secondary.main' } };

/**
 * Every module as a tile on one board. From 1200px the open one fills a panel under the whole board; on smaller screens it opens under its own row of tiles.
 * All panels are in the page from the start, so search engines read them. Picking a business marks the three modules it starts with.
 */
export const PartBook = ({ groups, trades }: { groups: Group[]; trades: { name: string; slugs: string[] }[] }) => {
  const first = groups[0].parts[0].slug;
  const [open, setOpen] = useState<string | null>(first);
  const [trade, setTrade] = useState(-1);
  /** Until the page has started, a phone shows the first part closed although it is sent open. */
  const [fresh, setFresh] = useState(true);
  const hold = useHeld(open);
  const used = useRef(false);
  const start = trades[trade]?.slugs ?? [];

  // Phones start with all tiles closed, so the whole board can be seen at once. The wide board always has one open.
  useEffect(() => {
    const fit = () => setOpen((o) => (from(1200) ? (o ?? first) : from(600) || used.current ? o : null));
    fit();
    setFresh(false);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [first]);

  const report = () => {
    if (!used.current) track('tool_use', { tool: 'open-a-part' });
    used.current = true;
  };
  const show = (slug: string, tile: HTMLElement) => {
    report();
    hold(tile);
    setOpen(slug === open && !from(1200) ? null : slug);
  };
  const choose = (i: number) => {
    report();
    setTrade(i);
    if (i < 0) return;
    const slug = trades[i].slugs[0];
    setOpen(slug);
    // On small screens the first tile may be further down the board. Go there once it is open.
    if (!from(1200)) requestAnimationFrame(() => {
      const tile = document.getElementById(`part-${slug}`);
      if (tile && (tile.getBoundingClientRect().bottom > window.innerHeight * 0.6 || tile.getBoundingClientRect().top < 80)) tile.scrollIntoView();
    });
  };

  return (
    <>
      <Box component="fieldset" sx={{ m: 0, mb: { xs: 4, md: 5 }, p: 0, border: 0, minWidth: 0, display: 'grid', gridTemplateColumns: { lg: 'auto 1fr' }, alignItems: 'center', columnGap: 3 }}>
        <Box component="legend" sx={{ p: 0, mb: { xs: 1.25, lg: 0 }, float: { lg: 'left' }, fontWeight: 700 }}>What do you run?</Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: `repeat(${trades.length + 1}, 1fr)` }, gap: 0.5, bgcolor: 'primary.main', borderRadius: '6px', p: 0.5, '& > :first-of-type': { gridColumn: { xs: trades.length % 2 ? 'auto' : 'span 2', sm: 'auto' } } }}>
          {[{ name: 'Just looking' }, ...trades].map((t, i) => (
            <Box component="label" key={t.name} sx={{ position: 'relative', minHeight: '2.75rem' }}><input className="pick" type="radio" name="trade" checked={trade === i - 1} onChange={() => choose(i - 1)} /><span>{t.name}</span></Box>
          ))}
        </Box>
      </Box>

      {/* `dense` lets the tiles after an open panel fill the row above it. */}
      <Box sx={{ display: 'grid', gridAutoFlow: 'dense', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)', lg: 'repeat(4, 1fr) 1rem repeat(2, 1fr) 1rem repeat(2, 1fr)' }, gridTemplateRows: { lg: 'auto 1fr 1fr' }, gap: 1, '& > *': { minWidth: 0 } }}>
        {groups.map((g, n) => {
          const columns = g.parts.length > 4 ? 4 : 2;
          /** With an odd number, the first tile is two wide, so the rows end level. */
          const odd = g.parts.length % 2;
          return (
            <Fragment key={g.name}>
              <Box sx={{ gridColumn: { xs: '1 / -1', lg: `${COLUMN[n]} / span ${columns}` }, gridRow: { lg: 1 }, mt: { xs: n ? 2.5 : 0, lg: 0 }, mb: 0.5 }}>
                <Box component="h3" sx={{ m: 0, fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3 }}>{g.name}</Box>
                <Box sx={{ fontSize: '0.96rem', color: 'text.secondary' }}>{g.text}</Box>
              </Box>
              {g.parts.map((p, i) => {
                const on = p.slug === open;
                const step = start.indexOf(p.slug);
                const cell = i ? i + odd : 0;
                const lead = odd && !i;
                return (
                  <Fragment key={p.slug}>
                    <Box component="h4" sx={{ m: 0, font: 'inherit', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gridColumn: { xs: lead ? 'span 2' : 'auto', lg: `${COLUMN[n] + (cell % columns)} / span ${lead ? 2 : 1}` }, gridRow: { lg: 2 + Math.floor(cell / columns) } }}>
                      <Box
                        component="button" type="button" id={`part-${p.slug}`} aria-expanded={on} aria-controls={`panel-${p.slug}`} onClick={(e) => show(p.slug, e.currentTarget)}
                        sx={[{
                          position: 'relative', display: 'flex', flexDirection: { xs: 'row', lg: lead ? 'row' : 'column' }, alignItems: { xs: 'center', lg: 'flex-start' }, justifyContent: { lg: lead ? 'flex-start' : 'space-between' }, gap: { xs: 1.25, lg: lead ? 1.5 : 1 }, minHeight: { xs: '3.75rem', lg: '6.4rem' }, p: { xs: 1, sm: 1.25 }, scrollMarginTop: '10rem',
                          border: '2px solid', borderColor: step >= 0 ? '#ffc24b' : '#e9eff2', borderRadius: '6px', bgcolor: step >= 0 ? '#ffefcb' : '#e9eff2', color: 'primary.main', font: 'inherit', fontWeight: 700, fontSize: { xs: '0.96rem', lg: '1rem' }, lineHeight: 1.25, textAlign: 'left', cursor: 'pointer', transition: 'background-color 0.2s, border-color 0.2s, color 0.2s',
                          '& .ico': { p: 0.75, bgcolor: '#fff', transition: 'background-color 0.2s, color 0.2s' }, '&:hover': { borderColor: 'primary.main' }, '&:focus-visible': { outline: '3px solid #ffc24b', outlineOffset: '2px', boxShadow: '0 0 0 2px #153a4c' },
                        }, !lead && { [NARROW]: { flexDirection: 'column', alignItems: 'flex-start' } }, on && (fresh ? { '@media (min-width: 600px)': OPEN } : OPEN)]}
                      >
                        {p.icon}
                        <span>{p.name}{lead ? <Box component="span" sx={{ display: 'block', mt: 0.25, fontWeight: 500, fontSize: '0.92rem', opacity: 0.85 }}>{p.note}</Box> : null}</span>
                        {step >= 0 ? <Box component="span" sx={{ position: 'absolute', top: { xs: '-0.95rem', lg: '0.6rem' }, right: { xs: '0.4rem', lg: '0.6rem' }, bgcolor: 'secondary.main', color: 'primary.main', borderRadius: '4px', px: 0.9, py: 0.2, fontSize: '0.875rem', fontWeight: 800, whiteSpace: 'nowrap' }}>{ORDER[step]}</Box> : null}
                      </Box>
                    </Box>
                    <Box role="region" id={`panel-${p.slug}`} aria-labelledby={`part-${p.slug}`} hidden={!on} sx={{ gridColumn: '1 / -1', gridRow: { lg: 4 }, display: fresh ? { xs: 'none', sm: 'block' } : 'block', mb: { xs: 1, lg: 0 }, bgcolor: '#e9eff2', borderTop: '4px solid #153a4c', borderRadius: '6px', p: { xs: 2, sm: 3, xl: 4 } }}>{p.panel}</Box>
                  </Fragment>
                );
              })}
            </Fragment>
          );
        })}
      </Box>
    </>
  );
};
