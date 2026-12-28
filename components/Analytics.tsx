'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { TextLink } from './links';
import { GA_ID, startAnalytics, track } from '@/lib/analytics';

const KEY = 'yaa_erp_analytics_consent';

/** On the privacy page: saying no must be as easy as saying yes was. Removes the choice and the cookies, and the notice asks again. */
export const CookieChoice = () => {
  const again = () => {
    try { localStorage.removeItem(KEY); } catch { /* storage blocked: nothing was saved */ }
    const parts = window.location.hostname.split('.');
    const names = document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n.startsWith('_ga'));
    for (const name of names) for (const domain of ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
    window.location.reload();
  };
  return GA_ID ? <Button variant="outlined" onClick={again} sx={{ mt: 2.5 }}>Change my cookie choice</Button> : null;
};

/** Google Analytics loads only after the visitor accepts. Without a measurement ID nothing is shown or loaded. */
export const Analytics = () => {
  const [consent, setConsent] = useState<'unknown' | 'ask' | 'yes' | 'no'>('unknown');
  const path = usePathname();
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* storage blocked: ask again next time */ }
    setConsent(saved === 'yes' || saved === 'no' ? saved : 'ask');
  }, []);
  // The queue starts before Google’s script arrives, so early events are kept.
  useEffect(() => {
    if (consent !== 'yes' || !GA_ID) return;
    startAnalytics();
    const [, first, second] = path.split('/');
    if (second && first.endsWith('-management')) track('module_view', { suite: first, module: second });
    else if (['ai-copilot', 'whatsapp-integration', 'security-and-roles'].includes(first)) track('module_view', { suite: 'platform', module: first });
  }, [consent, path]);
  const choose = (v: 'yes' | 'no') => { try { localStorage.setItem(KEY, v); } catch { /* storage blocked */ } setConsent(v); };
  if (!GA_ID) return null;
  return (
    <>
      {consent === 'yes' ? (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      ) : null}
      {consent === 'ask' ? (
        <Paper role="region" aria-label="Cookie choice" sx={{ position: 'fixed', zIndex: 1300, left: 16, right: 16, bottom: 16, maxWidth: 460, p: 2.5, border: '1px solid #b9cbd4', boxShadow: '0 20px 40px -16px rgba(14,42,56,.4)' }}>
          <Box sx={{ mb: 1.5 }}>We’d like to use Google Analytics cookies to see which pages are useful. The site works the same if you say no. <TextLink href="/privacy#cookies">More about cookies</TextLink></Box>
          <Box sx={{ display: 'flex', gap: 1 }}><Button variant="contained" onClick={() => choose('yes')}>Allow</Button><Button variant="outlined" onClick={() => choose('no')}>No thanks</Button></Box>
        </Paper>
      ) : null}
    </>
  );
};
