import { COLOR } from '@/lib/tokens';

export const LABEL = { display: 'block', p: 0, mb: 0.75, fontWeight: 600 } as const;

export const BOX = {
  display: 'flex',
  alignItems: 'center',
  gap: 0.75,
  bgcolor: '#fff',
  color: 'text.primary',
  borderRadius: '4px',
  px: 1.5,
  height: '3.1rem',
  fontSize: '1.2rem',
  fontWeight: 700,
  '&:focus-within': { outline: `3px solid ${COLOR.gold}`, outlineOffset: '2px' },
} as const;

export const INPUT = {
  flex: 1,
  width: '100%',
  minWidth: 0,
  height: '100%',
  p: 0,
  border: 0,
  outline: 0,
  bgcolor: 'transparent',
  font: 'inherit',
  color: 'inherit',
  '&::placeholder': { color: '#6d7b83', fontWeight: 400 },
} as const;
