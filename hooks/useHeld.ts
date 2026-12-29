'use client';
import { useLayoutEffect, useRef } from 'react';

/** When something closes above a tapped element, the page would jump. Give the element to the returned function just before the change, and it stays under the finger. */
export const useHeld = (change: unknown) => {
  const held = useRef<{ el: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    if (!held.current) return;
    const { el, top } = held.current;
    held.current = null;
    const moved = el.getBoundingClientRect().top - top;
    if (moved) window.scrollBy({ top: moved, behavior: 'instant' });
  }, [change]);
  return (el: HTMLElement) => {
    held.current = { el, top: el.getBoundingClientRect().top };
  };
};
