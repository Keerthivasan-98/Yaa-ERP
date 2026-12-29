import { COLOR } from '@/lib/tokens';

export const line = `1px solid ${COLOR.line}`;

/** Text in a picture. Small print is never under 14px. */
export const TEXT = { xs: '0.92rem', sm: '0.94rem', xl: '1rem' };

export const SMALL = '0.875rem';

export const mono = { fontFamily: 'var(--font-mono), monospace' };

/** The line of a picture that matters most. */
export const HOT = { bgcolor: COLOR.goldSoft, boxShadow: `inset 4px 0 ${COLOR.gold}` };
