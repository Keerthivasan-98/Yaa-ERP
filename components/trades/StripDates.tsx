'use client';
import clsx from 'clsx';
import { useId, useState } from 'react';
import { usePlay } from '@/hooks/usePlay';
import frame from './frame.module.css';
import s from './StripDates.module.css';

const NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Month 0 is December 2026, month 12 is December 2027. */
const month = (n: number) => `${NAMES[(n + 11) % 12]} ${n ? 2027 : 2026}`;

/** Sample batches. A strip has one tablet for each month it can still be sold. */
const BATCHES: { name: string; no: string; ends: number; pieces: number }[] = [
  { name: 'Paracetamol 500 mg', no: 'P121', ends: 2, pieces: 60 },
  { name: 'Cetirizine 10 mg', no: 'C077', ends: 5, pieces: 45 },
  { name: 'Paracetamol 500 mg', no: 'P118', ends: 8, pieces: 240 },
  { name: 'Vitamin C 500 mg', no: 'V210', ends: 11, pieces: 120 },
];

const stateOf = (left: number): [look: string | undefined, text: string] =>
  left < 0
    ? [s.over, 'Expired. Take it off the shelf']
    : left < 2
      ? [s.soon, `${left ? 'One month left' : 'Last month'}. Send it back`]
      : left < 4
        ? [s.soon, `${left} months left. Sell it first`]
        : [undefined, `${left} months left`];

/** Medicine strips that are as long as their life. The line is today, and it moves with the month. */
export const StripDates = () => {
  const id = useId();
  const [at, setAt] = useState(0);
  const [ref, touched] = usePlay('strip-dates', () => setAt((n) => n + 1), 3, 1100);
  return (
    <div ref={ref} className={frame.box}>
      <div className={clsx(frame.panel, s.drawer)} style={{ '--at': at } as object}>
        <label htmlFor={id}>Slide the month</label>
        <output htmlFor={id}>{month(at)}</output>
        <div className={s.scale}>
          <input
            id={id}
            className="slide"
            type="range"
            min={0}
            max={12}
            step={1}
            value={at}
            aria-valuetext={month(at)}
            onChange={(e) => {
              touched();
              setAt(Number(e.target.value));
            }}
          />
          <ul className={s.strips}>
            {BATCHES.map((b) => {
              const [look, text] = stateOf(b.ends - at);
              return (
                <li key={b.no} className={look}>
                  <div>
                    <b>{b.name}</b>
                    <span>
                      {b.no}, {b.pieces} strips
                    </span>
                  </div>
                  <div aria-hidden className={s.strip} style={{ width: `${(b.ends / 12) * 100}%` }}>
                    {Array.from({ length: b.ends }, (_, n) => (
                      <i key={n} className={clsx(n < at && s.popped)} />
                    ))}
                  </div>
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
          <div aria-hidden className={s.today} />
          <div aria-hidden className={s.months}>
            {NAMES.map((n) => (
              <span key={n}>{n[0]}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
