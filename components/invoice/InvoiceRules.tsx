'use client';
import { useState } from 'react';
import { Bench } from '@/components/tools/Bench';
import { Pick } from '@/components/tools/Pick';
import { type Row, Slip } from '@/components/tools/Slip';

/** What one bill needs, from the rules explained on the page: Rules 46 and 48 and Notification 78/2020. */
export const InvoiceRules = () => {
  const [buyer, setBuyer] = useState<'gstin' | 'none'>('gstin');
  const [value, setValue] = useState<'low' | 'high'>('low');
  const [place, setPlace] = useState<'same' | 'other'>('same');
  const [kind, setKind] = useState<'goods' | 'services'>('goods');
  const [turnover, setTurnover] = useState<'small' | 'big'>('small');
  const eInvoice = turnover === 'big' && buyer === 'gstin';
  const rows: Row[] = [
    [
      'Buyer’s details',
      buyer === 'gstin'
        ? 'Name, address and GSTIN'
        : value === 'high'
          ? 'Name, address and state'
          : 'Only if the buyer asks',
    ],
    ['Place of supply', place === 'other' ? 'Name the state' : 'Not required'],
    ['HSN or SAC code', turnover === 'big' ? '6 digits' : buyer === 'gstin' ? '4 digits' : '4 digits, or leave it off'],
    ['Copies', eInvoice ? 'No marked copies' : kind === 'goods' ? '3, each one marked' : '2, each one marked'],
    ['E-invoice with IRN', eInvoice ? 'Yes, unless you’re exempt' : 'Not needed'],
  ];
  return (
    <Bench
      tool="invoice-rules"
      slip={
        <Slip
          title="This bill needs"
          rows={rows}
          total={['Tax lines', place === 'other' ? 'IGST' : 'CGST + SGST']}
          words={
            turnover === 'big'
              ? 'HSN digits go by last year’s turnover. E-invoicing goes by any year since 2017-18.'
              : 'Plus the parts every invoice has. They’re marked on the sample below.'
          }
        />
      }
    >
      <Pick
        label="Does the buyer have a GSTIN?"
        value={buyer}
        onChange={setBuyer}
        options={[
          ['gstin', 'Yes'],
          ['none', 'No'],
        ]}
      />
      {buyer === 'none' ? (
        <Pick
          label="Taxable value of the bill"
          value={value}
          onChange={setValue}
          options={[
            ['low', 'Under ₹50,000'],
            ['high', '₹50,000 or more'],
          ]}
        />
      ) : null}
      <Pick
        label="Where is the buyer?"
        value={place}
        onChange={setPlace}
        options={[
          ['same', 'My state'],
          ['other', 'Another state'],
        ]}
      />
      <Pick
        label="What are you selling?"
        value={kind}
        onChange={setKind}
        options={[
          ['goods', 'Goods'],
          ['services', 'Services'],
        ]}
      />
      <Pick
        label="Your yearly turnover"
        value={turnover}
        onChange={setTurnover}
        options={[
          ['small', 'Up to ₹5 crore'],
          ['big', 'Above ₹5 crore'],
        ]}
      />
    </Bench>
  );
};
