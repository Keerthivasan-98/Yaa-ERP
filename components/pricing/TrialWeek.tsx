'use client';
import clsx from 'clsx';
import { type ReactNode, useEffect, useId, useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { Choice } from '@/components/ui/Choice';
import { useToolUse } from '@/hooks/useToolUse';
import s from './TrialWeek.module.css';

const DAY = 86_400_000;

const show = (d: Date, how: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-IN', how);

/** The seven free days on the visitor’s own calendar. Without JavaScript the leaves say Day 1 to Day 8. */
export const TrialWeek = ({ sides, children }: { sides: { name: string; jobs: string[] }[]; children: ReactNode }) => {
  const id = useId();
  const [side, setSide] = useState(0);
  const [monday, setMonday] = useState(false);
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);
  const [report] = useToolUse('trial-week');
  const from = today && monday ? new Date(today.getTime() + ((8 - today.getDay()) % 7 || 7) * DAY) : today;
  const on = (i: number) => from && new Date(from.getTime() + i * DAY);
  const last = on(6);

  const pick = (legend: string, names: string[], at: number, set: (i: number) => void) => (
    <fieldset className={s.pick}>
      <legend>{legend}</legend>
      <div>
        {names.map((name, i) => (
          <Choice
            key={name}
            name={`${id}-${legend}`}
            checked={i === at}
            onChoose={() => {
              report();
              set(i);
            }}
          >
            {name}
          </Choice>
        ))}
      </div>
    </fieldset>
  );
  const leaf = (i: number) => {
    const d = on(i);
    return (
      <div className={s.date}>
        <span>{d ? show(d, { weekday: 'short' }) : 'Day'}</span>
        <b>{d ? d.getDate() : i + 1}</b>
        <small>{d ? show(d, { month: 'short' }) : 'of 7'}</small>
      </div>
    );
  };
  return (
    <>
      <div className={s.picks}>
        {pick(
          'What kind of business?',
          sides.map((x) => x.name),
          side,
          setSide,
        )}
        {pick('When will you start?', ['Today', 'On Monday'], Number(monday), (i) => setMonday(!!i))}
        <p role="status">
          {last ? (
            <>
              You’ll know by <b>{show(last, { weekday: 'long', day: 'numeric', month: 'long' })}</b>.
            </>
          ) : (
            <>
              You’ll know <b>in a week</b>.
            </>
          )}
        </p>
      </div>
      <Reveal component="ol" className={s.week}>
        {sides[0].jobs.map((_, i) => (
          <li key={i} className={s.leaf}>
            {leaf(i)}
            <div className={s.job}>
              <span>Day {i + 1}</span>
              <div>
                {sides.map((x, n) => (
                  <p key={x.name} className={clsx(n === side && s.on)}>
                    {x.jobs[i]}
                  </p>
                ))}
              </div>
            </div>
          </li>
        ))}
        <li className={clsx(s.leaf, s.decide)}>
          {leaf(7)}
          <div className={s.job}>
            <span>Day 8</span>
            {children}
          </div>
        </li>
      </Reveal>
    </>
  );
};
