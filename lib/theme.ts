'use client';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette { ink: { main: string; strong: string; raised: string; soft: string; line: string }; gold: { main: string }; tint: { main: string; strong: string } }
  interface PaletteOptions { ink?: Palette['ink']; gold?: Palette['gold']; tint?: Palette['tint'] }
}

/** Colours, corners and type come from the YAA ERP app (src/styles/tokens.css in the app repository). */
export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: '#153a4c', dark: '#0e2a38', light: '#1f4a5f', contrastText: '#ffffff' },
    secondary: { main: '#ffc24b', dark: '#f0ae2c', contrastText: '#153a4c' },
    success: { main: '#116a33' }, warning: { main: '#8a5100' }, error: { main: '#c0262d' }, info: { main: '#1d4ed8' },
    background: { default: '#efefef', paper: '#ffffff' },
    text: { primary: '#14242d', secondary: '#494949' },
    divider: '#dddddd',
    ink: { main: '#153a4c', strong: '#0e2a38', raised: '#1f4a5f', soft: '#b7c9d2', line: 'rgba(183, 201, 210, 0.22)' },
    gold: { main: '#ffc24b' },
    tint: { main: '#e1ebef', strong: '#dce6ea' },
  },
  // Spacing follows the fluid root font size set in globals.css, so gaps grow with the text on large screens.
  spacing: '0.5rem',
  shape: { borderRadius: 4 },
  // The keyboard mark of globals.css, for MUI’s own controls. Menu rows draw it inside their edge, because the menu would cut it off.
  focusVisible: { outlineColor: '#ffc24b', outlineWidth: 3, outlineOffset: 3, boxShadow: '0 0 0 3px #153a4c', insetOverrides: { boxShadow: 'inset 0 0 0 5px #153a4c' } },
  typography: {
    fontFamily: 'var(--font-archivo), system-ui, sans-serif',
    h1: { fontWeight: 800, fontSize: 'clamp(1.85rem, 1.1rem + 3.6vw, 5rem)', lineHeight: 1.08, letterSpacing: '-0.04em' },
    h2: { fontWeight: 800, fontSize: 'clamp(1.6rem, 1.15rem + 1.7vw, 3rem)', lineHeight: 1.14, letterSpacing: '-0.03em' },
    h3: { fontWeight: 700, fontSize: 'clamp(1.1rem, 1.02rem + 0.3vw, 1.35rem)', lineHeight: 1.3, letterSpacing: '-0.015em', textWrap: 'balance' },
    body1: { fontSize: '1.03rem', lineHeight: 1.62, textWrap: 'pretty' },
    body2: { fontSize: '0.94rem', lineHeight: 1.55 },
    button: { fontWeight: 700, fontSize: '1rem', textTransform: 'none', letterSpacing: 0 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, disableFocusRipple: true }, styleOverrides: { root: { borderRadius: 4, minHeight: '2.875rem', paddingInline: '1.25rem' }, sizeSmall: { fontSize: '0.94rem' }, sizeLarge: { fontSize: '1.05rem' } } },
    MuiIconButton: { defaultProps: { disableFocusRipple: true } },
    // Full-width pages: only the side gutter limits the content.
    MuiContainer: { defaultProps: { maxWidth: false }, styleOverrides: { root: { '&&': { paddingLeft: 'clamp(1rem, 4vw, 8rem)', paddingRight: 'clamp(1rem, 4vw, 8rem)' } } } },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { rounded: { borderRadius: 6 } } },
    MuiAccordion: {
      defaultProps: { disableGutters: true, square: true },
      styleOverrides: { root: { background: 'var(--tint, #fff)', borderRadius: 6, marginBottom: '0.5rem', transition: 'box-shadow 0.25s', boxShadow: 'inset 0 0 #ffc24b', '&::before': { display: 'none' }, '&.Mui-expanded': { boxShadow: 'inset 5px 0 #ffc24b' } } },
    },
    MuiAccordionSummary: { styleOverrides: { root: { padding: '0 1.25rem 0 1.5rem', minHeight: '3.75rem', borderRadius: 6 }, content: { margin: '0.9rem 0.75rem 0.9rem 0' }, expandIconWrapper: { color: '#153a4c', '&.Mui-expanded': { transform: 'rotate(45deg)' } } } },
    MuiAccordionDetails: { styleOverrides: { root: { padding: '0 1.5rem 1.35rem', maxWidth: '50rem' } } },
  },
});
