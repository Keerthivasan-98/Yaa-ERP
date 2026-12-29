'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useState } from 'react';
import { Num } from '@/components/motion/Num';
import { Reveal } from '@/components/motion/Reveal';
import { useToolUse } from '@/hooks/useToolUse';
import s from './Tally.module.css';

export type Count = { n: number; name: string; title: string; list: ReactNode };

/** Big numbers that can be checked. Tap one, and the things that were counted are listed beside it. */
export const Tally = ({ counts, start = 0 }: { counts: Count[]; start?: number }) => {
  const id = useId();
  const [open, setOpen] = useState(start);
  const [report] = useToolUse('check-our-count');
  const choose = (i: number) => {
    report();
    setOpen(i);
  };
  return (
    <div className={s.tally}>
      <Reveal className={s.tiles}>
        {counts.map((c, i) => (
          <button
            key={c.name}
            type="button"
            aria-expanded={i === open}
            aria-controls={`${id}-${i}`}
            onClick={() => choose(i)}
          >
            <b>
              <Num>{c.n}</Num>
            </b>
            {c.name}
          </button>
        ))}
      </Reveal>
      <div className={s.panel}>
        {counts.map((c, i) => (
          <div
            key={c.name}
            id={`${id}-${i}`}
            role="group"
            aria-label={`${c.n} ${c.name}`}
            className={clsx(i === open && s.on)}
          >
            <h3>{c.title}</h3>
            {c.list}
          </div>
        ))}
      </div>
    </div>
  );
};
