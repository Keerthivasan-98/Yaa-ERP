// A made-up GST invoice with a number on every part the law asks for. The numbers jump to the explanations beside it.
import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { INVOICE_PARTS } from '@/content/resources';
import { gst, inr, inWords } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';

const LINES = [
  { name: 'Ceiling fan 1200 mm', hsn: '8414', qty: 4, rate: 2250, off: 400 },
  { name: 'LED batten 20 W', hsn: '9405', qty: 10, rate: 240, off: 0 },
];

const money = (n: number) => inr(n).replace('₹', '');

const line = `1px solid ${COLOR.line}`;

const soft = { color: COLOR.textSoft };

/** Below this width seven columns don’t fit, so each item becomes a short list. */
const NARROW = '@media (max-width: 719.95px)';

const mono = { fontFamily: 'var(--font-mono), monospace' };

const Mark = ({ n, show }: { n: number; show?: object }) => (
  <Box
    component="a"
    href={`#part-${n}`}
    aria-label={`Part ${n}: ${INVOICE_PARTS[n - 1].title}`}
    sx={{
      display: 'inline-grid',
      placeItems: 'center',
      flexShrink: 0,
      width: '1.75rem',
      height: '1.75rem',
      borderRadius: '50%',
      bgcolor: 'secondary.main',
      color: 'primary.main',
      fontWeight: 800,
      fontSize: '0.875rem',
      lineHeight: 1,
      textDecoration: 'none',
      transition: 'background-color 0.2s, color 0.2s',
      '&:hover': { bgcolor: 'primary.main', color: 'secondary.main' },
      ...(show ? { display: show } : {}),
    }}
  >
    {n}
  </Box>
);

/** A marked block: the number on the left, the words beside it. */
const Part = ({ n, children }: { n: number; children: ReactNode }) => (
  <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
    <Mark n={n} />
    <Box sx={{ minWidth: 0 }}>{children}</Box>
  </Box>
);

