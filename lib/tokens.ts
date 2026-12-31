/**
 * Every colour of the site, in one place. Components use `COLOR.gold`. Stylesheets use the same name as
 * `var(--mui-palette-brand-gold)`, because lib/theme.ts hands this list to the theme. White is written as #fff.
 */
export const COLOR = {
  /** The dark blue of the logo, for dark sections, buttons and headings. */
  ink: '#153a4c',
  inkDark: '#0e2a38',
  inkRaised: '#1f4a5f',
  /** Quiet text on ink. */
  inkSoft: '#b7c9d2',

  /** The mark of the brand: whatever matters most in a picture. */
  gold: '#ffc24b',
  goldDark: '#f0ae2c',
  goldSoft: '#ffefcb',

  text: '#14242d',
  textSoft: '#494949',
  /** Notes and small print. */
  note: '#4a5a63',
  caption: '#5a6870',
  /** Placeholders and marks that should stay in the background. */
  faint: '#8a979e',

  /** Quiet panels, from light to dark. */
  mist: '#f2f5f7',
  panel: '#e9eff2',
  tint: '#e1ebef',
  tintStrong: '#dce6ea',
  page: '#efefef',

  /** Lines, from light to dark. */
  line: '#dddddd',
  lineCool: '#cfd8dc',
  lineBlue: '#c9d6dc',
  lineStrong: '#b9cbd4',

  /** Bars and drawings. */
  sky: '#7fb2c8',
  steel: '#5a8296',

  good: '#116a33',
  goodSoft: '#e1f0e5',
  warn: '#8a5100',
  warnSoft: '#f7edd8',
  bad: '#c0262d',
  badSoft: '#f9e3e3',
} as const;

/** From this width the whole menu fits in the header. Narrower screens get the menu button. */
export const FULL_MENU = '@media (min-width: 1024px)';
