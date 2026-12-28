'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useState } from 'react';
import s from './Shown.module.css';

/** With `ask`, the visitor picks which of several pictures to see. */
export type ShownProps = { ask?: string; shots: { name: string; picture: ReactNode }[] };
/** A sample picture, or a question with a picture for each answer. Stands on a dark ground. */
export const Shown = ({ ask, shots, onUse }: ShownProps & { onUse?: () => void }) => {
  const name = useId();
  const [at, setAt] = useState(0);
  return (
    <div className={s.shown}>
      {ask ? (
        <fieldset className={s.ask}>
          <legend>{ask}</legend>
          <div>{shots.map((x, i) => <label key={x.name}><input className="pick" type="radio" name={name} checked={i === at} onChange={() => { onUse?.(); setAt(i); }} /><span>{x.name}</span></label>)}</div>
        </fieldset>
      ) : null}
      <div className={s.shots}>{shots.map((x, i) => <div key={x.name} className={clsx(s.shot, i === at && s.on)}>{x.picture}</div>)}</div>
      <div className={s.note}>Illustration with sample data</div>
    </div>
  );
};
