'use client';
import clsx from 'clsx';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import s from './Counter.module.css';

export type CounterPart = { slug: string; name: string; icon: ReactNode; /** What the screen shows: the picture, the summary and the link. */ view: ReactNode };
type Side = { name: string; text: string; parts: CounterPart[]; more?: { name: string; parts: CounterPart[] }; button: ReactNode };

/** A shop counter with a screen on it. Goods on one side, clients on the other. Point at a part and the screen shows it. */
export const Counter = ({ sides }: { sides: [Side, Side] }) => {
  const all = sides.flatMap((side) => [...side.parts, ...(side.more?.parts ?? [])]);
  const [at, setAt] = useState(all[0].slug);
  const used = useRef(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  const show = (slug: string) => {
    clearTimeout(wait.current);
    if (!used.current) track('tool_use', { tool: 'counter-screen' });
    used.current = true;
    setAt(slug);
  };
  const list = (parts: CounterPart[]) => (
    <ul>
      {parts.map((p) => (
        <li key={p.slug}>
          <button
            type="button" aria-pressed={p.slug === at} onClick={() => show(p.slug)}
            // A mouse that only passes by should not change the screen.
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') { clearTimeout(wait.current); wait.current = setTimeout(() => show(p.slug), 110); } }} onPointerLeave={() => clearTimeout(wait.current)}
          >{p.icon}<span>{p.name}</span></button>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={s.counter}>
      {sides.map((side, i) => (
        <div key={side.name} className={clsx(s.side, i ? s.right : s.left)}>
          <h3>{side.name}</h3>
          <p>{side.text}</p>
          {list(side.parts)}
          {side.more ? <><h4>{side.more.name}</h4>{list(side.more.parts)}</> : null}
          <div className={s.go}>{side.button}</div>
        </div>
      ))}
      <div className={s.screen}>
        <div className={s.glass} aria-live="polite">{all.map((p) => <div key={p.slug} className={clsx(s.view, p.slug === at && s.on)}>{p.view}</div>)}</div>
        <div aria-hidden className={s.stand} />
      </div>
      <div aria-hidden className={s.top} />
    </div>
  );
};
