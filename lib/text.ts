/** Keeps “e-way”, “GSTR-1” and “follow-up” on one line. */
export const whole = (text: string) => text.replace(/\b(e|GSTR|follow)-(?=\w)/gi, '$1\u2011');

/** For headings and questions. “A”, “an” and “I” stay with the word after them too, so no line ends with one. */
export const title = (text: string) => whole(text).replace(/\b(an?|I) (?=\S)/gi, '$1\u00a0');
