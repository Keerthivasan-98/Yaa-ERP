import ArrowForward from '@mui/icons-material/ArrowForward';
import type { SvgIconProps } from '@mui/material/SvgIcon';

/** The arrow on a card that is a link. It moves a little when the card is pointed at (`.go` in globals.css). */
export const GoArrow = ({ sx }: Pick<SvgIconProps, 'sx'>) => <ArrowForward aria-hidden className="go" sx={sx} />;
