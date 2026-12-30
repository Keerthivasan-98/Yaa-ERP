'use client';
import ArrowUpward from '@mui/icons-material/ArrowUpward';
import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';
import { COLOR } from '@/lib/tokens';

/** The arrow that floats at the lower right once a visitor has scrolled down a screen. On wide screens it stands in the side gutter, so it covers no text. */
export const ToTop = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const look = () => setShown(window.scrollY > window.innerHeight);
    look();
    window.addEventListener('scroll', look, { passive: true });
    return () => window.removeEventListener('scroll', look);
  }, []);
  const up = () => {
    // The button hides at the top, so the keyboard goes on from the logo.
    document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  };
  return (
    <Box
      component="button"
      type="button"
      aria-label="Back to top"
      title="Back to top"
      className="no-print"
      onClick={up}
      sx={{
        position: 'fixed',
        zIndex: 1000,
        right: { xs: '0.75rem', lg: 'calc((clamp(1rem, 4vw, 8rem) - 2.75rem) / 2)' },
        // Above the chat badge (components/chat/ChatLauncher.tsx)
        bottom: 'calc(5.75rem + env(safe-area-inset-bottom))',
        width: '2.75rem',
        height: '2.75rem',
        display: 'grid',
        placeItems: 'center',
        p: 0,
        cursor: 'pointer',
        border: `2px solid ${COLOR.ink}`,
        borderRadius: '4px',
        bgcolor: 'secondary.main',
        color: 'primary.main',
        boxShadow: '0 0.6rem 1.2rem -0.5rem rgba(6, 22, 31, 0.6)',
        visibility: shown ? 'visible' : 'hidden',
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(0.75rem)',
        transition: 'opacity 0.25s, transform 0.25s, visibility 0.25s, background-color 0.2s',
        // The open chat stands here
        'body:has(dialog[open]) &': { visibility: 'hidden' },
        '&:hover': { bgcolor: '#fff' },
        '&:hover svg': { transform: 'translateY(-0.15rem)' },
        '& svg': { transition: 'transform 0.2s' },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          transform: 'none',
          '& svg, &:hover svg': { transition: 'none', transform: 'none' },
        },
      }}
    >
      <ArrowUpward aria-hidden />
    </Box>
  );
};
