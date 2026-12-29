'use client';
import Box from '@mui/material/Box';
import { useLayoutEffect, useRef, useState } from 'react';
import { TextLink } from '@/components/ui/links';
import { useToolUse } from '@/hooks/useToolUse';
import { prefersStill } from '@/lib/motion';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';

export type Balance = { id: string; name: string; from: number; unit?: string; part: string; href: string };

export type EntryKind = { name: string; text: string; moves: Record<string, number> };

const say = (n: number, unit?: string) => (unit ? `${Math.abs(n)} ${unit}` : `₹${Math.abs(n).toLocaleString('en-IN')}`);

const TITLE = 'clamp(1.1rem, 1rem + 0.6vw, 1.6rem)';

const signed = (n: number, unit?: string) => (n < 0 ? '−' : '') + say(n, unit);

/** A balance that runs from its old figure to the new one. */
const Running = ({ value, unit }: { value: number; unit?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  useLayoutEffect(() => {
    const el = ref.current;
    const from = shown.current;
    if (!el || from === value || prefersStill()) {
      shown.current = value;
      return;
    }
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const t = Math.min(Math.max(now - began, 0) / 600, 1);
      shown.current = Math.round(from + (value - from) * (1 - (1 - t) ** 3));
      el.textContent = signed(shown.current, unit);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    tick(began);
    return () => cancelAnimationFrame(frame);
  }, [value, unit]);
  return <span ref={ref}>{signed(value, unit)}</span>;
};

/** Tick what happened today, and see which balances move. Every entry goes in once; clearing the tick takes it out again. */
export const OneEntry = ({ entries, balances, note }: { entries: EntryKind[]; balances: Balance[]; note: string }) => {
  const [made, setMade] = useState<string[]>([entries[0].name]);
  const [report] = useToolUse('one-entry');
  const toggle = (name: string) => {
    report();
    setMade((m) => (m.includes(name) ? m.filter((x) => x !== name) : [...m, name]));
  };
  const moves = balances.map((b) =>
    entries.filter((e) => made.includes(e.name)).reduce((sum, e) => sum + (e.moves[b.id] ?? 0), 0),
  );
  const touched = balances.filter((b) => entries.some((e) => made.includes(e.name) && e.moves[b.id])).length;

  return (
    <Box
      sx={{
        display: { xs: 'flex', md: 'grid' },
        flexDirection: 'column',
        gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1.35fr)', lg: 'minmax(0, 1fr) minmax(0, 1.7fr)' },
        gap: { xs: 2.5, md: 4, lg: 6 },
      }}
    >
      <Box
        component="fieldset"
        sx={{
          m: 0,
          p: 0,
          border: 0,
          minWidth: 0,
          display: 'grid',
          gridTemplateColumns: { sm: '1fr 1fr', md: '1fr' },
          gap: 1,
          '& input': { scrollMarginTop: { xs: '26rem', md: '6rem' } },
        }}
      >
        <Box component="legend" sx={{ p: 0, mb: 1.5, fontWeight: 700, fontSize: TITLE, letterSpacing: '-0.02em' }}>
          What happened today?
        </Box>
        {entries.map((e) => (
          <Box
            component="label"
            key={e.name}
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              minHeight: '3.25rem',
              px: 1.5,
              py: 1,
              borderRadius: '4px',
              bgcolor: 'primary.light',
              lineHeight: 1.35,
              transition: 'background-color 0.2s, color 0.2s',
              '&:hover': { bgcolor: '#285a72' },
              '&:has(:checked)': { bgcolor: COLOR.goldSoft, color: 'text.primary' },
              '&:has(:focus-visible)': { outline: `3px solid ${COLOR.gold}`, outlineOffset: '2px' },
            }}
          >
            <input className="tick" type="checkbox" checked={made.includes(e.name)} onChange={() => toggle(e.name)} />
            <span aria-hidden>✓</span>
            <Box component="span" sx={{ minWidth: 0 }}>
              <b>{e.name}</b>
              <Box component="span" sx={{ display: 'block', fontSize: '0.92rem', opacity: 0.85 }}>
                {e.text}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          order: { xs: -1, md: 0 },
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'primary.main',
          '@media (max-width: 899.95px) and (min-height: 600px)': {
            position: 'sticky',
            top: '4.4rem',
            zIndex: 1,
            py: 1.5,
          },
        }}
      >
        <Box
          role="status"
          sx={{ mb: 1.5, fontWeight: 700, fontSize: TITLE, letterSpacing: '-0.02em', color: 'secondary.main' }}
        >
          {made.length
            ? `${made.length} ${made.length === 1 ? 'entry' : 'entries'} made. ${touched} ${touched === 1 ? 'balance' : 'balances'} moved.`
            : 'Nothing entered, so nothing has moved.'}
        </Box>
        <Box
          component="ul"
          sx={{
            ...LIST,
            display: 'grid',
            flex: 1,
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: { xs: 0.75, sm: 1.5 },
            '@media (max-width: 359.95px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
          }}
        >
          {balances.map((b, i) => {
            const moved = moves[i] !== 0;
            return (
              <Box
                component="li"
                key={b.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  minWidth: 0,
                  borderRadius: '6px',
                  p: { xs: 1, sm: 2, xl: 3 },
                  bgcolor: moved ? '#fff' : 'primary.light',
                  color: moved ? 'text.primary' : '#fff',
                  transition: 'background-color 0.35s, color 0.35s',
                }}
              >
                <Box
                  sx={{
                    lineHeight: 1.3,
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    minHeight: { xs: '2.6em', sm: 0 },
                    color: moved ? 'text.secondary' : COLOR.inkSoft,
                    transition: 'color 0.35s',
                  }}
                >
                  {b.name}
                </Box>
                <Box
                  sx={{
                    mt: 0.75,
                    fontWeight: 800,
                    fontSize: 'clamp(1.05rem, 0.7rem + 1.5vw, 2.3rem)',
                    letterSpacing: '-0.035em',
                    lineHeight: 1.15,
                    fontVariantNumeric: 'tabular-nums',
                    whiteSpace: 'nowrap',
                    color: moved ? 'primary.main' : '#fff',
                  }}
                >
                  <Running value={b.from + moves[i]} unit={b.unit} />
                </Box>
                <Box sx={{ mt: { xs: 0.5, sm: 1.25 }, mb: { xs: 0, sm: 1.5 }, minHeight: '1.8rem' }}>
                  <Box
                    component="span"
                    sx={
                      moved
                        ? {
                            display: 'inline-block',
                            bgcolor: 'secondary.main',
                            color: 'primary.main',
                            borderRadius: '4px',
                            px: { xs: 0.6, sm: 1 },
                            py: 0.15,
                            fontWeight: 800,
                            fontSize: { xs: '0.875rem', sm: '0.92rem' },
                            whiteSpace: 'nowrap',
                          }
                        : { fontSize: { xs: '0.875rem', sm: '0.92rem' }, color: COLOR.inkSoft }
                    }
                  >
                    {moved ? `${moves[i] > 0 ? '+' : '−'} ${say(moves[i], b.unit)}` : 'No change'}
                  </Box>
                </Box>
                <TextLink
                  href={b.href}
                  color="inherit"
                  sx={{
                    display: { xs: 'none', sm: 'block' },
                    mt: 'auto',
                    alignSelf: 'flex-start',
                    py: 0.5,
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {b.part}
                </TextLink>
              </Box>
            );
          })}
        </Box>
        <Box sx={{ mt: 1.5, fontSize: '0.88rem', color: COLOR.inkSoft }}>{note}</Box>
      </Box>
    </Box>
  );
};
