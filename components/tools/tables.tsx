import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import type { Tool } from '@/content/tools';
import { discount, gst, lateCost, rupees, STATES } from '@/lib/calc';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';
import { Reckoner } from './Reckoner';

/** Extra tables. The figures come from the same functions as the tools. */
export const TABLES: Partial<Record<Tool['slug'], { title: string; text: string; body: ReactNode }>> = {
  'gst-calculator': {
    title: 'Ready reckoner',
    text: 'Find the price before GST on the left. The other columns show what the customer pays at each rate.',
    body: (
      <Reckoner
        head={['Before GST', '5%', '18%', '40%']}
        rows={[100, 250, 500, 1000, 2500, 5000, 10000].map((amount) => [
          rupees(amount),
          ...[5, 18, 40].map((rate) => rupees(gst({ amount, rate, inclusive: false, interState: true }).total)),
        ])}
      />
    ),
  },
  'gstin-checker': {
    title: 'GST state codes',
    text: 'The first two digits of a GSTIN. Codes 25 and 28 appear only on old registrations.',
    body: (
      <Box component="ul" sx={{ ...LIST, columnCount: { xs: 1, sm: 2, md: 3, xl: 4 }, columnGap: 5 }}>
        {Object.entries(STATES)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([code, name]) => (
            <Box
              component="li"
              key={code}
              sx={{ display: 'flex', gap: 2, py: 0.9, borderBottom: `1px solid ${COLOR.line}`, breakInside: 'avoid' }}
            >
              <Box
                component="span"
                sx={{ fontWeight: 800, color: 'primary.main', width: '1.6rem', fontVariantNumeric: 'tabular-nums' }}
              >
                {code}
              </Box>
              {name}
            </Box>
          ))}
      </Box>
    ),
  },
  'discount-calculator': {
    title: 'How many you’d have to sell',
    text: 'For every 10 you sell today, this is how many you’d need after the discount to make the same profit.',
    body: (
      <Reckoner
        head={['Your margin', '5% off', '10% off', '15% off', '20% off']}
        rows={[15, 20, 25, 30, 40, 50].map((margin) => [
          `${margin}%`,
          ...[5, 10, 15, 20].map((off) => {
            const { times, left } = discount({ cost: 100 - margin, price: 100, off });
            return times ? String(Math.ceil(times * 10 - 1e-9)) : left < 0 ? 'A loss' : 'No profit';
          }),
        ])}
      />
    ),
  },
  'late-payment-cost': {
    title: 'What ₹1,00,000 costs you while you wait',
    text: 'Days late on the left, and the interest you pay in a year across the top.',
    body: (
      <Reckoner
        head={['Days late', '12%', '15%', '18%', '24%']}
        rows={[15, 30, 60, 90, 180].map((days) => [
          String(days),
          ...[12, 15, 18, 24].map((rate) =>
            rupees(Math.round(lateCost({ amount: 100000, days, rate, margin: 0 }).cost)),
          ),
        ])}
      />
    ),
  },
};
