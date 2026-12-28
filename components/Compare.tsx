'use client';
import clsx from 'clsx';
import { Fragment, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import s from './Compare.module.css';

/** How much each word promises, out of four. The bars only repeat the words. */
const LEVEL: Record<string, number> = { Yes: 4, Often: 3, Usually: 3, Sometimes: 2, Varies: 2, Limited: 2, Rarely: 1, 'Usually not': 1, 'Usually an add-on': 1, No: 0 };
const level = (cell: string) => LEVEL[cell] ?? LEVEL[cell.split(',')[0]] ?? 0;

/** Pick what you use today. The table marks that column, and two notes say what would change. Phones show that column and ours. */
export const Compare = ({ columns, rows }: { columns: string[]; rows: string[][] }) => {
  const id = useId();
  const [at, setAt] = useState(0);
  const used = useRef(false);
  const choose = (i: number) => {
    if (!used.current) track('tool_use', { tool: 'compare' });
    used.current = true;
    setAt(i);
  };
  const ours = columns.length - 1;
  const need = (keep: (theirs: number, us: number) => boolean) => rows.filter(([, ...cells]) => keep(level(cells[at]), level(cells[ours]))).map(([name]) => name);
  const gain = need((theirs, us) => us === 4 && theirs < 3);
  const lose = need((theirs, us) => us === 0 && theirs > 1);
  return (
    <div className={s.compare}>
      <fieldset className={s.pick}>
        <legend>What do you use today?</legend>
        <div>{columns.slice(0, ours).map((c, i) => <label key={c}><input className="pick" type="radio" name={id} checked={i === at} onChange={() => choose(i)} /><span>{c}</span></label>)}</div>
      </fieldset>
      <div className={s.change} aria-live="polite">
        <div className={s.gain}><h3>You’d gain</h3><ul>{gain.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className={s.lose}><h3>You may give up</h3>{lose.length ? <ul>{lose.map((x) => <li key={x}>{x}</li>)}</ul> : <p>Nothing on this list</p>}</div>
      </div>
      <table className={s.table} style={{ '--ours': ours + 1 } as object}>
        <caption className="visually-hidden">YAA ERP compared with other kinds of software</caption>
        <thead><tr><th scope="col">What you need</th>{columns.map((c, i) => <th key={c} scope="col" className={clsx(i === ours ? s.ours : i === at ? s.at : s.other)}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {cells.map((cell, i) => <td key={i} className={clsx(i === ours ? s.ours : i === at ? s.at : s.other)}><span className={s.bars} aria-hidden>{[1, 2, 3, 4].map((n) => <Fragment key={n}><i data-full={n <= level(cell) || undefined} /></Fragment>)}</span>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
