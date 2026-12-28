'use client';
// Movement for cards and figures. The server sends the finished page, so search engines and visitors without
// JavaScript get the real content; this file only replays it as it scrolls into view. Styles are in globals.css.
import Box, { type BoxProps } from '@mui/material/Box';
import { useEffect, useLayoutEffect, useRef } from 'react';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** False until the first page has settled. After that, pages open without a reload. */
let booted = false;

/** Its direct children rise into place, a few at a time. Those below the first screen wait until they are scrolled to. */
export const Reveal = ({ className, ...props }: BoxProps & { component?: 'div' | 'dl' | 'figure' | 'ol' | 'ul' | 'tbody' }) => {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!ref.current || still()) return;
    // After a link click the browser has not scrolled back to the top yet, so measure from the top of the page.
    const offset = booted ? window.scrollY : 0;
    const below = ([...ref.current.children] as HTMLElement[]).filter((k) => k.getBoundingClientRect().top + offset > window.innerHeight * 0.95);
    const show = (k: HTMLElement, n: number) => { k.style.setProperty('--n', String(Math.min(n, 5))); delete k.dataset.hold; };
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, n) => { show(e.target as HTMLElement, n); seen.unobserve(e.target); });
    }, { rootMargin: '0px 0px -6% 0px' });
    below.forEach((k) => { k.dataset.hold = ''; seen.observe(k); });
    const settle = setTimeout(() => { booted = true; }, 0);
    return () => { clearTimeout(settle); seen.disconnect(); below.forEach((k) => { delete k.dataset.hold; }); };
  }, []);
  return <Box ref={ref} className={className ? `rv ${className}` : 'rv'} {...props} />;
};

/** Values that start with an amount: “₹12,980”, “240 strips”, “₹990 + ₹990”. Bill numbers, dates and names stay as they are. */
const COUNTS = /^[₹+−\s]*\d[^A-Z]*$/;
const at = (text: string, share: number) => text.replace(/\d[\d,]*(\.\d+)?/g, (n) => {
  const places = n.split('.')[1]?.length ?? 0;
  return (Number(n.replace(/,/g, '')) * share).toLocaleString('en-IN', { minimumFractionDigits: places, maximumFractionDigits: places });
});

/** A figure that counts up once, the first time it is seen. It always ends on exactly the text it was given. */
export const Num = ({ children }: { children: string | number }) => {
  const text = String(children);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !COUNTS.test(text) || still()) return;
    // On a slow connection the visitor may have read the figure already, so leave it alone.
    const alreadyRead = !booted && performance.now() > 3000 && el.getBoundingClientRect().top < window.innerHeight;
    if (alreadyRead) return;
    let frame = 0;
    const finish = () => { cancelAnimationFrame(frame); el.textContent = text; el.style.display = ''; el.style.minWidth = ''; el.style.textAlign = ''; };
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      // Hold the finished width, so nothing beside the figure moves while it counts.
      el.style.minWidth = `${el.getBoundingClientRect().width}px`;
      el.style.display = 'inline-block';
      el.style.textAlign = 'right';
      const from = performance.now();
      const tick = (now: number) => {
        const t = Math.min(Math.max(now - from, 0) / 1300, 1);
        if (t === 1) return finish();
        el.textContent = at(text, 1 - (1 - t) ** 4);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { rootMargin: '0px 0px -6% 0px' });
    seen.observe(el);
    return () => { seen.disconnect(); finish(); };
  }, [text]);
  // Short figures such as “+ ₹14,200” stay on one line in narrow columns.
  return <span ref={ref} style={COUNTS.test(text) && text.length < 15 ? { whiteSpace: 'nowrap' } : undefined}>{text}</span>;
};
