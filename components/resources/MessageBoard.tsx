'use client';
import WhatsApp from '@mui/icons-material/WhatsApp';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { Field } from '@/components/tools/Field';
import { Pick } from '@/components/tools/Pick';
import { TextBox } from '@/components/tools/TextBox';
import { CopyButton } from '@/components/ui/CopyButton';
import type { Blank, Lang, LANGS, MESSAGE_GROUPS } from '@/content/messages';
import { track } from '@/lib/analytics';
import { num, rupees } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';

const EMPTY: Record<Blank, string> = { name: '', amount: '', bill: '', date: '', shop: '' };

/** Twelve messages that share five blanks. Filling a blank once fills it in every message and language. */
export const MessageBoard = ({ groups, langs }: { groups: typeof MESSAGE_GROUPS; langs: typeof LANGS }) => {
  const [lang, setLang] = useState<Lang>('en');
  const [values, setValues] = useState(EMPTY);
  const set = (blank: Blank) => (value: string) => setValues((all) => ({ ...all, [blank]: value }));

  const filled = (blank: Blank, l: Lang) => {
    const value = values[blank].trim();
    if (blank === 'amount') return num(value) ? rupees(num(value)) : '';
    // “31 December”, “31 டிசம்பர்” or “31 दिसंबर”
    if (blank === 'date')
      return value ? new Date(`${value}T00:00`).toLocaleDateString(`${l}-IN`, { day: 'numeric', month: 'long' }) : '';
    return value;
  };
  /** The message cut at its blanks: plain words, and what stands in each blank. */
  const pieces = (text: string, l: (typeof LANGS)[number]) =>
    `${text}\n{shop}`.split(/(\{\w+\})/).map((piece) => {
      const blank = piece.match(/^\{(\w+)\}$/)?.[1] as Blank | undefined;
      return blank ? { blank, text: filled(blank, l.id) || l.blanks[blank] } : { text: piece };
    });
  const current = langs.find((l) => l.id === lang)!;

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { md: '19rem 1fr' },
        gap: { xs: 5, md: 4, lg: 6 },
        alignItems: 'start',
      }}
    >
      <Box
        sx={{
          position: { md: 'sticky' },
          top: '5.5rem',
          bgcolor: 'primary.main',
          color: '#fff',
          borderRadius: '6px',
          p: { xs: 2, sm: 3 },
          display: 'grid',
          gridTemplateColumns: { sm: '1fr 1fr', md: '1fr' },
          gap: 2,
        }}
      >
        <Box sx={{ gridColumn: '1 / -1' }}>
          <Typography component="h2" variant="h3">
            Fill this in once
          </Typography>
          <Box sx={{ mt: 0.5, color: COLOR.inkSoft }}>Every message updates. Nothing is sent to us.</Box>
        </Box>
        <Box sx={{ gridColumn: '1 / -1' }}>
          <Pick label="Language" value={lang} onChange={setLang} options={langs.map((l) => [l.id, l.name])} />
        </Box>
        <TextBox label="Customer’s name" value={values.name} onChange={set('name')} maxLength={60} />
        <Field label="Amount" before="₹" value={values.amount} onChange={set('amount')} />
        <TextBox label="Bill number" value={values.bill} onChange={set('bill')} maxLength={16} />
        <TextBox label="Date" type="date" value={values.date} onChange={set('date')} />
        <Box sx={{ gridColumn: '1 / -1' }}>
          <TextBox label="Your shop’s name" value={values.shop} onChange={set('shop')} maxLength={60} />
        </Box>
      </Box>
      <Box sx={{ minWidth: 0, display: 'grid', gap: { xs: 6, md: 8 } }}>
        {groups.map((g) => (
          <Box
            component="section"
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-title`}
            sx={{ scrollMarginTop: '6rem' }}
          >
            <Typography id={`${g.id}-title`} variant="h2">
              {g.title}
            </Typography>
            <Typography sx={{ mt: 1, mb: 3, color: 'text.secondary', maxWidth: '44rem' }}>{g.text}</Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { sm: '1fr 1fr', md: '1fr', lg: '1fr 1fr', xl: 'repeat(3, 1fr)' },
                gap: 2,
                ...(g.items.length % 2
                  ? { '& > :last-child': { gridColumn: { sm: '1 / -1', md: 'auto', lg: '1 / -1', xl: 'auto' } } }
                  : {}),
              }}
            >
              {g.items.map((m) => {
                const text = pieces(m.text[lang], current)
                  .map((p) => p.text)
                  .join('');
                const used = (how: string) => track('template_copy', { template: m.id, language: lang, how });
                return (
                  <Box
                    component="article"
                    key={m.id}
                    id={m.id}
                    sx={{
                      scrollMarginTop: '6rem',
                      display: 'flex',
                      flexDirection: 'column',
                      bgcolor: '#fff',
                      border: `1px solid ${COLOR.line}`,
                      borderRadius: '6px',
                      p: { xs: 2, sm: 2.5 },
                      '&:target': { borderColor: 'primary.main', boxShadow: `0 0 0 3px ${COLOR.gold}` },
                    }}
                  >
                    <Typography component="h3" variant="h3">
                      {m.when}
                    </Typography>
                    {langs.map((l) => (
                      <Box
                        component="p"
                        key={l.id}
                        lang={l.id}
                        hidden={l.id !== lang}
                        sx={{
                          m: 0,
                          mt: 1.5,
                          p: 2,
                          bgcolor: COLOR.tint,
                          borderRadius: '6px 6px 6px 0',
                          whiteSpace: 'pre-line',
                          overflowWrap: 'anywhere',
                          lineHeight: 1.7,
                        }}
                      >
                        {pieces(m.text[l.id], l).map((p, i) =>
                          p.blank ? (
                            <Box
                              component="mark"
                              key={i}
                              sx={{
                                bgcolor: 'secondary.main',
                                color: 'primary.main',
                                px: 0.5,
                                borderRadius: '2px',
                                fontWeight: 600,
                                boxDecorationBreak: 'clone',
                                WebkitBoxDecorationBreak: 'clone',
                              }}
                            >
                              {p.text}
                            </Box>
                          ) : (
                            p.text
                          ),
                        )}
                      </Box>
                    ))}
                    <Typography variant="body2" sx={{ mt: 1.75, mb: 2, color: 'text.secondary' }}>
                      <Box component="b" sx={{ color: 'text.primary' }}>
                        Why it works:
                      </Box>{' '}
                      {m.why}
                    </Typography>
                    <Box sx={{ mt: 'auto', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      <CopyButton text={text} onCopied={() => used('copy')} sx={{ flex: '1 1 auto' }} />
                      <Button
                        component="a"
                        href={`https://wa.me/?text=${encodeURIComponent(text)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        startIcon={<WhatsApp />}
                        onClick={() => used('whatsapp')}
                        sx={{ flex: '1 1 auto' }}
                      >
                        Open in WhatsApp
                      </Button>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
