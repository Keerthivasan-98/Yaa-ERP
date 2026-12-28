'use client';
import { useEffect, useEffectEvent, useRef } from 'react';
import { track } from '@/lib/analytics';

/** Plays a few steps by itself when the picture comes into view, so visitors see that it moves. It ends within five seconds, and the first touch stops it. */
export const usePlay = (tool: string, step: () => void, times: number, every = 950) => {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const used = useRef(false);
  const next = useEffectEvent(step);
  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let left = times;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      timer.current = setInterval(() => { if (left-- > 0) next(); else clearInterval(timer.current); }, every);
    }, { threshold: 0.6 });
    seen.observe(ref.current);
    return () => { seen.disconnect(); clearInterval(timer.current); };
  }, [times, every]);
  /** Call it when the visitor touches the picture. */
  const touched = () => {
    clearInterval(timer.current);
    if (!used.current) track('tool_use', { tool });
    used.current = true;
  };
  return [ref, touched] as const;
};
