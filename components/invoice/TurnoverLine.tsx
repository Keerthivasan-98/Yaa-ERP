'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useState } from 'react';
import { useToolUse } from '@/hooks/useToolUse';
import s from './TurnoverLine.module.css';

/** In steps of half a crore. */
const money = (half: number) => (half === 0 ? '₹0' : half === 1 ? '₹50 lakh' : `₹${half / 2} crore`);

const LINE = 10;

/** Slide your best year. Past the line, the other answer comes up. Both are in the page from the start. */
export const TurnoverLine = ({ heading, under, over }: { heading: ReactNode; under: ReactNode; over: ReactNode }) => {
  const id = useId();
  const [report] = useToolUse('turnover-line');
  const [at, setAt] = useState(5);
  const past = at > LINE;
  return (
    <div className={s.crore}>
      <div>
        {heading}
        <label htmlFor={id}>Your best year since 2017-18</label>
        <output htmlFor={id} className={clsx(past && s.past)}>
          {money(at)}
        </output>
        <div className={s.rule}>
          <input
            id={id}
            className="slide"
            type="range"
            min={0}
            max={20}
            value={at}
            aria-valuetext={money(at)}
            style={{ '--part': at / 20 } as object}
            onChange={(e) => {
              report();
              setAt(Number(e.target.value));
            }}
          />
          <div aria-hidden className={s.marks}>
            <span>₹0</span>
            <b>₹5 crore</b>
            <span>₹10 crore</span>
          </div>
        </div>
      </div>
      <div className={s.answers} aria-live="polite">
        {[under, over].map((answer, i) => (
          <div key={i} className={clsx(s.answer, past === !!i && s.on)}>
            {answer}
          </div>
        ))}
      </div>
    </div>
  );
};
