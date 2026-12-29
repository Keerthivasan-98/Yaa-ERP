'use client';
import { useEffect, useRef } from 'react';
import { prefersStill, visit } from '@/lib/motion';

/** Values that start with an amount: “₹12,980”, “240 strips”, “₹990 + ₹990”. Bill numbers, dates and names stay as they are. */
const COUNTS = /^[₹+−\s]*\d[^A-Z]*$/;

/** One formatter for each number of decimals. Making a new one for every frame is slow. */
const formats: Intl.NumberFormat[] = [];

const at = (text: string, share: number) =>
  text.replace(/\d[\d,]*(\.\d+)?/g, (n) => {
    const places = n.split('.')[1]?.length ?? 0;
    formats[places] ??= new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: places,
      maximumFractionDigits: places,
    });
    return formats[places].format(Number(n.replace(/,/g, '')) * share);
  });

/** A figure that counts up once, the first time it is seen. It always ends on exactly the text it was given. */
export const Num = ({ children }: { children: string | number }) => {
  const text = String(children);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !COUNTS.test(text) || prefersStill()) return;
    // On a slow connection the visitor may have read the figure already, so leave it alone.
    let alreadyRead = !visit.settled && performance.now() > 3000;
    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      el.textContent = text;
      el.style.display = '';
      el.style.minWidth = '';
      el.style.textAlign = '';
    };
    const seen = new IntersectionObserver(
      ([e]) => {
        const read = alreadyRead;
        alreadyRead = false;
        if (!e.isIntersecting) return;
        seen.disconnect();
        if (read) return;
        // Hold the finished width, so nothing beside the figure moves while it counts.
        el.style.minWidth = `${el.getBoundingClientRect().width}px`;
        el.style.display = 'inline-block';
        el.style.textAlign = 'right';
        const from = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max(now - from, 0) / 900, 1);
          if (t === 1) return finish();
          el.textContent = at(text, 1 - (1 - t) ** 4);
          frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      finish();
    };
  }, [text]);
  // Short figures such as “+ ₹14,200” stay on one line in narrow columns.
  return (
    <span ref={ref} style={COUNTS.test(text) && text.length < 15 ? { whiteSpace: 'nowrap' } : undefined}>
      {text}
    </span>
  );
};
