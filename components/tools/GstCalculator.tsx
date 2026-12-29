'use client';
import { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { gst, inr, inWords, num, plain } from '@/lib/calc';
import { Bench } from './Bench';
import { Field } from './Field';
import { Pick } from './Pick';
import { asText, type Row, Slip } from './Slip';

export const GstCalculator = () => {
  const [amount, setAmount] = useState('10,000');
  const [way, setWay] = useState<'add' | 'remove'>('add');
  const [rate, setRate] = useState<'5' | '18' | '40' | 'other'>('18');
  const [other, setOther] = useState('3');
  const [place, setPlace] = useState<'same' | 'other'>('same');

  const percent = Math.min(num(rate === 'other' ? other : rate), 100);
  const bill = gst({ amount: num(amount), rate: percent, inclusive: way === 'remove', interState: place === 'other' });
  const tax: Row[] =
    place === 'other'
      ? [[`IGST ${plain(percent)}%`, inr(bill.tax)]]
      : ['CGST', 'SGST'].map((name): Row => [`${name} ${plain(percent / 2, 3)}%`, inr(bill.half)]);
  const before: Row = ['Price before GST', inr(bill.taxable)];
  const after: Row = [way === 'add' ? 'Customer pays' : 'Price with GST', inr(bill.total)];
  const [first, last] = way === 'add' ? [before, after] : [after, before];

  return (
    <Bench
      tool="gst-calculator"
      slip={
        <Slip
          title={way === 'add' ? 'With GST added' : 'With GST taken out'}
          rows={[first, ...tax]}
          total={last}
          words={inWords(way === 'add' ? bill.total : bill.taxable)}
        >
          <CopyButton size="small" text={asText(first, ...tax, last)} />
        </Slip>
      }
    >
      <Pick
        label="What do you want to do?"
        value={way}
        onChange={setWay}
        options={[
          ['add', 'Add GST'],
          ['remove', 'Take GST out'],
        ]}
      />
      <Field
        label={way === 'add' ? 'Price before GST' : 'Price with GST, such as an MRP'}
        before="₹"
        value={amount}
        onChange={setAmount}
      />
      <Pick
        label="GST rate"
        value={rate}
        onChange={setRate}
        options={[
          ['5', '5%'],
          ['18', '18%'],
          ['40', '40%'],
          ['other', 'Other'],
        ]}
      />
      {rate === 'other' ? <Field label="Your rate" after="%" value={other} onChange={setOther} /> : null}
      <Pick
        label="Where is the buyer?"
        value={place}
        onChange={setPlace}
        options={[
          ['same', 'My state'],
          ['other', 'Another state'],
        ]}
      />
    </Bench>
  );
};
