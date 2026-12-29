/** “2026-12-29” as “29 December 2026”. For pages made on the server: the browser’s date formatter is slow to start. */
export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
