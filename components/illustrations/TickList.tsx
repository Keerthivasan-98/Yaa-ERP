import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';
import { Chip } from './Chip';
import { line } from './styles';

export const TickList = ({ items, yes, no }: { items: [string, boolean][]; yes: string; no: string }) => (
  <Box sx={{ py: 0.5 }}>
    {items.map(([name, on]) => (
      <Box
        component="label"
        key={name}
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2.5,
          py: 1.1,
          borderTop: line,
          '&:first-of-type': { borderTop: 0 },
          '& .is': { display: 'none' },
          '&:has(:checked) .is': { display: 'inline' },
          '&:has(:checked) .not': { display: 'none' },
          '&:not(:has(:checked)) .what': { color: COLOR.caption, textDecoration: 'line-through' },
          '&:has(:focus-visible)': {
            outline: `3px solid ${COLOR.gold}`,
            outlineOffset: '-3px',
            boxShadow: `inset 0 0 0 5px ${COLOR.ink}`,
          },
        }}
      >
        <input className="tick" type="checkbox" defaultChecked={on} />
        <span aria-hidden>✓</span>
        <Box component="span" className="what" sx={{ flex: 1, minWidth: 0, fontWeight: 700 }}>
          {name}
        </Box>
        <span className="is">
          <Chip tone="good">{yes}</Chip>
        </span>
        <span className="not">
          <Chip tone="wait">{no}</Chip>
        </span>
      </Box>
    ))}
  </Box>
);
