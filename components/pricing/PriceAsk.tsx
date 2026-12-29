'use client';
import { type ReactNode, useId, useState } from 'react';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { useToolUse } from '@/hooks/useToolUse';
import { Street, type Suite } from './Street';
import s from './PriceAsk.module.css';

const SUITES: { id: Suite; name: string; text: string; place: [one: string, many: string]; ask: string }[] = [
  {
    id: 'sale',
    name: 'Sale Management',
    text: 'Bills, stock, purchases and dues',
    place: ['shop', 'shops'],
    ask: 'Shops or branches',
  },
  {
    id: 'client',
    name: 'Client Management',
    text: 'Leads, quotations and renewals',
    place: ['office', 'offices'],
    ask: 'Offices or branches',
  },
  {
    id: 'both',
    name: 'Both',
    text: 'Goods and clients in one login',
    place: ['branch', 'branches'],
    ask: 'Shops or branches',
  },
];

const MOST_FIRMS = 5;

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const Stepper = ({
  name,
  hint,
  value,
  min = 1,
  max,
  onChange,
}: {
  name: string;
  hint: string;
  value: number;
  min?: number;
  max: number;
  onChange: (n: number) => void;
}) => {
  const id = useId();
  const go = (n: number) => {
    if (n >= min && n <= max) onChange(n);
  };
  return (
    <div className={s.stepper}>
      <label htmlFor={id}>
        <b>{name}</b>
        <span>{hint}</span>
      </label>
      <div>
        <button type="button" aria-label={`Fewer: ${name}`} aria-disabled={value <= min} onClick={() => go(value - 1)}>
          −
        </button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value || ''}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(Math.min(Number(e.target.value.replace(/\D/g, '').slice(0, 3)), max))}
          onBlur={() => onChange(Math.max(value, min))}
        />
        <button type="button" aria-label={`More: ${name}`} aria-disabled={value >= max} onClick={() => go(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
};

/** The visitor describes the business, a street grows as they do, and the same answers go with the request for prices. `children` are the words at the top of the page. */
export const PriceAsk = ({ children }: { children: ReactNode }) => {
  const [suite, setSuite] = useState<Suite>('sale');
  const [firms, setFirms] = useState(1);
  const [shops, setShops] = useState(1);
  const [people, setPeople] = useState(2);
  const [sent, setSent] = useState(false);
  const [report] = useToolUse('price-request');
  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      report();
      set(value);
    };
  const { name, place, ask } = SUITES.find((x) => x.id === suite)!;
  /** Every firm works from somewhere. */
  const places = Math.max(shops, firms);
  const counted: [number, string, string][] = [
    [firms || 1, 'firm', 'firms'],
    [places || 1, ...place],
    [people || 1, 'person', 'people'],
  ];
  const size = counted.map((x) => count(...x));

  return (
    <div className={s.page}>
      <div>{children}</div>

      <section aria-label="Your business" className={s.street}>
        {/* The line below the drawing says the same in one piece. */}
        <div aria-hidden className={s.figures}>
          {counted.map(([n, one, many]) => (
            <div key={one}>
              <b>{n}</b>
              {n === 1 ? one : many}
            </div>
          ))}
        </div>
        <Street suite={suite} firms={firms || 1} shops={places || 1} people={people || 1} />
        <div role="status" className={s.caption}>
          {sent ? (
            'Sent. We’ll be in touch about prices.'
          ) : (
            <>
              <b>{name === 'Both' ? 'Both suites' : name}</b>
              <span>{size.join(', ')}</span>
            </>
          )}
        </div>
      </section>

      <div className={s.card}>
        <EnquiryForm
          form="pricing"
          topics={[name === 'Both' ? 'Both suites' : name, ...size]}
          onSent={() => setSent(true)}
        >
          <fieldset className={s.step}>
            <legend>1. What do you need?</legend>
            <div className={s.suites}>
              {SUITES.map((x) => (
                <label key={x.id}>
                  <input
                    className="tick"
                    type="radio"
                    name="suite"
                    checked={x.id === suite}
                    onChange={() => change(setSuite)(x.id)}
                  />
                  <span aria-hidden>✓</span>
                  <span>
                    <b>{x.name}</b>
                    <span>{x.text}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className={s.step}>
            <legend>2. How big is it?</legend>
            <div className={s.sizes}>
              <Stepper
                name="Firms"
                hint={firms >= MOST_FIRMS ? 'One login holds five. Have more? Say so below' : 'Each with its own GSTIN'}
                value={firms}
                max={MOST_FIRMS}
                onChange={change(setFirms)}
              />
              <Stepper
                name={ask}
                hint="Places where you work"
                value={places}
                min={firms || 1}
                max={99}
                onChange={change(setShops)}
              />
              <Stepper name="People" hint="Who’ll sign in" value={people} max={999} onChange={change(setPeople)} />
            </div>
          </fieldset>
          <div className={s.last}>3. Who should we send the prices to?</div>
        </EnquiryForm>
      </div>
    </div>
  );
};
