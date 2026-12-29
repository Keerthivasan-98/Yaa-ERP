'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useState } from 'react';
import { useToolUse } from '@/hooks/useToolUse';
import s from './ReportShelf.module.css';

type Binder = { name: string; count: number; ask: string; items: string[]; picture: ReactNode };

/** The reports as binders on a shelf, each as thick as the number of reports in it. Pull one out and it lies open beside the shelf. */
export const ReportShelf = ({ binders, children }: { binders: Binder[]; children?: ReactNode }) => {
  const id = useId();
  const [open, setOpen] = useState(0);
  const [report] = useToolUse('report-shelf');
  const pull = (i: number) => {
    report();
    setOpen(i);
  };
  return (
    <div className={s.wrap}>
      <div className={s.case}>
        <div className={s.shelf} role="group" aria-label="Report groups">
          {binders.map((b, i) => (
            <button
              key={b.name}
              type="button"
              className={s.binder}
              aria-pressed={i === open}
              aria-controls={id}
              onClick={() => pull(i)}
              style={{ '--w': b.count, '--i': i } as object}
            >
              <span className={s.count}>{b.count}</span>
              <span className={s.name}>{b.name.replace(' and banking', '')}</span>
              <i aria-hidden />
            </button>
          ))}
        </div>
        <p className={s.sum}>
          <b>52</b>
          <span>reports in all. Export any of them as CSV, or print it.</span>
        </p>
      </div>
      <div id={id} className={s.open} aria-live="polite">
        {binders.map((b, i) => (
          <div key={b.name} className={clsx(s.pages, i === open && s.on)}>
            <div className={s.page}>
              <span className={s.tab}>{b.name}</span>
              <h3>{b.ask}</h3>
              <p>{b.count === b.items.length ? `All ${b.count} are here:` : `${b.count} reports, such as:`}</p>
              <ul>
                {b.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className={s.page}>
              {b.picture}
              <span className={s.note}>Sample data</span>
            </div>
          </div>
        ))}
        {children ? <div className={s.more}>{children}</div> : null}
      </div>
    </div>
  );
};
