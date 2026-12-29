'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useState } from 'react';
import { useHeld } from '@/hooks/useHeld';
import { useToolUse } from '@/hooks/useToolUse';
import s from './Doors.module.css';

type Door = {
  name: string;
  icon: ReactNode;
  /** On the closed door, where there is room for it. */ promise: string;
  inside: ReactNode;
};

/** Doors side by side, and one of them is open. On phones they are above each other. */
export const Doors = ({ doors }: { doors: Door[] }) => {
  const id = useId();
  const [open, setOpen] = useState(0);
  const hold = useHeld(open);
  const [report] = useToolUse('open-a-door');
  return (
    <div className={s.doors}>
      {doors.map((d, i) => (
        <div key={d.name} className={clsx(s.door, i === open && s.on)}>
          <h3>
            <button
              type="button"
              aria-expanded={i === open}
              aria-controls={`${id}-${i}`}
              onClick={(e) => {
                report();
                hold(e.currentTarget);
                setOpen(i);
              }}
            >
              {d.icon}
              <span>{d.name}</span>
            </button>
          </h3>
          {i === open ? null : <p className={s.promise}>{d.promise}</p>}
          <div id={`${id}-${i}`} hidden={i !== open} className={s.inside}>
            {d.inside}
          </div>
        </div>
      ))}
    </div>
  );
};
