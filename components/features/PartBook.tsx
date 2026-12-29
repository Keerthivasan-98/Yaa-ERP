'use client';
import Box from '@mui/material/Box';
import { Fragment, type ReactNode, useEffect, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import { useHeld } from '@/hooks/useHeld';
import { useToolUse } from '@/hooks/useToolUse';
import { COLOR } from '@/lib/tokens';

export type Part = {
  slug: string;
  name: string;
  icon: ReactNode;
  panel: ReactNode;
};

type Group = { name: string; text: string; parts: Part[] };

const from = (width: number) => window.matchMedia(`(min-width: ${width}px)`).matches;

/** On the wide board every group has a line for its name, then its tiles two by two. */
const linesOf = (g: Group) => 1 + Math.ceil(g.parts.length / 2);

/** Where a tile is too narrow for the icon and the name side by side. */
const NARROW = '@media (max-width: 359.95px), (min-width: 600px) and (max-width: 779.95px)';

const ORDER = ['Start here', 'Next', 'Then'];

const OPEN = {
  bgcolor: 'primary.main',
  borderColor: 'primary.main',
  color: '#fff',
  '& .ico': { bgcolor: 'primary.light', color: 'secondary.main' },
};

/**
 * Every module as a tile on one board. From 1200px the open one fills a panel beside the tiles; on smaller screens it opens under its own row of tiles.
 * All panels are in the page from the start, so search engines read them. Picking a business marks the three modules it starts with.
 */
export const PartBook = ({ groups, trades }: { groups: Group[]; trades: { name: string; slugs: string[] }[] }) => {
  const first = groups[0].parts[0].slug;
  const [open, setOpen] = useState<string | null>(first);
  const [trade, setTrade] = useState(-1);
  /** Until the page has started, a phone shows the first part closed although it is sent open. */
  const [fresh, setFresh] = useState(true);
  const hold = useHeld(open);
  const [report, used] = useToolUse('open-a-part');
  const start = trades[trade]?.slugs ?? [];
  const lines = groups.map(linesOf);
  const total = lines.reduce((a, b) => a + b);

  // Phones start with all tiles closed, so the whole board can be seen at once. The wide board always has one open.
  useEffect(() => {
    const fit = () => setOpen((o) => (from(1200) ? (o ?? first) : from(600) || used.current ? o : null));
    fit();
    setFresh(false);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [first]);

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
    if (!from(1200))
      requestAnimationFrame(() => {
        const tile = document.getElementById(`part-${slug}`);
        if (
          tile &&
          (tile.getBoundingClientRect().bottom > window.innerHeight * 0.6 || tile.getBoundingClientRect().top < 80)
        )
          tile.scrollIntoView();
      });
  };

  return (
    <>
      <Box
        component="fieldset"
        sx={{
          m: 0,
          mb: { xs: 4, md: 5 },
          p: 0,
          border: 0,
          minWidth: 0,
          display: 'grid',
          gridTemplateColumns: { lg: 'auto 1fr' },
          alignItems: 'center',
          columnGap: 3,
        }}
      >
        <Box component="legend" sx={{ p: 0, mb: { xs: 1.25, lg: 0 }, float: { lg: 'left' }, fontWeight: 700 }}>
          What do you run?
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', sm: `repeat(${trades.length + 1}, 1fr)` },
            gap: 0.5,
            bgcolor: 'primary.main',
            borderRadius: '6px',
            p: 0.5,
            '& > :first-of-type': { gridColumn: { xs: trades.length % 2 ? 'auto' : 'span 2', sm: 'auto' } },
          }}
        >
          {[{ name: 'Just looking' }, ...trades].map((t, i) => (
            <Choice
              key={t.name}
              name="trade"
              checked={trade === i - 1}
              onChoose={() => choose(i - 1)}
              sx={{ position: 'relative', minHeight: '2.75rem' }}
            >
              {t.name}
            </Choice>
          ))}
        </Box>
      </Box>

      {/* `dense` lets the tiles after an open panel fill the row above it. */}
      <Box
        sx={{
          display: 'grid',
          gridAutoFlow: 'dense',
          gridTemplateColumns: {
            xs: '1fr 1fr',
            sm: 'repeat(4, 1fr)',
            lg: 'repeat(2, 1fr) 2.6fr',
          },
          gridTemplateRows: { lg: `repeat(${total}, auto) 1fr` },
          gap: 1,
          '& > *': { minWidth: 0 },
        }}
      >
        {groups.map((g, n) => {
          const top = 1 + lines.slice(0, n).reduce((a, b) => a + b, 0);
          /** With an odd number, the first tile is two wide, so the rows end level. */
          const odd = g.parts.length % 2;
          return (
            <Fragment key={g.name}>
              <Box
                sx={{
                  gridColumn: { xs: '1 / -1', lg: '1 / span 2' },
                  gridRow: { lg: top },
                  mt: n ? { xs: 2.5, lg: 1.5 } : 0,
                  mb: 0.5,
                }}
              >
                <Box
                  component="h3"
                  sx={{ m: 0, fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3 }}
                >
                  {g.name}
                </Box>
                <Box sx={{ fontSize: '0.96rem', color: 'text.secondary' }}>{g.text}</Box>
              </Box>
              {g.parts.map((p, i) => {
                const on = p.slug === open;
                const step = start.indexOf(p.slug);
                const cell = i ? i + odd : 0;
                const lead = odd && !i;
                return (
                  <Fragment key={p.slug}>
                    <Box
                      component="h4"
                      sx={{
                        m: 0,
                        font: 'inherit',
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0, 1fr)',
                        gridColumn: {
                          xs: lead ? 'span 2' : 'auto',
                          lg: lead ? '1 / span 2' : 1 + (cell % 2),
                        },
                        gridRow: { lg: top + 1 + Math.floor(cell / 2) },
                      }}
                    >
                      <Box
                        component="button"
                        type="button"
                        id={`part-${p.slug}`}
                        aria-expanded={on}
                        aria-controls={`panel-${p.slug}`}
                        onClick={(e) => show(p.slug, e.currentTarget)}
                        sx={[
                          {
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.25,
                            minHeight: '3.6rem',
                            p: { xs: 1, sm: 1.25 },
                            scrollMarginTop: '10rem',
                            border: '2px solid',
                            borderColor: step >= 0 ? COLOR.gold : COLOR.panel,
                            borderRadius: '6px',
                            bgcolor: step >= 0 ? COLOR.goldSoft : COLOR.panel,
                            color: 'primary.main',
                            font: 'inherit',
                            fontWeight: 700,
                            fontSize: { xs: '0.96rem', lg: '1.02rem' },
                            lineHeight: 1.25,
                            textAlign: 'left',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s, border-color 0.2s, color 0.2s',
                            '& .ico': { p: 0.75, bgcolor: '#fff', transition: 'background-color 0.2s, color 0.2s' },
                            '&:hover': { borderColor: 'primary.main' },
                            '&:focus-visible': {
                              outline: `3px solid ${COLOR.gold}`,
                              outlineOffset: '2px',
                              boxShadow: `0 0 0 2px ${COLOR.ink}`,
                            },
                          },
                          !lead && { [NARROW]: { flexDirection: 'column', alignItems: 'flex-start' } },
                          on && (fresh ? { '@media (min-width: 600px)': OPEN } : OPEN),
                        ]}
                      >
                        {p.icon}
                        <span>{p.name}</span>
                        {step >= 0 ? (
                          <Box
                            component="span"
                            sx={{
                              position: 'absolute',
                              top: '-0.95rem',
                              right: '0.4rem',
                              bgcolor: 'secondary.main',
                              color: 'primary.main',
                              borderRadius: '4px',
                              px: 0.9,
                              py: 0.2,
                              fontSize: '0.875rem',
                              fontWeight: 800,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {ORDER[step]}
                          </Box>
                        ) : null}
                      </Box>
                    </Box>
                    <Box
                      role="region"
                      id={`panel-${p.slug}`}
                      aria-labelledby={`part-${p.slug}`}
                      hidden={!on}
                      sx={{
                        gridColumn: { xs: '1 / -1', lg: 3 },
                        gridRow: { lg: `1 / span ${total + 1}` },
                        display: fresh ? { xs: 'none', sm: 'block' } : 'block',
                        mb: { xs: 1, lg: 0 },
                        ml: { lg: 2 },
                        bgcolor: COLOR.panel,
                        borderTop: `4px solid ${COLOR.ink}`,
                        borderRadius: '6px',
                        p: { xs: 2, sm: 3, xl: 4 },
                      }}
                    >
                      {p.panel}
                    </Box>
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
