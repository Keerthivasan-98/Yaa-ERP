type Params = Record<string, string | number | boolean>;

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';

type GaWindow = { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

/** Sets up the GA4 queue once. Call only after the visitor has accepted analytics. */
export const startAnalytics = () => {
  const w = window as unknown as GaWindow;
  if (w.gtag) return;
  const queue = (w.dataLayer ??= []);
  // GA4 only reads `arguments` objects, not arrays.
  w.gtag = function gtag() {
    queue.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', GA_ID);
};

/** Sends a GA4 event. Does nothing until the visitor has accepted analytics. */
export const track = (name: string, params: Params = {}) => {
  if (typeof window === 'undefined') return;
  (window as unknown as GaWindow).gtag?.('event', name, params);
};
