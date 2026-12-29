'use client';
import { useEffect } from 'react';

/** Tells the card or picture under the pointer where the pointer is, from 0 to 1. The light and the tilt in globals.css follow it. */
export const Pointer = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = (e.target as Element | null)?.closest?.<HTMLElement>('.lift, .tilt');
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty('--px', ((e.clientX - box.left) / box.width).toFixed(3));
        card.style.setProperty('--py', ((e.clientY - box.top) / box.height).toFixed(3));
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return null;
};
