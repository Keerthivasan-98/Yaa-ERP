'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import s from './Doors.module.css';
import { useHeld } from './useHeld';

type Door = { name: string; icon: ReactNode; inside: ReactNode };

/** Doors side by side, and one of them is open. On phones they are above each other. */
export const Doors = ({ doors }: { doors: Door[] }) => {
  const id = useId();
  const [open, setOpen] = useState(0);
  const hold = useHeld(open);
  const used = useRef(false);
  return (
    <div className={s.doors}>
      {doors.map((d, i) => (
        <div key={d.name} className={clsx(s.door, i === open && s.on)}>
          <h3><button type="button" aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={(e) => { if (!used.current) track('tool_use', { tool: 'open-a-door' }); used.current = true; hold(e.currentTarget); setOpen(i); }}>{d.icon}<span>{d.name}</span></button></h3>
          <div id={`${id}-${i}`} hidden={i !== open} className={s.inside}>{d.inside}</div>
        </div>
      ))}
    </div>
  );
};
