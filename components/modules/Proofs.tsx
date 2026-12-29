'use client';
import clsx from 'clsx';
import { Fragment, useId, useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { Shown, type ShownProps } from '@/components/ui/Shown';
import { useHeld } from '@/hooks/useHeld';
import { useToolUse } from '@/hooks/useToolUse';
import s from './Proofs.module.css';

/** A point, and the picture that shows it. */
export type ProofItem = { title: string; text: string } & ShownProps;

/**
 * Pick a point and watch it happen beside it. On phones the picture opens under its own point.
 * All pictures are in the page from the start and share one place on wide screens, so nothing moves when another one shows.
 */
export const Proofs = ({ items }: { items: ProofItem[] }) => {
  const id = useId();
  const [open, setOpen] = useState(0);
  const hold = useHeld(open);
  const [report] = useToolUse('see-it-work');
  return (
    <Reveal className={s.proofs} style={{ '--count': items.length } as object}>
      {items.map((p, i) => {
        const on = i === open;
        return (
          <Fragment key={p.title}>
            <div className={clsx(s.claim, on && s.on)}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`${id}-${i}`}
                  onClick={(e) => {
                    report();
                    hold(e.currentTarget);
                    setOpen(i);
                  }}
                >
                  {p.title}
                </button>
              </h3>
              <p>{p.text}</p>
            </div>
            <div id={`${id}-${i}`} role="group" aria-label={`Sample: ${p.title}`} className={clsx(s.stage, on && s.on)}>
              <Shown ask={p.ask} shots={p.shots} onUse={report} />
            </div>
          </Fragment>
        );
      })}
    </Reveal>
  );
};
