'use client';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import clsx from 'clsx';
import { useId, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import { useToolUse } from '@/hooks/useToolUse';
import { whole } from '@/lib/text';
import s from './Compare.module.css';

/** How much each word promises, out of four. The bars only repeat the words. */
const LEVEL: Record<string, number> = {
  Yes: 4,
  Often: 3,
  Usually: 3,
  Sometimes: 2,
  Varies: 2,
  Limited: 2,
  Rarely: 1,
  'Usually not': 1,
  'Usually an add-on': 1,
  No: 0,
};

const level = (cell: string) => LEVEL[cell] ?? LEVEL[cell.split(',')[0]] ?? 0;

/** Four bars. With `from`, the bars above it are the ones that YAA ERP adds. */
const Bars = ({ of, from = of }: { of: number; from?: number }) => (
  <span className={s.bars} aria-hidden>
    {[1, 2, 3, 4].map((n) => (
      <i key={n} data-full={n <= of ? (n > from ? 'new' : 'old') : undefined} />
    ))}
  </span>
);

type Props = { columns: string[]; rows: string[][]; notes: Record<string, string> };

/** Pick what you use today, and see what you’d gain, keep and give up. The whole table is folded below. */
export const Compare = ({ columns, rows, notes }: Props) => {
  const id = useId();
  const [at, setAt] = useState(0);
  const [report] = useToolUse('compare');
  const choose = (i: number) => {
    report();
    setAt(i);
  };
  const ours = columns.length - 1;
  const need = (keep: (theirs: number, us: number) => boolean) =>
    rows
      .filter(([, ...cells]) => keep(level(cells[at]), level(cells[ours])))
      .map(([name, ...cells]) => ({ name, theirs: cells[at] }));
  const gain = need((theirs, us) => us === 4 && theirs < 3);
  const stay = need((theirs, us) => us === 4 && theirs > 2);
  const lose = need((theirs, us) => us === 0 && theirs > 1);
  return (
    <div className={s.compare}>
      <fieldset className={s.pick}>
        <legend>What do you use today?</legend>
        <div>
          {columns.slice(0, ours).map((c, i) => (
            <Choice key={c} name={id} checked={i === at} onChoose={() => choose(i)}>
              {c}
            </Choice>
          ))}
        </div>
      </fieldset>
      <p className="visually-hidden" role="status">
        {`${columns[at]}: ${gain.length} to gain, ${stay.length} to keep, ${lose.length} to give up.`}
      </p>
      <div className={s.change}>
        <div className={s.gain}>
          <h3>
            <b>{gain.length}</b> things you’d gain
          </h3>
          <ul key={at}>
            {gain.map((x) => (
              <li key={x.name}>
                <div>
                  <strong>{whole(x.name)}</strong>
                  <p>{notes[x.name]}</p>
                </div>
                <div className={s.step}>
                  <Bars of={4} from={level(x.theirs)} />
                  <span>
                    {x.theirs}{' '}
                    <span className={s.now}>
                      <span aria-hidden>→ </span>
                      <span className="visually-hidden">today, </span>
                      <b>Yes</b>
                    </span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.stay}>
          <h3>What stays</h3>
          <ul key={at}>
            {stay.map((x) => (
              <li key={x.name}>{x.name}</li>
            ))}
          </ul>
        </div>
        <div className={s.lose}>
          <h3>What you may give up</h3>
          {lose.length ? (
            <ul key={at}>
              {lose.map((x) => (
                <li key={x.name}>
                  <strong>{x.name}</strong>
                  <p>{notes[x.name]}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>Nothing on this list. Check the special features you use before you move.</p>
          )}
        </div>
      </div>
      <details className={s.all}>
        <summary>
          See the full table
          <KeyboardArrowDown aria-hidden />
        </summary>
        <table className={s.table} style={{ '--ours': ours + 1 } as object}>
          <caption className="visually-hidden">YAA ERP compared with other kinds of software</caption>
          <thead>
            <tr>
              <th scope="col">What you need</th>
              {columns.map((c, i) => (
                <th key={c} scope="col" className={clsx(i === ours ? s.ours : i === at ? s.at : s.other)}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {cells.map((cell, i) => (
                  <td key={i} className={clsx(i === ours ? s.ours : i === at ? s.at : s.other)}>
                    <Bars of={level(cell)} />
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
};
