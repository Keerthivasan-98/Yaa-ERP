'use client';
import Box from '@mui/material/Box';
import { useState } from 'react';
import { discount, num, plain, rupees } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import { Bench } from './Bench';
import { Field } from './Field';
import { type Row, Slip } from './Slip';

/** Profit is the point, so it gets the gold. The cost is context, in a quiet grey. */
const COLORS = { Cost: '#8fa9b5', Profit: COLOR.gold, Loss: '#ff9b8f' };

type Part = keyof typeof COLORS;

/** One price split into what the goods cost and what is left, or what is lost. */
const Split = ({ name, cost, price, scale }: { name: string; cost: number; price: number; scale: number }) => {
  const left = price - cost;
  const parts: [Part, number][] = [
    ['Cost', Math.min(cost, price)],
    [left < 0 ? 'Loss' : 'Profit', Math.abs(left)],
  ];
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          columnGap: 2,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <Box component="span" sx={{ fontWeight: 700 }}>
          {name}: {rupees(price)}
        </Box>
        <span>
          {left < 0 ? 'Loss' : 'Profit'} {rupees(Math.abs(left))}
        </span>
      </Box>
      <Box aria-hidden sx={{ display: 'flex', gap: '2px', height: '1.25rem', mt: 0.75 }}>
        {parts.map(([part, value]) =>
          value > 0 ? (
            <Box
              key={part}
              title={`${part} ${rupees(value)}`}
              sx={{
                width: `${(value / scale) * 100}%`,
                bgcolor: COLORS[part],
                transition: 'width 0.3s',
                '&:last-of-type': { borderRadius: '0 4px 4px 0' },
              }}
            />
          ) : null,
        )}
      </Box>
    </Box>
  );
};

export const DiscountCalculator = () => {
  const [cost, setCost] = useState('80');
  const [price, setPrice] = useState('100');
  const [off, setOff] = useState('10');
  const sums = { cost: num(cost), price: num(price), off: num(off) };
  const d = discount(sums);
  const rows: Row[] = [
    ['New price', rupees(d.after)],
    ['Profit on each, before', rupees(d.profit)],
    ['Profit on each, after', rupees(d.left)],
    ['Margin', `${plain(d.margin, 1)}% → ${plain(d.marginAfter, 1)}%`],
    ['Markup before', `${plain(d.markup, 1)}%`],
  ];
  const total: Row =
    d.profit <= 0
      ? ['Before any discount', 'No profit']
      : d.times
        ? ['To earn the same, sell', `${plain(d.times * 10, 1)} for every 10`]
        : d.left < 0
          ? ['On each one you sell', `You lose ${rupees(-d.left)}`]
          : ['On each one you sell', 'You earn nothing'];
  const words =
    d.profit <= 0
      ? 'You’re already selling at or below what it cost you.'
      : d.times
        ? `The price falls by ${plain(Math.min(sums.off, 100), 1)}%. Your profit falls by ${plain((1 - d.left / d.profit) * 100, 0)}%.`
        : `Your lowest price is ${rupees(sums.cost)}, which is ${plain(d.margin, 1)}% off.`;
  const scale = Math.max(sums.cost, sums.price, 1);
  /** The legend names what the two bars show, and nothing else. */
  const shown = (['Cost', 'Profit', 'Loss'] as const).filter(
    (k) => k === 'Cost' || (k === 'Profit' ? d.profit > 0 || d.left > 0 : d.profit < 0 || d.left < 0),
  );
  return (
    <Bench
      tool="discount-calculator"
      slip={<Slip title="If you say yes" rows={rows} total={total} words={words} />}
      below={
        <Box sx={{ display: 'grid', gap: 2, pt: 2.5, borderTop: '1px solid rgba(183, 201, 210, 0.3)' }}>
          <Box sx={{ display: 'flex', gap: 2.5, color: COLOR.inkSoft, fontSize: '0.92rem' }}>
            {shown.map((k) => (
              <Box key={k} component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                <Box aria-hidden component="span" sx={{ width: '0.75rem', height: '0.75rem', bgcolor: COLORS[k] }} />
                {k}
              </Box>
            ))}
          </Box>
          <Split name="Now" cost={sums.cost} price={sums.price} scale={scale} />
          <Split name="After the discount" cost={sums.cost} price={d.after} scale={scale} />
        </Box>
      }
    >
      <Field
        label="What it cost you"
        before="₹"
        value={cost}
        onChange={setCost}
        hint="Without GST, if you claim input tax credit"
      />
      <Field label="Your price" before="₹" value={price} onChange={setPrice} hint="Without GST" />
      <Field label="Discount they want" after="%" value={off} onChange={setOff} />
    </Bench>
  );
};
