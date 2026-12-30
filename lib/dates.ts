/** “2026-12-29” as “29 December 2026”. For pages made on the server: the browser’s date formatter is slow to start. */
export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const two = (n: number) => String(n).padStart(2, '0');

/** A moment as the visitor’s clock shows it: “11:15 AM”. */
export const clock = (ms: number) => {
  const d = new Date(ms);
  return `${two(d.getHours() % 12 || 12)}:${two(d.getMinutes())} ${d.getHours() < 12 ? 'AM' : 'PM'}`;
};

/** The visitor’s own date of a moment: “2026-12-30”. */
export const isoDay = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};
