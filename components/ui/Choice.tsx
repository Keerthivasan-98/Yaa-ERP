import Box from '@mui/material/Box';
import type { SxProps } from '@mui/material/styles';
import type { ReactNode } from 'react';

type Props = {
  /** The same for every choice in a row. */
  name: string;
  checked: boolean;
  onChoose: () => void;
  /** Only where the row around it has no stylesheet of its own. */
  sx?: SxProps;
  children: ReactNode;
};

/** One button in a row of choices. It is a real radio button, so the arrow keys work. Its look is `.pick` in globals.css. */
export const Choice = ({ name, checked, onChoose, sx, children }: Props) => {
  const button = (
    <>
      <input className="pick" type="radio" name={name} checked={checked} onChange={onChoose} />
      <span>{children}</span>
    </>
  );
  return sx ? (
    <Box component="label" sx={sx}>
      {button}
    </Box>
  ) : (
    <label>{button}</label>
  );
};
