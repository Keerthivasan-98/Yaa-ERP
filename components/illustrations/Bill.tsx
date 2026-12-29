import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import { Reveal } from '@/components/motion/Reveal';
import { COLOR } from '@/lib/tokens';
import { Chip } from './Chip';
import { line, mono, SMALL } from './styles';

/** The text and the HSN column follow the width of the bill itself, so it fits any column. Never under 14px. */
export const Bill = () => {
  const items = [
    ['Ceiling fan 1200 mm', '8414', '4', '2,150.00', '8,600.00'],
    ['LED batten 20 W', '9405', '10', '240.00', '2,400.00'],
  ];
  const totals = [
    ['Taxable value', '11,000.00'],
    ['CGST 9%', '990.00'],
    ['SGST 9%', '990.00'],
  ];
  return (
    <Reveal component="figure" sx={{ m: 0, containerType: 'inline-size' }}>
      <div className="slot">
        <Box
          className="feed tilt"
          sx={{
            bgcolor: '#fff',
            color: COLOR.text,
            p: 'clamp(1.1rem, 5cqi, 1.75rem)',
            fontSize: 'clamp(0.875rem, 0.62rem + 0.9cqi, 1.05rem)',
            borderRadius: '2px',
            boxShadow: '0 24px 50px -18px rgba(14, 42, 56, 0.45)',
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: 2,
              pb: 2,
              borderBottom: `2.5px solid ${COLOR.ink}`,
            }}
          >
            <Box>
              <Box sx={{ fontWeight: 800, fontSize: '1.15em' }}>Sample Traders</Box>
              <Box sx={{ color: COLOR.textSoft }}>Salem, Tamil Nadu 636001</Box>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Box sx={{ fontWeight: 800, fontSize: '1.15em', color: COLOR.ink }}>TAX INVOICE</Box>
              <Box sx={{ ...mono, color: COLOR.textSoft }}>INV-0042</Box>
            </Box>
          </Box>
          <Box
            component="table"
            sx={{
              width: '100%',
              borderCollapse: 'collapse',
              mt: 2,
              fontVariantNumeric: 'tabular-nums',
              '& th': { textAlign: 'right', color: COLOR.textSoft, fontWeight: 600, pb: 1 },
              '& td': { textAlign: 'right', py: 0.9, borderTop: line },
              '& th + th, & td + td': { pl: 1.25 },
              '& th:first-of-type, & td:first-of-type': { textAlign: 'left' },
              '@container (max-width: 27rem)': { '& .hsn': { display: 'none' } },
            }}
          >
            <thead>
              <tr>
                <th>Item</th>
                <th className="hsn">HSN</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className={i === 1 ? 'hsn' : undefined}>
                      {i === 4 ? <Num>{c}</Num> : c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Box>
          <Box sx={{ ml: 'auto', width: '55%', minWidth: '12.5rem', mt: 1.5, fontVariantNumeric: 'tabular-nums' }}>
            {totals.map(([k, v]) => (
              <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.4 }}>
                <span>{k}</span>
                <Num>{v}</Num>
              </Box>
            ))}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 1,
                px: 1.2,
                py: 0.9,
                bgcolor: 'secondary.main',
                color: 'primary.main',
                fontWeight: 800,
                fontSize: '1.12em',
              }}
            >
              <span>Total</span>
              <Num>₹12,980.00</Num>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 1.5, mt: 3 }}>
            <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
              <Chip tone="good">UPI ₹8,000</Chip>
              <Chip tone="wait">Credit ₹4,980</Chip>
            </Box>
            <Box
              sx={{
                borderTop: `1px solid ${COLOR.text}`,
                pt: 0.5,
                fontSize: 'max(0.875rem, 0.92em)',
                whiteSpace: 'nowrap',
              }}
            >
              Authorised signatory
            </Box>
          </Box>
        </Box>
      </div>
      <Box component="figcaption" className="bill-caption" sx={{ mt: 1.25, fontSize: SMALL, color: COLOR.caption }}>
        Sample invoice
      </Box>
    </Reveal>
  );
};
