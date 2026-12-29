import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';
import { mono, SMALL } from './styles';

export const Spreadsheet = ({ cells: [head, ...rows] }: { cells: string[][] }) => (
  <Box
    component="table"
    sx={{
      width: '100%',
      borderCollapse: 'collapse',
      ...mono,
      fontSize: { xs: SMALL, sm: '0.92rem' },
      '& th, & td': {
        textAlign: 'right',
        px: { xs: 1, sm: 1.5 },
        py: 1,
        border: `1px solid ${COLOR.lineCool}`,
        whiteSpace: 'nowrap',
      },
      '& th': { bgcolor: COLOR.panel },
      '& :is(th, td):nth-of-type(-n + 2)': { textAlign: 'left' },
    }}
  >
    <thead>
      <tr>
        {head.map((c) => (
          <th key={c} scope="col">
            {c}
          </th>
        ))}
      </tr>
    </thead>
    <tbody className="seq">
      {rows.map((r) => (
        <tr key={r[1]}>
          {r.map((c, i) => (
            <td key={i}>{c}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </Box>
);
