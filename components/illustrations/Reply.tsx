import Box from '@mui/material/Box';
import type { Answer } from '@/content/answers';
import { COLOR } from '@/lib/tokens';
import { BarChart } from './BarChart';
import { ColumnChart } from './ColumnChart';

/** What AI Copilot says back. */
export const Reply = ({ say, rows, bars, cols }: Answer) => (
  <>
    <Box component="p" sx={{ m: 0 }}>
      {say}
    </Box>
    {rows ? (
      <Box
        component="ul"
        className="seq"
        sx={{
          listStyle: 'none',
          m: 0,
          mt: 1,
          p: 0,
          fontVariantNumeric: 'tabular-nums',
          '& > li': {
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            py: 0.75,
            borderTop: `1px solid ${COLOR.lineBlue}`,
          },
        }}
      >
        {rows.map(([k, v]) => (
          <li key={k}>
            <span>{k}</span>
            <Box component="b" sx={{ whiteSpace: 'nowrap' }}>
              {v}
            </Box>
          </li>
        ))}
      </Box>
    ) : null}
    {bars ? (
      <Box sx={{ mt: 0.75 }}>
        <BarChart of={bars} flat />
      </Box>
    ) : null}
    {cols ? (
      <Box sx={{ mt: 0.5 }}>
        <ColumnChart of={cols} flat />
      </Box>
    ) : null}
  </>
);
