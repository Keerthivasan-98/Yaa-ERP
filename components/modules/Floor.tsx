'use client';
import clsx from 'clsx';
import { Check } from 'lucide-react';
import { type ReactNode, useId, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import type { Happening } from '@/content/floor';
import { useToolUse } from '@/hooks/useToolUse';
import s from './Floor.module.css';

type Room = { id: string; name: string; text: string; size?: 'wide' | 'tall'; parts: ReactNode; picture?: ReactNode };

/** The plan of a business. Pick something that happens, and the rooms it reaches light up one after another. */
export const Floor = ({ rooms, events, shape }: { rooms: Room[]; events: Happening[]; shape: string }) => {
  const id = useId();
  const [at, setAt] = useState(0);
  const [report, used] = useToolUse('floor-plan');
  const choose = (i: number) => {
    report();
    setAt(i);
  };
  const order = Object.keys(events[at].moves);
  /** Room for the longest list, so the plan below never moves. */
  const most = Math.max(...events.map((e) => Object.keys(e.moves).length));
  return (
    <>
      <fieldset className={s.events}>
        <legend>Make something happen</legend>
        <div>
          {events.map((e, i) => (
            <Choice key={e.name} name={id} checked={i === at} onChoose={() => choose(i)}>
              {e.name}
            </Choice>
          ))}
        </div>
      </fieldset>
      {/* On small screens the rooms are further down, so the news is told here first. */}
      <ol key={at} className={s.log} style={{ '--most': most } as object} aria-hidden>
        {order.map((room, n) => (
          <li key={room} style={{ '--n': n } as object}>
            <Check strokeWidth={3.5} />
            <span>
              <b>{rooms.find((r) => r.id === room)!.name}.</b> {events[at].moves[room]}
            </span>
          </li>
        ))}
      </ol>
      <ul className={clsx(s.plan, s[shape])}>
        {rooms.map((r) => {
          const n = order.indexOf(r.id);
          return (
            <li
              key={r.id}
              className={clsx(s.room, r.size && s[r.size], n >= 0 && s.lit)}
              style={{ '--n': Math.max(n, 0) } as object}
            >
              <div className={s.sign}>
                <h3>{r.name}</h3>
                <p>{r.text}</p>
              </div>
              <div className={s.parts}>{r.parts}</div>
              {r.picture ? (
                <div className={s.picture} aria-hidden>
                  {r.picture}
                </div>
              ) : null}
              {/* A new key replays the arrival when the event changes. */}
              <p key={at} className={s.news}>
                {n >= 0 ? (
                  <>
                    <Check aria-hidden strokeWidth={3.5} />
                    <span>{events[at].moves[r.id]}</span>
                  </>
                ) : null}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="visually-hidden" role="status">
        {used.current ? `${events[at].name}. ${Object.values(events[at].moves).join('. ')}.` : ''}
      </p>
      <p className={s.note}>Shown with sample data.</p>
    </>
  );
};
