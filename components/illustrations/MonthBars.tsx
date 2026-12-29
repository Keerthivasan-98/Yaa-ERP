'use client';
import clsx from 'clsx';
import { useId, useState } from 'react';
import type { Months } from '@/content/answers';
import { useToolUse } from '@/hooks/useToolUse';
import s from './MonthBars.module.css';

const rupees = (thousands: number) => `₹${(thousands * 1000).toLocaleString('en-IN')}`;

/** Six months, two bars each. Pick a month, or point at it, and its exact figures stand under the chart. It opens on the newest. */
export const MonthBars = ({ names, rows, before }: Months) => {
  const name = useId();
  const [at, setAt] = useState(rows.length - 1);
  const [report] = useToolUse('month-bars');
  const pick = (i: number) => {
    report();
    setAt(i);
  };
  const most = Math.max(...rows.flatMap(([, a, b]) => [a, b]));
  const [month, first, second] = rows[at];
  const [then, was] = rows[at - 1] ?? before ?? ['', 0];
  const last = before
    ? [`${names[0]} against ${then}`, `${first < was ? '−' : '+'} ${rupees(Math.abs(first - was))}`]
    : ['Collection rate', `${Math.round((second / first) * 100)}%`];
  return (
    <>
      <fieldset className={s.months}>
        <legend className="visually-hidden">Pick a month</legend>
        {rows.map(([m, a, b], i) => (
          <label
            key={m}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setAt(i);
            }}
          >
            <input type="radio" name={name} aria-label={m} checked={i === at} onChange={() => pick(i)} />
            <span>
              <span className={s.pair}>
                <i
                  className={clsx('grow', s.a)}
                  style={{ height: `${(a / most) * 94}%`, animationDelay: `${200 + i * 90}ms` }}
                />
                <i
                  className={clsx('grow', s.b)}
                  style={{ height: `${(b / most) * 94}%`, animationDelay: `${260 + i * 90}ms` }}
                />
              </span>
              {m.slice(0, 3)}
            </span>
          </label>
        ))}
      </fieldset>
      <div aria-live="polite">
        <div className={s.now}>
          <p>{month}</p>
          <dl>
            {(
              [
                [names[0], first, s.a],
                [names[1], second, s.b],
              ] as const
            ).map(([n, v, c]) => (
              <div key={n}>
                <dt>
                  <i className={c} />
                  {n}
                </dt>
                <dd>{rupees(v)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={clsx('gold', s.last)} style={{ '--i': 14 } as object}>
          <span>{last[0]}</span>
          <b>{last[1]}</b>
        </div>
      </div>
    </>
  );
};
