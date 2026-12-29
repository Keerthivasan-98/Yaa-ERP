'use client';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import Box from '@mui/material/Box';
import { type ReactNode, useState } from 'react';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';
import { EnquiryForm } from './EnquiryForm';

export type Topic = { name: string; show: string; bring: string; icon: ReactNode };

const legend = { p: 0, mb: 1.5, fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' };

/** The visitor ticks what they want to see, and a slip beside the form becomes the plan for their demo. `children` are the words at the top of the page. */
export const DemoPlanner = ({ topics, children }: { topics: Topic[]; children: ReactNode }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const [who, setWho] = useState({ name: '', business: '' });
  const [sent, setSent] = useState(false);
  const [lines] = useAutoAnimate<HTMLOListElement>();
  const plan = topics.filter((t) => picked.includes(t.name));
  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'minmax(0, 1fr)',
          md: 'minmax(0, 1fr) minmax(0, 1.15fr)',
          lg: 'minmax(0, 1fr) minmax(0, 1.25fr)',
        },
        gridTemplateRows: { md: 'auto 1fr' },
        columnGap: { md: 5, lg: 9 },
        rowGap: { xs: 4, md: 5 },
      }}
    >
      <Box>{children}</Box>

      <Box
        sx={{
          gridColumn: { md: 2 },
          gridRow: { md: '1 / span 2' },
          alignSelf: 'start',
          bgcolor: '#fff',
          border: `1px solid ${COLOR.line}`,
          borderRadius: '6px',
          p: { xs: 2, sm: 3, lg: 4 },
        }}
      >
        <EnquiryForm form="demo" topics={plan.map((t) => t.name)} onChange={setWho} onSent={() => setSent(true)}>
          <Box component="fieldset" sx={{ m: 0, mb: 3, p: 0, border: 0, minWidth: 0 }}>
            <Box component="legend" sx={legend}>
              1. What should we show you?
            </Box>
            <Box
              sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(max(8.75rem, 40%), 1fr))', gap: 1 }}
            >
              {topics.map((t) => (
                <Box
                  component="label"
                  key={t.name}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    minHeight: '3.25rem',
                    p: { xs: 1.25, sm: 1.5 },
                    border: `1px solid ${COLOR.lineStrong}`,
                    borderRadius: '4px',
                    lineHeight: 1.3,
                    transition: 'background-color 0.2s, border-color 0.2s',
                    '&:hover': { borderColor: 'primary.main' },
                    '&:has(:checked)': {
                      bgcolor: COLOR.goldSoft,
                      borderColor: COLOR.gold,
                      boxShadow: `inset 0 0 0 1px ${COLOR.gold}`,
                    },
                    '&:has(:focus-visible)': {
                      outline: `3px solid ${COLOR.gold}`,
                      outlineOffset: '2px',
                      boxShadow: `0 0 0 2px ${COLOR.ink}`,
                    },
                  }}
                >
                  <input
                    className="tick"
                    type="checkbox"
                    checked={picked.includes(t.name)}
                    onChange={() => toggle(t.name)}
                  />
                  <span aria-hidden>✓</span>
                  <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                    <b>{t.name}</b>
                    <Box
                      component="span"
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        mt: 0.25,
                        fontSize: '0.88rem',
                        color: 'text.secondary',
                      }}
                    >
                      {t.show}
                    </Box>
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'none', xl: 'block' } }}>
                    {t.icon}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ ...legend, mb: 0 }}>2. Who should we call?</Box>
        </EnquiryForm>
      </Box>

      <Box
        component="section"
        aria-label="Your demo plan"
        sx={{
          position: { md: 'sticky' },
          top: '6.5rem',
          alignSelf: 'start',
          maxWidth: { md: '34rem' },
          filter: 'drop-shadow(0 1rem 1.25rem rgba(14, 42, 56, 0.22))',
        }}
      >
        <Box className="torn" sx={{ bgcolor: '#fff', px: { xs: 2, sm: 3 }, pt: 2.5, pb: 4 }}>
          <Box sx={{ color: COLOR.note }}>Your demo plan</Box>
          <Box
            sx={{
              mt: 0.5,
              pb: 1.25,
              borderBottom: `2.5px solid ${COLOR.ink}`,
              fontWeight: 800,
              fontSize: { xs: '1.45rem', sm: '1.7rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              color: 'primary.main',
              overflowWrap: 'anywhere',
            }}
          >
            {who.business.trim() || who.name.trim() || 'Your shop'}
          </Box>
          <Box component="ol" ref={lines} sx={{ ...LIST, minHeight: '9.5rem' }}>
            {plan.map((t, i) => (
              <Box
                component="li"
                key={t.name}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '1.5rem 1fr',
                  py: 1.1,
                  borderBottom: `1px solid ${COLOR.line}`,
                  lineHeight: 1.4,
                }}
              >
                <b>{i + 1}</b>
                <span>
                  <b>{t.name}</b>
                  <Box component="span" sx={{ display: 'block', fontSize: '0.92rem', color: 'text.secondary' }}>
                    Have ready: {t.bring}
                  </Box>
                </span>
              </Box>
            ))}
            {plan.length
              ? null
              : [1, 2, 3].map((n) => (
                  <Box
                    component="li"
                    key={n}
                    aria-hidden
                    sx={{
                      height: '3.15rem',
                      display: 'flex',
                      alignItems: 'center',
                      borderBottom: `1px dashed ${COLOR.lineStrong}`,
                      color: COLOR.note,
                    }}
                  >
                    {n === 1 ? 'What you tick is listed here' : ''}
                  </Box>
                ))}
          </Box>
          <Box
            role="status"
            sx={{ mt: 2, px: 1.5, py: 1.1, bgcolor: 'secondary.main', color: 'primary.main', fontWeight: 800 }}
          >
            {sent
              ? 'Sent. We’ll call you to fix a time.'
              : plan.length
                ? `${plan.length} ${plan.length === 1 ? 'thing' : 'things'} to see. Add your number to book it.`
                : 'Tick a box to start your plan.'}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
