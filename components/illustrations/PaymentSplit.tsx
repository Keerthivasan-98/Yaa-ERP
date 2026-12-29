import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import type { Shot } from '@/content/proofs';
import { COLOR } from '@/lib/tokens';
import { line } from './styles';

/** Each way to pay keeps its look. Credit is striped, because that money has not come in yet. */
const PAY = {
  Cash: { background: COLOR.gold },
  UPI: { background: COLOR.steel },
  'Bank transfer': { background: COLOR.ink },
  Credit: {
    background: `repeating-linear-gradient(-45deg, ${COLOR.lineBlue} 0 5px, #fff 5px 10px)`,
    boxShadow: `inset 0 0 0 2px ${COLOR.caption}`,
  },
};

export const PaymentSplit = ({ parts }: { parts: Extract<Shot, { split: string }>['parts'] }) => (
  <Box sx={{ p: 2.5 }}>
    <Box
      aria-hidden
      className="grow-x"
      sx={{ display: 'flex', gap: '2px', height: '2.75rem', borderRadius: '4px', overflow: 'hidden' }}
    >
      {parts.map(([name, amount]) => (
        <div key={name} style={{ flex: `${amount} 1 0`, ...PAY[name] }} />
      ))}
    </Box>
    <Box
      component="ul"
      className="seq"
      sx={{ listStyle: 'none', m: 0, mt: 1.5, p: 0, fontVariantNumeric: 'tabular-nums' }}
    >
      {parts.map(([name, amount]) => (
        <Box
          component="li"
          key={name}
          sx={{ display: 'flex', alignItems: 'center', gap: 1.25, py: 0.9, borderBottom: line }}
        >
          <Box aria-hidden sx={{ width: '1rem', height: '1rem', borderRadius: '3px' }} style={PAY[name]} />
          <Box component="span" sx={{ flex: 1 }}>
            {name}
          </Box>
          <b>
            <Num>{`₹${amount.toLocaleString('en-IN')}`}</Num>
          </b>
        </Box>
      ))}
    </Box>
  </Box>
);
