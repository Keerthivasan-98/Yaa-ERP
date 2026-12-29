import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import type { Shot } from '@/content/proofs';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';
import { HOT } from './styles';

/** One measure, so one colour. The bar the picture is about is darker and sits on gold. */
export const BarChart = ({ of, flat }: { of: Extract<Shot, { bars: string }>['of']; flat?: boolean }) => {
  const most = Math.max(...of.map((b) => b[1]));
  return (
    <Box component="ul" className="seq" sx={{ ...LIST, py: flat ? 0 : 1 }}>
      {of.map(([name, value, text, hot]) => (
        <Box
          component="li"
          key={name}
          sx={{
            px: flat ? 0 : 2.5,
            py: flat ? 0.75 : 1.1,
            ...(hot ? HOT : {}),
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontVariantNumeric: 'tabular-nums' }}>
            <span>{name}</span>
            <b>
              <Num>{text}</Num>
            </b>
          </Box>
          <Box
            aria-hidden
            className="grow-x"
            sx={{
              mt: 0.75,
              height: '0.625rem',
              width: `${(value / most) * 100}%`,
              bgcolor: hot ? 'primary.main' : COLOR.steel,
              borderRadius: '0 4px 4px 0',
            }}
          />
        </Box>
      ))}
    </Box>
  );
};
