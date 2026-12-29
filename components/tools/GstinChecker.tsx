'use client';
import Cancel from '@mui/icons-material/Cancel';
import CheckCircle from '@mui/icons-material/CheckCircle';
import OpenInNew from '@mui/icons-material/OpenInNew';
import RemoveCircle from '@mui/icons-material/RemoveCircleOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { readGstin } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import { Bench } from './Bench';
import { TextBox } from './TextBox';

/** Made up: the digits of a real PAN start from 0001. */
const SAMPLE = '33AAAPA0000A1ZE';

const LOOK = {
  good: { Icon: CheckCircle, color: COLOR.good, bgcolor: COLOR.goodSoft },
  bad: { Icon: Cancel, color: COLOR.bad, bgcolor: COLOR.badSoft },
  empty: { Icon: RemoveCircle, color: COLOR.caption, bgcolor: COLOR.panel },
  typing: { Icon: RemoveCircle, color: COLOR.caption, bgcolor: COLOR.panel },
};

export const GstinChecker = () => {
  const [typed, setTyped] = useState(SAMPLE);
  const { value, wrong, parts, verdict, message } = readGstin(typed);
  const look = LOOK[verdict];
  return (
    <Bench
      tool="gstin-checker"
      slip={
        <Box sx={{ bgcolor: '#fff', color: 'text.primary', borderRadius: '2px', p: { xs: 2, sm: 2.5 } }}>
          <Box component="dl" sx={{ m: 0 }}>
            {parts.map((p) => {
              const { Icon, color } = LOOK[p.state];
              return (
                <Box
                  key={p.name}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    columnGap: 1.5,
                    alignItems: 'center',
                    py: 1.1,
                    borderBottom: `1px solid ${COLOR.line}`,
                  }}
                >
                  <Box component="dt" sx={{ fontWeight: 700 }}>
                    {p.name}{' '}
                    <Box
                      component="span"
                      sx={{ fontFamily: 'var(--font-mono), monospace', fontWeight: 400, color: 'text.secondary' }}
                    >
                      {value.slice(p.from, p.to)}
                    </Box>
                  </Box>
                  <Icon aria-hidden sx={{ color, gridRow: 'span 2' }} />
                  <Box component="dd" sx={{ m: 0, fontSize: '0.92rem', color: 'text.secondary' }}>
                    {p.says}
                  </Box>
                </Box>
              );
            })}
          </Box>
          <Box
            role="status"
            sx={{
              display: 'flex',
              gap: 1.25,
              mt: 2,
              p: 1.5,
              borderRadius: '4px',
              bgcolor: look.bgcolor,
              color: look.color,
              fontWeight: 600,
            }}
          >
            <look.Icon aria-hidden />
            <span>{message}</span>
          </Box>
        </Box>
      }
    >
      <TextBox label="GST number" value={typed} onChange={setTyped} mono maxLength={24} placeholder="15 characters" />
      <Box aria-hidden sx={{ display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gap: '3px' }}>
        {Array.from({ length: 15 }, (_, i) => {
          const part = parts.find((p) => i < p.to)!;
          const state = i === wrong ? 'bad' : value[i] ? (part.state === 'empty' ? 'typing' : part.state) : 'empty';
          return (
            <Box
              key={i}
              sx={{
                height: '2.6rem',
                display: 'grid',
                placeItems: 'center',
                borderRadius: '3px',
                ml: i === part.from && i ? '3px' : 0,
                fontFamily: 'var(--font-mono), monospace',
                fontSize: { xs: '0.95rem', md: '1rem' },
                transition: 'background-color 0.2s',
                bgcolor:
                  state === 'bad'
                    ? COLOR.badSoft
                    : state === 'good'
                      ? 'secondary.main'
                      : value[i]
                        ? '#fff'
                        : 'primary.light',
                color: state === 'bad' ? COLOR.bad : 'primary.main',
              }}
            >
              {value[i] ?? ''}
            </Box>
          );
        })}
      </Box>
      {value === SAMPLE ? (
        <Box sx={{ color: COLOR.inkSoft }}>This one is made up. Type or paste yours over it.</Box>
      ) : null}
      <Box>
        <Button
          component="a"
          href="https://services.gst.gov.in/services/searchtp"
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          color="secondary"
          endIcon={<OpenInNew />}
        >
          Open the GST portal
        </Button>
        <Box sx={{ mt: 1, fontSize: '0.88rem', color: COLOR.inkSoft }}>
          Opens the government’s Search Taxpayer page.
        </Box>
      </Box>
    </Bench>
  );
};
