'use client';
import Box from '@mui/material/Box';
import { useState } from 'react';
import { TextLink } from '@/components/ui/links';
import { inr, lateCost, num, plain, rupees } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import { Bench } from './Bench';
import { Field } from './Field';
import { Slip } from './Slip';

export const LatePayment = () => {
  const [amount, setAmount] = useState('95,000');
  const [days, setDays] = useState('45');
  const [rate, setRate] = useState('14');
  const [margin, setMargin] = useState('10');
  const late = num(days);
  const c = lateCost({ amount: num(amount), days: late, rate: num(rate), margin: num(margin) });
  // The reminder in content/messages.ts that suits the delay.
  const [message, name] =
    late < 1
      ? ['due-soon', 'early']
      : late < 7
        ? ['day-late', 'first']
        : late < 30
          ? ['week-late', '7-day']
          : ['month-late', '30-day'];
  return (
    <Bench
      tool="late-payment-cost"
      slip={
        <Slip
          title="What the wait costs you"
          rows={[
            ['Each day', inr(c.perDay)],
            ['Days late', plain(late)],
            ['New sales to earn it back', num(margin) ? rupees(Math.round(c.salesNeeded)) : 'Enter your margin'],
          ]}
          total={['Cost so far', inr(c.cost)]}
        >
          <Box sx={{ borderTop: `1px solid ${COLOR.line}`, pt: 1.5 }}>
            <Box component="span" sx={{ display: 'block', color: 'text.secondary' }}>
              Do something about it:
            </Box>
            <TextLink
              href={`/message-templates#${message}`}
              event="cta_click"
              place="late_payment"
              sx={{ fontWeight: 700, display: 'inline-block', py: 0.75 }}
            >
              Copy the {name} reminder
            </TextLink>
          </Box>
        </Slip>
      }
    >
      <Field label="Bill amount" before="₹" value={amount} onChange={setAmount} />
      <Field label="How late is it?" after="days" value={days} onChange={setDays} />
      <Field
        label="Interest you pay on borrowed money"
        after="% a year"
        value={rate}
        onChange={setRate}
        hint="Use your overdraft or business loan rate"
      />
      <Field label="Your profit margin" after="%" value={margin} onChange={setMargin} />
    </Bench>
  );
};
