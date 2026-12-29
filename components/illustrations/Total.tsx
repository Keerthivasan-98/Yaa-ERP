import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';

export const Total = ({ name, value }: { name: string; value: string }) => (
  <Box
    className="gold"
    style={{ '--i': 14 } as object}
    sx={{
      display: 'flex',
      justifyContent: 'space-between',
      gap: 2,
      px: 2.5,
      py: 1.4,
      color: 'primary.main',
      fontWeight: 800,
      fontVariantNumeric: 'tabular-nums',
    }}
  >
    <span>{name}</span>
    <Num>{value}</Num>
  </Box>
);
