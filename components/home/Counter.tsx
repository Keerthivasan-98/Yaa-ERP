'use client';
import clsx from 'clsx';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useToolUse } from '@/hooks/useToolUse';
import s from './Counter.module.css';

export type CounterPart = {
  slug: string;
  name: string;
  icon: ReactNode;
  /** What the screen shows: a picture, and a bar with the summary and the link. */ picture: ReactNode;
  words: ReactNode;
};

type Side = {
  name: string;
  text: string;
  parts: CounterPart[];
  more?: { name: string; parts: CounterPart[] };
  button: ReactNode;
};

/** A shop counter with a screen on it. Goods on one side, clients on the other. Point at a part and the screen shows it. */
export const Counter = ({ sides }: { sides: [Side, Side] }) => {
  const all = sides.flatMap((side) => [...side.parts, ...(side.more?.parts ?? [])]);
  const [at, setAt] = useState(all[0].slug);
  const [report] = useToolUse('counter-screen');
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);
  const show = (slug: string) => {
    clearTimeout(wait.current);
    report();
    setAt(slug);
  };
  const list = (parts: CounterPart[]) => (
    <ul>
      {parts.map((p) => (
        <li key={p.slug}>
          <button
            type="button"
            aria-pressed={p.slug === at}
            onClick={() => show(p.slug)}
            // A mouse that only passes by should not change the screen.
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                clearTimeout(wait.current);
                wait.current = setTimeout(() => show(p.slug), 110);
              }
            }}
            onPointerLeave={() => clearTimeout(wait.current)}
          >
            {p.icon}
            <span>{p.name}</span>
          </button>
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
          {side.more ? (
            <>
              <h4>{side.more.name}</h4>
              {list(side.more.parts)}
            </>
          ) : null}
          <div className={s.go}>{side.button}</div>
        </div>
      ))}
      <div className={s.screen}>
        <div className={s.glass} aria-live="polite">
          {all.map((p) => (
            <div key={p.slug} className={clsx(s.view, p.slug === at && s.on)}>
              <div className={s.picture}>{p.picture}</div>
              <div className={s.words}>{p.words}</div>
            </div>
          ))}
        </div>
        <div aria-hidden className={s.stand} />
      </div>
      <div aria-hidden className={s.top} />
    </div>
  );
};
