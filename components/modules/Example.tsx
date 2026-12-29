import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Num } from '@/components/motion/Num';
import { Reveal } from '@/components/motion/Reveal';
import { SampleNote } from '@/components/ui/SampleNote';
import type { ModuleContent } from '@/content/modules';
import { COLOR } from '@/lib/tokens';

/** A worked example, printed on a slip that comes out of the edge of the section. */
export const Example = ({ title, rows, note }: ModuleContent['example']) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1.25fr)' },
      columnGap: 'clamp(2rem, 5vw, 7rem)',
      rowGap: 3,
      alignItems: 'center',
    }}
  >
    <Box>
      <Typography variant="h2" sx={{ textWrap: 'balance' }}>
        {title}
      </Typography>
      <Typography sx={{ mt: 2, fontSize: { md: '1.12rem' }, maxWidth: '36rem' }}>{note}</Typography>
      <SampleNote>Example with made-up figures.</SampleNote>
    </Box>
    <Reveal sx={{ filter: 'drop-shadow(0 1rem 1.25rem rgba(14, 42, 56, 0.2))' }}>
      <div className="slot">
        <Box
          className="feed torn"
          sx={{ bgcolor: '#fff', px: { xs: 2, sm: 3.5, lg: 4.5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 4, sm: 5 } }}
        >
          <Box
            component="table"
            sx={{
              width: '100%',
              borderCollapse: 'collapse',
              fontVariantNumeric: 'tabular-nums',
              fontSize: { xs: '1rem', sm: '1.08rem', xl: '1.15rem' },
              '& th, & td': {
                py: { xs: 1.35, sm: 1.6 },
                px: { xs: 1, sm: 1.5 },
                borderBottom: `1px dashed ${COLOR.lineStrong}`,
                verticalAlign: 'baseline',
              },
              '& th': { textAlign: 'left', fontWeight: 500 },
              '& td': { textAlign: 'right', fontWeight: 700 },
              '& .gold > *': { color: 'primary.main', fontWeight: 800, borderBottom: 0 },
            }}
          >
            <tbody>
              {rows.map(([k, v], i) => (
                <tr key={k} className={i === rows.length - 1 ? 'gold' : undefined} style={{ '--i': 24 } as object}>
                  <th scope="row">{k}</th>
                  <td>
                    <Num>{v}</Num>
                  </td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </div>
    </Reveal>
  </Box>
);