export const SampleInvoice = () => {
  const taxable = LINES.reduce((sum, l) => sum + l.qty * l.rate - l.off, 0);
  const bill = gst({ amount: taxable, rate: 18, inclusive: false, interState: true });
  const cols: { name: string; n?: number; of: (l: (typeof LINES)[number]) => string }[] = [
    { name: 'Item', n: 7, of: (l) => l.name },
    { name: 'HSN', n: 8, of: (l) => l.hsn },
    { name: 'Qty', n: 9, of: (l) => `${l.qty} pcs` },
    { name: 'Rate', of: (l) => money(l.rate) },
    { name: 'Total', n: 10, of: (l) => money(l.qty * l.rate) },
    { name: 'Discount', of: (l) => money(l.off) },
    { name: 'Taxable', n: 11, of: (l) => money(l.qty * l.rate - l.off) },
  ];
  return (
    <Box component="figure" sx={{ m: 0 }}>
      <Box
        sx={{
          bgcolor: '#fff',
          color: COLOR.text,
          borderRadius: '2px',
          border: line,
          boxShadow: '0 24px 50px -18px rgba(14, 42, 56, 0.4)',
          p: { xs: 2, sm: 3 },
          fontSize: { xs: '0.88rem', xl: '0.95rem' },
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { sm: '1.25fr 1fr' },
            gap: 2,
            pb: 2,
            borderBottom: `2.5px solid ${COLOR.ink}`,
          }}
        >
          <Part n={1}>
            <Box sx={{ fontWeight: 800, fontSize: '1.2em' }}>Sample Traders</Box>
            <Box sx={soft}>12 Bazaar Street, Salem, Tamil Nadu 636001</Box>
            <Box sx={mono}>33AAAFS0000S1ZG</Box>
          </Part>
          <Box sx={{ display: 'grid', gap: 1, alignContent: 'start' }}>
            <Box>
              <Box sx={{ fontWeight: 800, fontSize: '1.2em', color: COLOR.ink }}>TAX INVOICE</Box>
              <Box sx={soft}>Original for recipient</Box>
            </Box>
            <Part n={2}>
              <Box component="span" sx={soft}>
                Invoice number
              </Box>
              <Box sx={mono}>SLM/26-27/0042</Box>
            </Part>
            <Part n={3}>
              <Box component="span" sx={soft}>
                Date
              </Box>
              <Box>24 December 2026</Box>
            </Part>
          </Box>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { sm: '1.25fr 1fr' }, gap: 2, py: 2, borderBottom: line }}>
          <Part n={4}>
            <Box component="span" sx={soft}>
              Billed to
            </Box>
            <Box sx={{ fontWeight: 700 }}>Example Electricals</Box>
            <Box sx={soft}>5 Market Road, Bengaluru, Karnataka 560002</Box>
            <Box sx={mono}>29AAACB0000B1ZR</Box>
          </Part>
          <Box sx={{ display: 'grid', gap: 1.5, alignContent: 'start' }}>
            <Part n={5}>
              <Box component="span" sx={soft}>
                Place of supply
              </Box>
              <Box sx={{ fontWeight: 700 }}>Karnataka (29)</Box>
            </Part>
            <Part n={6}>
              <Box component="span" sx={soft}>
                Deliver to
              </Box>
              <Box>Godown 3, Hosur Road, Bengaluru</Box>
            </Part>
          </Box>
        </Box>
        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse',
            fontVariantNumeric: 'tabular-nums',
            '& tr': { borderBottom: line },
            '& th, & td': { py: 1, pr: 0, pl: 1.25, textAlign: 'right' },
            '& th:first-of-type, & td:first-of-type': { textAlign: 'left', pl: 0, fontWeight: 700 },
            '& th': { pt: 1.5, fontWeight: 600, verticalAlign: 'bottom', whiteSpace: 'nowrap' },
            [NARROW]: {
              '&, & tbody, & tr': { display: 'block' },
              '& thead': { display: 'none' },
              '& tr': { py: 1 },
              '& td': {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                minHeight: '2rem',
                p: 0,
              },
            },
          }}
        >
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c.name} scope="col">
                  {c.n ? (
                    <Box sx={{ mb: 0.5 }}>
                      <Mark n={c.n} />
                    </Box>
                  ) : null}
                  {c.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LINES.map((l, i) => (
              <tr key={l.name}>
                {cols.map((c) => (
                  <td key={c.name}>
                    <Box
                      component="span"
                      sx={{
                        display: 'none',
                        [NARROW]: { display: 'inline-flex' },
                        alignItems: 'center',
                        gap: 1,
                        fontWeight: 400,
                        color: COLOR.textSoft,
                      }}
                    >
                      {c.n && !i ? <Mark n={c.n} /> : null}
                      {c.name}
                    </Box>
                    <span>{c.of(l)}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Box>
        <Box
          sx={{
            ml: 'auto',
            width: { sm: '62%', lg: '66%' },
            mt: 1.5,
            display: 'grid',
            gap: 0.75,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Taxable value</span>
            <span>{money(taxable)}</span>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
              <Mark n={12} />
              IGST 18%
            </Box>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
              <Mark n={13} />
              {money(bill.tax)}
            </Box>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              px: 1.25,
              py: 0.9,
              bgcolor: 'secondary.main',
              color: 'primary.main',
              fontWeight: 800,
              fontSize: '1.15em',
            }}
          >
            <span>Total</span>
            <span>{inr(bill.total)}</span>
          </Box>
        </Box>
        <Box sx={{ mt: 1.5, ...soft }}>{inWords(bill.total)}</Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1.2fr 1fr' },
            gap: 2,
            alignItems: 'end',
            mt: 2,
            pt: 2,
            borderTop: line,
          }}
        >
          <Box sx={{ display: 'grid', gap: 1.5 }}>
            <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'center' }}>
              <Mark n={14} />
              <span>
                Tax payable on reverse charge: <b>No</b>
              </span>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'center' }}>
              <Mark n={16} />
              <Box
                aria-hidden
                sx={{ width: '3.4rem', height: '3.4rem', flexShrink: 0, border: `1px dashed ${COLOR.faint}` }}
              />
              <Box component="span" sx={soft}>
                QR code goes here on an e-invoice
              </Box>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'center', justifySelf: { sm: 'end' } }}>
            <Mark n={15} />
            <Box>
              <Box sx={{ fontWeight: 600 }}>For Sample Traders</Box>
              <Box sx={{ mt: 3, borderTop: `1px solid ${COLOR.text}`, pt: 0.5 }}>Authorised signatory</Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box component="figcaption" sx={{ mt: 1.25, fontSize: '0.875rem', color: COLOR.caption }}>
        Sample invoice. The businesses, addresses and GSTINs are made up.
      </Box>
    </Box>
  );
};
