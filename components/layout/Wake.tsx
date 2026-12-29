'use client';
import { useEffect } from 'react';

const idle = (run: () => void) =>
  window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 2000 }) : window.setTimeout(run, 60);

/** Runs before the first paint. After a reload, a step back or a link to a part of the page, the browser goes to a place further down, so the real heights are needed at once. */
export const WAKE_EARLY =
  "if(location.hash||(performance.getEntriesByType('navigation')[0]||{}).type!=='navigate')document.documentElement.dataset.awake=''";

/** On the first visit, sections below the screen (`.later` in globals.css) are not laid out, so that the first screen is ready sooner. This lays them out one by one, whenever the browser has nothing else to do. Pages opened after that are complete at once. */
export const Wake = () => {
  useEffect(() => {
    const root = document.documentElement;
    if ('awake' in root.dataset) return;
    const parts = [...document.querySelectorAll<HTMLElement>('.later')];
    const next = () => {
      const part = parts.shift();
      if (!part) {
        root.dataset.awake = '';
        return;
      }
      part.style.contentVisibility = 'visible';
      // Let the browser draw this one before the next.
      requestAnimationFrame(() => idle(next));
    };
    const start = () => idle(next);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }, []);
  return null;
};
