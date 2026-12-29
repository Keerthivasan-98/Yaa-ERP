import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import { COLOR } from '@/lib/tokens';
import { line, mono, TEXT } from './styles';
import { Total } from './Total';

/** A document as a slip of paper. */
export const Paper = ({
  title,
  no,
  rows,
  total,
}: {
  title: string;
  no: string;
  rows: [string, string][];
  total?: [string, string];
}) => (
  <Box
    className="tilt"
    sx={{
      bgcolor: '#fff',
      color: 'text.primary',
      borderRadius: '2px',
      px: 2.5,
      py: 2,
      fontSize: TEXT,
      fontVariantNumeric: 'tabular-nums',
      boxShadow: '0 1rem 2rem -1rem rgba(14, 42, 56, 0.45)',
    }}
  >
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: 2,
        pb: 1,
        borderBottom: `2.5px solid ${COLOR.ink}`,
      }}
    >
      <Box sx={{ fontWeight: 800, fontSize: '1.15em', color: 'primary.main' }}>{title}</Box>
      <Box sx={{ ...mono, color: COLOR.note }}>{no}</Box>
    </Box>
    <div className="seq">
      {rows.map(([k, v]) => (
        <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1, borderBottom: line }}>
          <span>{k}</span>
          <Box component="b" sx={{ whiteSpace: 'nowrap' }}>
            <Num>{v}</Num>
          </Box>
        </Box>
      ))}
    </div>
    {total ? (
      <Box sx={{ mt: 1.25, mx: -1 }}>
        <Total name={total[0]} value={total[1]} />
      </Box>
    ) : null}
  </Box>
);
