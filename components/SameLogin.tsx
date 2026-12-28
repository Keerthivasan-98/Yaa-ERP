'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import s from './SameLogin.module.css';

type Side = { name: string; menu: string[]; title: string; body: ReactNode };
/** The app’s own switch between its two suites. The menu and the screen change, and the person stays signed in. */
export const SameLogin = ({ sides }: { sides: [Side, Side] }) => {
  const name = useId();
  const [at, setAt] = useState(0);
  const used = useRef(false);
  const flip = (i: number) => {
    if (!used.current) track('tool_use', { tool: 'suite-switch' });
    used.current = true;
    setAt(i);
  };
  return (
    <figure className={s.figure}>
      <div className={s.app}>
        <div className={s.bar}>
          <fieldset><legend className="visually-hidden">Workspace</legend>{sides.map((x, i) => <label key={x.name}><input className="pick" type="radio" name={name} checked={i === at} onChange={() => flip(i)} /><span>{x.name}</span></label>)}</fieldset>
          <div className={s.menus}>{sides.map((x, i) => <ul key={x.name} className={clsx(i === at && s.on)}>{x.menu.map((m, n) => <li key={m} className={clsx(!n && s.here)}>{m}</li>)}</ul>)}</div>
          <div className={s.who}><b aria-hidden>P</b><span>Priya<small>Still signed in</small></span></div>
        </div>
        <div className={s.main} aria-live="polite">{sides.map((x, i) => <div key={x.name} className={clsx(i === at && s.on)}><h2>{x.title}</h2>{x.body}</div>)}</div>
      </div>
      <figcaption>Tap the switch. Illustration with sample data.</figcaption>
    </figure>
  );
};
