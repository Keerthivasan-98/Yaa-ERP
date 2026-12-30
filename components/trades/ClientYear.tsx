'use client';
import clsx from 'clsx';
import { useId, useState } from 'react';
import { usePlay } from '@/hooks/usePlay';
import { whole } from '@/lib/text';
import frame from './frame.module.css';
import s from './ClientYear.module.css';

/** One client, from the first call to the second year. Sample data. */
const YEAR: { when: string; tag: string; title: string; text: string }[] = [
  {
    when: 'Day 1',
    tag: 'Lead',
    title: 'An enquiry comes in',
    text: 'Priya adds it with a follow-up date, and calls today.',
  },
  {
    when: 'Day 2',
    tag: 'Quotation',
    title: '₹24,000 a year',
    text: 'Copied from a similar quotation, and sent the same day.',
  },
  {
    when: 'Day 6',
    tag: 'Client',
    title: 'They say yes',
    text: 'The lead becomes a client. Nobody types the details again.',
  },
  { when: 'Day 7', tag: 'Invoice', title: '₹24,000 paid', text: 'The invoice goes out, and the UPI payment goes in.' },
  {
    when: 'Month 11',
    tag: 'Subscription',
    title: 'Ends soon',
    text: 'The plan is marked before it runs out, so you call first.',
  },
  {
    when: 'Year 2',
    tag: 'Subscription',
    title: 'Renewed',
    text: 'One more year with the same client, and no new pitch.',
  },
];

/** Stops stand on a circle, starting at the top. */
const place = (i: number) => {
  const turn = (i / YEAR.length) * 2 * Math.PI - Math.PI / 2;
  return { left: `${(50 + 42 * Math.cos(turn)).toFixed(2)}%`, top: `${(50 + 42 * Math.sin(turn)).toFixed(2)}%` };
};

/** A ring that closes when the client renews. */
export const ClientYear = () => {
  const name = useId();
  const [at, setAt] = useState(0);
  const [ref, touched] = usePlay('client-year', () => setAt((n) => Math.min(n + 1, YEAR.length - 1)), YEAR.length - 1);
  return (
    <div ref={ref} className={frame.box}>
      <div className={clsx(frame.panel, s.year)}>
        <fieldset className={s.ring}>
          <legend className="visually-hidden">Go round a client’s year</legend>
          <svg aria-hidden viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" />
            <circle
              cx="50"
              cy="50"
              r="42"
              pathLength={6}
              transform="rotate(-90 50 50)"
              style={{ strokeDashoffset: at === YEAR.length - 1 ? 0 : 6 - at }}
            />
          </svg>
          {YEAR.map((y, i) => (
            <label key={y.when} style={place(i)} className={clsx(i <= at && s.past)}>
              <input
                className="pick pick--still"
                type="radio"
                name={name}
                checked={i === at}
                onChange={() => {
                  touched();
                  setAt(i);
                }}
              />
              <span>{y.when}</span>
            </label>
          ))}
          <div className={s.middle}>
            {YEAR.map((y, i) => (
              <div key={y.when} className={clsx(i === at && s.on)}>
                <small>{y.tag}</small>
                <b>{y.title}</b>
                <p>{whole(y.text)}</p>
              </div>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
};
