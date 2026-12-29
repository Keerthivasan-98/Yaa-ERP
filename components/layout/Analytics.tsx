'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { TextLink } from '@/components/ui/links';
import { GA_ID, startAnalytics, track } from '@/lib/analytics';
import { COLOR } from '@/lib/tokens';

export const KEY = 'yaa_erp_analytics_consent';

/** Google Analytics loads only after the visitor accepts. Without a measurement ID nothing is shown or loaded. */
export const Analytics = () => {
  const [consent, setConsent] = useState<'unknown' | 'ask' | 'yes' | 'no'>('unknown');
  const path = usePathname();
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      /* storage blocked: ask again next time */
    }
    setConsent(saved === 'yes' || saved === 'no' ? saved : 'ask');
  }, []);
  // The queue starts before Google’s script arrives, so early events are kept.
  useEffect(() => {
    if (consent !== 'yes' || !GA_ID) return;
    startAnalytics();
    const [, first, second] = path.split('/');
    if (second && first.endsWith('-management')) track('module_view', { suite: first, module: second });
    else if (['ai-copilot', 'whatsapp-integration', 'security-and-roles'].includes(first))
      track('module_view', { suite: 'platform', module: first });
  }, [consent, path]);
  // Which parts of a page people reach. The names are taken from the headings before anyone types, so nothing personal is in them.
  useEffect(() => {
    if (consent !== 'yes' || !GA_ID) return;
    const names = new Map(
      [...document.querySelectorAll('main h2')].map((h) => [h, (h.textContent ?? '').trim().slice(0, 100)]),
    );
    const seen = new IntersectionObserver(
      (rows) => {
        for (const r of rows)
          if (r.isIntersecting) {
            seen.unobserve(r.target);
            track('section_view', { section: names.get(r.target) ?? '' });
          }
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    names.forEach((_, h) => seen.observe(h));
    const press = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href^="mailto:"]')) track('email_click');
    };
    document.addEventListener('click', press);
    return () => {
      seen.disconnect();
      document.removeEventListener('click', press);
    };
  }, [consent, path]);
  const choose = (v: 'yes' | 'no') => {
    try {
      localStorage.setItem(KEY, v);
    } catch {
      /* storage blocked */
    }
    setConsent(v);
  };
  if (!GA_ID) return null;
  return (
    <>
      {consent === 'yes' ? (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      ) : null}
      {consent === 'ask' ? (
        <Paper
          role="region"
          aria-label="Cookie choice"
          sx={{
            position: 'fixed',
            zIndex: 1300,
            left: 16,
            right: 16,
            bottom: 16,
            maxWidth: 460,
            p: 2.5,
            border: `1px solid ${COLOR.lineStrong}`,
            boxShadow: '0 20px 40px -16px rgba(14,42,56,.4)',
          }}
        >
          <Box sx={{ mb: 1.5 }}>
            We’d like to use Google Analytics cookies to see which pages are useful. The site works the same if you say
            no. <TextLink href="/privacy#cookies">More about cookies</TextLink>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="contained" onClick={() => choose('yes')}>
              Allow
            </Button>
            <Button variant="outlined" onClick={() => choose('no')}>
              No thanks
            </Button>
          </Box>
        </Paper>
      ) : null}
    </>
  );
};
