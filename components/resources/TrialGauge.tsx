'use client';
import clsx from 'clsx';
import { useId, useState } from 'react';
import { TextLink } from '@/components/ui/links';
import { useTicks } from '@/hooks/useTicks';
import { useToolUse } from '@/hooks/useToolUse';
import s from './TrialGauge.module.css';

export interface Zone {
  from: number;
  to: number;
  title: string;
  text: string;
  name: string;
  href: string;
}

/** A scale from no tests passed to all seven. The hand follows the tests ticked in the plan above, until the visitor sets it by hand. */
export const TrialGauge = ({ zones }: { zones: Zone[] }) => {
  const name = useId();
  const [report] = useToolUse('day-seven');
  const ticked = Math.max(useTicks('trial-goods').ids.length, useTicks('trial-clients').ids.length);
  /** Set by hand, and how many were ticked at that moment. Ticking another test hands the scale back. */
  const [set, setSet] = useState<{ to: number; when: number } | null>(null);
  const at = set?.when === ticked ? set.to : ticked || null;
  const choose = (to: number) => {
    report();
    setSet({ to, when: ticked });
  };
  return (
    <div className={s.wrap}>
      <fieldset className={s.scale}>
        <legend>How many of the seven tests passed?</legend>
        <div className={s.cells}>
          <svg
            aria-hidden
            viewBox="0 0 40 24"
            className={clsx(s.hand, at !== null && s.on)}
            style={{ '--at': at ?? 0 } as object}
          >
            <path d="M4 2h32L20 22z" />
          </svg>
          {Array.from({ length: 8 }, (_, n) => (
            <label key={n} data-zone={zones.findIndex((z) => n <= z.to)}>
              <input
                className="pick pick--still"
                type="radio"
                name={name}
                checked={n === at}
                onChange={() => choose(n)}
              />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ul className={clsx(s.zones, at !== null && s.set)}>
        {zones.map((z, i) => (
          <li key={z.title} data-zone={i} className={clsx(at !== null && at >= z.from && at <= z.to && s.on)}>
            <h3>{z.title}</h3>
            <p>{z.text}</p>
            <TextLink href={z.href} color="inherit" event="cta_click" place="day_seven">
              {z.name}
            </TextLink>
          </li>
        ))}
      </ul>
      <p role="status" className="visually-hidden">
        {at === null ? '' : `${at} of 7. ${zones.find((z) => at <= z.to)!.title}`}
      </p>
    </div>
  );
};
