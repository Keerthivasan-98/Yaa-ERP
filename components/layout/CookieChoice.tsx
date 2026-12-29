'use client';
import Button from '@mui/material/Button';
import { GA_ID } from '@/lib/analytics';
import { KEY } from './Analytics';

/** On the privacy page: saying no must be as easy as saying yes was. Removes the choice and the cookies, and the notice asks again. */
export const CookieChoice = () => {
  const again = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage blocked: nothing was saved */
    }
    const parts = window.location.hostname.split('.');
    const names = document.cookie
      .split('; ')
      .map((c) => c.split('=')[0])
      .filter((n) => n.startsWith('_ga'));
    for (const name of names)
      for (const domain of ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)])
        document.cookie = `${name}=; path=/; max-age=0${domain}`;
    window.location.reload();
  };
  return GA_ID ? (
    <Button variant="outlined" onClick={again} sx={{ mt: 2.5 }}>
      Change my cookie choice
    </Button>
  ) : null;
};
