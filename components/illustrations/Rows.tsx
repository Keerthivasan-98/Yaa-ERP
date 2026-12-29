import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import type { Line, Tone } from '@/content/proofs';
import { LIST } from '@/lib/styles';
import { Chip } from './Chip';
import { HOT, line, SMALL } from './styles';

/** The lines of a screen: a name with a note under it, and a value with a mark under that. */
export const Rows = ({ lines }: { lines: Line[] }) => (
  <Box component="ul" className="seq" sx={LIST}>
    {lines.map(([name, sub, value = '', mark, hot]) => {
      const [tone, words] = mark ? mark.split(/:(.*)/s) : [];
      return (
        <Box
          component="li"
          key={name}
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'center',
            px: 2.5,
            py: 1.6,
            borderTop: line,
            '&:first-of-type': { borderTop: 0 },
            ...(hot ? HOT : {}),
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ fontWeight: 700 }}>{name}</Box>
            <Box sx={{ color: 'text.secondary', fontSize: SMALL }}>{sub}</Box>
          </Box>
          <Box sx={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
            <Box sx={{ fontWeight: 700, mb: mark ? 0.5 : 0 }}>
              <Num>{value}</Num>
            </Box>
            {mark ? (
              <Chip tone={tone as Tone} onGold={hot}>
                {words}
              </Chip>
            ) : null}
          </Box>
        </Box>
      );
    })}
  </Box>
);
