import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';

/** A small table to keep by the till. Numbers are worked out by the same functions as the tool. */
export const Reckoner = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <Box
    component="table"
    sx={{
      width: '100%',
      borderCollapse: 'collapse',
      bgcolor: '#fff',
      border: `1px solid ${COLOR.lineCool}`,
      fontVariantNumeric: 'tabular-nums',
      fontSize: 'clamp(0.875rem, 0.45rem + 1.9vw, 1.05rem)',
      '& th, & td': { px: 'clamp(0.3rem, 1.8vw, 1.5rem)', py: { xs: 1.1, md: 1.4 }, textAlign: 'right' },
      '& th:first-of-type': { textAlign: 'left' },
      '& thead th': { bgcolor: 'primary.main', color: '#fff', fontWeight: 700, verticalAlign: 'bottom' },
      '& tbody tr': { borderTop: `1px solid ${COLOR.line}` },
      '& tbody tr:nth-of-type(even)': { bgcolor: COLOR.mist },
    }}
  >
    <thead>
      <tr>
        {head.map((h) => (
          <th key={h} scope="col">
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([first, ...cells]) => (
        <tr key={first}>
          <th scope="row">{first}</th>
          {cells.map((c, i) => (
            <td key={i}>{c}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </Box>
);
