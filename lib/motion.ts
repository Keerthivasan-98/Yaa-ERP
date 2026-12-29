/** True when the visitor asked their device for less motion. */
export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** `settled` is false until the first page has settled. After that, pages open without a reload. */
export const visit = { settled: false };
