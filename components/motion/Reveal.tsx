'use client';
import Box, { type BoxProps } from '@mui/material/Box';
import { useEffect, useRef } from 'react';
import { prefersStill, visit } from '@/lib/motion';

/** Its direct children rise into place, a few at a time. Those below the first screen wait until they are scrolled to. */
export const Reveal = ({
  className,
  ...props
}: BoxProps & { component?: 'div' | 'dl' | 'figure' | 'ol' | 'ul' | 'tbody' }) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || prefersStill()) return;
    const asleep = !('awake' in document.documentElement.dataset) && !!ref.current.closest('.later');
    const kids = [...ref.current.children] as HTMLElement[];
    const show = (k: HTMLElement, n: number) => {
      k.style.setProperty('--n', String(Math.min(n, 5)));
      delete k.dataset.hold;
    };
    const first = new Set<Element>(kids);
    // The first report says where each child is, without making the browser measure the page. Children further down are hidden until they are reached.
    const seen = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          const k = e.target as HTMLElement;
          if (first.delete(k)) {
            // In a section that is not laid out yet (.later in globals.css) a child has no size.
            const below = e.rootBounds ? e.boundingClientRect.top >= e.rootBounds.bottom : false;
            if (!e.isIntersecting && (below || (asleep && !e.boundingClientRect.height))) k.dataset.hold = '';
            else seen.unobserve(k);
          } else if (e.isIntersecting) {
            show(k, n++);
            seen.unobserve(k);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    kids.forEach((k) => seen.observe(k));
    const settle = setTimeout(() => {
      visit.settled = true;
    }, 0);
    return () => {
      clearTimeout(settle);
      seen.disconnect();
      kids.forEach((k) => {
        delete k.dataset.hold;
      });
    };
  }, []);
  return <Box ref={ref} className={className ? `rv ${className}` : 'rv'} {...props} />;
};
