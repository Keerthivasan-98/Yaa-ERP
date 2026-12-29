'use client';
import clsx from 'clsx';
import { Fragment, useId, useState } from 'react';
import type { BuyingQuestion } from '@/content/resources';
import { useHeld } from '@/hooks/useHeld';
import { useTicks } from '@/hooks/useTicks';
import { title } from '@/lib/text';
import { FitResult } from './FitResult';
import s from './MustHaves.module.css';

const WORD = { yes: 'Yes', part: 'Partly', no: 'No' };

/** Twelve questions with our own answer on the list. Open one for the reasons, tick the ones that matter, and the bar says whether we fit. */
export const MustHaves = ({ questions }: { questions: BuyingQuestion[] }) => {
  const id = useId();
  const [open, setOpen] = useState(0);
  const hold = useHeld(open);
  const { ids, toggle } = useTicks('must-haves');
  return (
    <div className={s.wrap}>
      <div aria-hidden className={s.head}>
        <span>Need it</span>
        <span>Question</span>
        <span>YAA ERP</span>
      </div>
      <div className={s.list} style={{ '--count': questions.length } as object}>
        {questions.map((x, i) => {
          const on = i === open;
          return (
            <Fragment key={x.id}>
              <div id={x.id} className={clsx(s.row, on && s.on)}>
                <label>
                  <input
                    className="tick"
                    type="checkbox"
                    aria-label={`I can’t do without ${x.name}`}
                    checked={ids.includes(x.id)}
                    onChange={() => toggle(x.id)}
                  />
                  <span aria-hidden>✓</span>
                </label>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`${id}-${i}`}
                    onClick={(e) => {
                      hold(e.currentTarget);
                      setOpen(i);
                    }}
                  >
                    {title(x.q)}
                  </button>
                </h3>
                <em data-is={x.ours}>{WORD[x.ours]}</em>
              </div>
              <div id={`${id}-${i}`} role="group" aria-label={x.q} className={clsx(s.more, on && s.on)}>
                <p aria-hidden className={s.title}>
                  {title(x.q)}
                </p>
                <dl>
                  <div>
                    <dt>Why ask</dt>
                    <dd>{x.why}</dd>
                  </div>
                  <div>
                    <dt>A good answer</dt>
                    <dd>{x.good}</dd>
                  </div>
                  <div className={s.ours}>
                    <dt>Our answer: {WORD[x.ours].toLowerCase()}</dt>
                    <dd>{x.answer}</dd>
                  </div>
                </dl>
              </div>
            </Fragment>
          );
        })}
      </div>
      <FitResult questions={questions.map(({ id: q, name, ours }) => ({ id: q, name, ours }))} />
    </div>
  );
};
