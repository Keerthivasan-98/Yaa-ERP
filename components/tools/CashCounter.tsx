'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { type KeyboardEvent, useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { cashClues, cashTotal, inWords, NOTES, num, plain, rupees } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import { Bench } from './Bench';
import { Field } from './Field';
import { type Row, Slip } from './Slip';

export const CashCounter = () => {
  const [counts, setCounts] = useState<Partial<Record<number, string>>>({});
  const [expected, setExpected] = useState('');
  const pieces = Object.fromEntries(NOTES.map((n) => [n, Math.floor(num(counts[n] ?? ''))]));
  const total = cashTotal(pieces);
  const books = num(expected);
  const gap = total - books;
  const verdict =
    !books || !total
      ? null
      : gap
        ? `${gap < 0 ? 'Short' : 'Over'} by ${rupees(Math.abs(gap))}`
        : 'It matches the books';
  const rows: Row[] = [
    ['Notes and coins', `${plain(NOTES.reduce((sum, n) => sum + pieces[n], 0))} pieces`],
    ...(books ? [['The books say', rupees(books)] as Row] : []),
  ];
  // The date is read when the button is drawn after a change, which is always in the visitor’s browser.
  const text = total
    ? [
        `Cash count, ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`,
        ...NOTES.filter((n) => pieces[n]).map((n) => `₹${n} × ${pieces[n]} = ${rupees(n * pieces[n])}`),
        `Total: ${rupees(total)}`,
        ...(books ? [`Books: ${rupees(books)}`] : []),
        ...(verdict ? [verdict] : []),
      ].join('\n')
    : '';

  /** Enter moves to the next box, so the drawer can be counted without touching the mouse. */
  const next = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Enter') return;
    const boxes = [...e.currentTarget.querySelectorAll('input')];
    boxes[boxes.indexOf(e.target as HTMLInputElement) + 1]?.focus();
  };

  return (
    <Bench
      tool="cash-counter"
      slip={
        <Slip
          title="Cash count"
          rows={rows}
          total={['In the drawer', rupees(total)]}
          words={total ? inWords(total) : 'Start with the ₹500 notes.'}
        >
          {verdict ? (
            <Box
              sx={{
                p: 1.5,
                mb: 2,
                borderRadius: '4px',
                bgcolor: gap ? (gap < 0 ? COLOR.badSoft : COLOR.warnSoft) : COLOR.goodSoft,
                color: gap ? (gap < 0 ? COLOR.bad : COLOR.warn) : COLOR.good,
              }}
            >
              <Box role="status" sx={{ fontWeight: 800, fontSize: '1.1rem' }}>
                {verdict}
              </Box>
              {gap ? (
                <Box sx={{ mt: 0.75, color: 'text.primary' }}>
                  Look for:
                  <Box component="ul" sx={{ m: 0, mt: 0.5, pl: 2.25, display: 'grid', gap: 0.5 }}>
                    {cashClues(total, books).map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </Box>
                </Box>
              ) : null}
            </Box>
          ) : null}
          {total ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <CopyButton size="small" text={text} label="Copy the count" />
              <Button
                size="small"
                onClick={() => {
                  setCounts({});
                  setExpected('');
                }}
              >
                Clear
              </Button>
            </Box>
          ) : null}
        </Slip>
      }
    >
      <Box onKeyDown={next} sx={{ display: 'grid', gap: 1 }}>
        {NOTES.map((n) => (
          <Box
            key={n}
            component="label"
            sx={{
              display: 'grid',
              gridTemplateColumns: '3.6rem minmax(3.5rem, 1fr) minmax(5.25rem, auto)',
              alignItems: 'center',
              gap: 1.25,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <Box component="span" sx={{ fontWeight: 800, textAlign: 'right' }}>
              ₹{n} ×
            </Box>
            <Box
              component="input"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={5}
              placeholder="0"
              enterKeyHint="next"
              value={counts[n] ?? ''}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setCounts((all) => ({ ...all, [n]: e.target.value }))}
              sx={{
                width: '100%',
                height: '2.6rem',
                border: 0,
                borderRadius: '4px',
                px: 1.5,
                font: 'inherit',
                fontWeight: 700,
                color: 'text.primary',
                bgcolor: '#fff',
                '&:focus': { outline: `3px solid ${COLOR.gold}`, outlineOffset: '1px' },
                '&::placeholder': { color: '#6d7b83', fontWeight: 400 },
              }}
            />
            <Box
              component="span"
              sx={{ textAlign: 'right', color: pieces[n] ? '#fff' : COLOR.inkSoft, fontWeight: pieces[n] ? 700 : 400 }}
            >
              {rupees(n * pieces[n])}
            </Box>
          </Box>
        ))}
        <Box sx={{ mt: 1 }}>
          <Field
            label="What should be there?"
            before="₹"
            placeholder="Cash balance in your books"
            value={expected}
            onChange={setExpected}
          />
        </Box>
      </Box>
    </Bench>
  );
};
