'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { Bench } from '@/components/tools/Bench';
import { TextBox } from '@/components/tools/TextBox';
import { whole } from '@/lib/text';
import { COLOR } from '@/lib/tokens';
import { TextLink } from './links';

export interface Entry {
  name: string;
  text: string;
  /** Other words people may type for it. */ also?: string;
  /** The page that says more, and the words for its link. */ href?: string;
  more?: string;
}

/** The words of a text. “E-way” counts as e, way and eway, so it is found however it is typed. */
const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .split(/\s+/)
    .flatMap((w) => {
      const parts = w.split(/[^a-z0-9]+/).filter(Boolean);
      return parts.length > 1 ? [...parts, parts.join('')] : parts;
    });

/** Words that are in almost every question. They count only when nothing else was typed. */
const COMMON = new Set(
  'a an and are can do does erp for from have how i in is it me much my of on one or the to two use what when where which will with yaa you your'.split(
    ' ',
  ),
);

/** “shops” finds “shop”, and “expir” finds “expiry”. One or two letters must match exactly. */
const has = (words: string[], typed: string) =>
  words.some((w) =>
    typed.length > 2 ? w.startsWith(typed.length > 3 ? typed.replace(/s$/, '') : typed) : w === typed,
  );

/** Looks up one entry of a long page and shows it beside the box. It opens with an example already found. */
export const Finder = ({
  tool,
  label,
  tries,
  items,
}: {
  tool: string;
  label: string;
  tries: string[];
  items: Entry[];
}) => {
  const [query, setQuery] = useState(tries[0]);
  const [chosen, setChosen] = useState<Entry | null>(null);
  const look = (text: string) => {
    setQuery(text);
    setChosen(null);
  };

  const typed = wordsOf(query);
  const words = typed.every((w) => COMMON.has(w)) ? typed : typed.filter((w) => !COMMON.has(w));
  /** Every word that is found counts, and more so in the title or among the other words for it. Titles that begin with the first word come first. */
  const score = ({ name, text, also = '' }: Entry) => {
    const title = wordsOf(name);
    const best = [...title, ...wordsOf(also)];
    const rest = wordsOf(text);
    return (
      words.reduce((sum, w) => sum + (has(best, w) ? 6 : has(rest, w) ? 4 : 0), 0) +
      (words[0] && title.length && has([title[0]], words[0]) ? 1 : 0)
    );
  };
  const ranked = items
    .map((item) => ({ item, points: score(item) }))
    .filter((f) => f.points)
    .sort((a, b) => b.points - a.points);
  /** An answer that scores half as much as the best one only shares a word with it. */
  const found = ranked.filter((f) => f.points > ranked[0].points / 2).map((f) => f.item);
  const shown = chosen ?? found[0];
  const others = found.filter((f) => f !== shown).slice(0, 3);

  return (
    <Bench
      tool={tool}
      slip={
        <Box
          sx={{
            bgcolor: '#fff',
            color: 'text.primary',
            borderRadius: '2px',
            p: { xs: 2, sm: 2.5 },
            minHeight: { lg: '15rem' },
          }}
        >
          <Box role="status">
            {shown ? (
              <>
                <Box
                  component="p"
                  sx={{ m: 0, fontWeight: 800, fontSize: '1.15rem', lineHeight: 1.35, color: 'primary.main' }}
                >
                  {whole(shown.name)}
                </Box>
                <Box component="p" sx={{ m: 0, mt: 1 }}>
                  {whole(shown.text)}
                </Box>
                {shown.href ? (
                  <TextLink
                    href={shown.href}
                    event="cta_click"
                    place={tool}
                    sx={{ display: 'inline-block', mt: 1.25, py: 0.5, fontWeight: 700 }}
                  >
                    {shown.more}
                  </TextLink>
                ) : null}
              </>
            ) : (
              <Box component="p" sx={{ m: 0 }}>
                {query.trim() ? (
                  <>
                    Nothing here for “{query.trim()}”. <TextLink href="/contact">Ask us</TextLink>, and we’ll answer it.
                  </>
                ) : (
                  'Type a word, or pick one.'
                )}
              </Box>
            )}
          </Box>
          {others.length ? (
            <Box sx={{ mt: 2, pt: 1, borderTop: `1px solid ${COLOR.line}` }}>
              <Box sx={{ color: COLOR.caption, fontSize: '0.92rem', fontWeight: 600 }}>Also found</Box>
              {others.map((item) => (
                <Box
                  key={item.name}
                  component="button"
                  type="button"
                  onClick={() => setChosen(item)}
                  sx={{
                    display: 'block',
                    width: '100%',
                    minHeight: '2.75rem',
                    px: 0,
                    py: 0.75,
                    border: 0,
                    bgcolor: 'transparent',
                    font: 'inherit',
                    textAlign: 'left',
                    color: 'primary.main',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    textDecorationColor: COLOR.lineStrong,
                    textUnderlineOffset: '0.2em',
                    '&:hover': { textDecorationColor: 'currentcolor' },
                  }}
                >
                  {whole(item.name)}
                </Box>
              ))}
            </Box>
          ) : null}
        </Box>
      }
    >
      <TextBox label={label} value={query} onChange={look} maxLength={60} />
      <Box>
        <Box sx={{ mb: 1, color: COLOR.inkSoft }}>Or try one of these</Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {tries.map((t) => (
            <Button
              key={t}
              variant="outlined"
              color="inherit"
              aria-pressed={t === query}
              onClick={() => look(t)}
              sx={{
                px: 1.75,
                borderColor: 'rgba(183, 201, 210, 0.5)',
                '&[aria-pressed="true"]': {
                  bgcolor: 'secondary.main',
                  borderColor: 'secondary.main',
                  color: 'primary.main',
                },
              }}
            >
              {t}
            </Button>
          ))}
        </Box>
      </Box>
    </Bench>
  );
};
