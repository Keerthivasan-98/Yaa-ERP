import { Num } from '@/components/motion/Num';
import { Reveal } from '@/components/motion/Reveal';
import type { Tool } from '@/content/tools';
import s from './WorkedSlip.module.css';

/** A worked example on a slip, with its title and its note on the paper. */
export const WorkedSlip = ({ title, rows, note }: Tool['example']) => (
  <Reveal className={s.worked}>
    <div className="slot">
      <div className="feed torn">
        <small>Worked example</small>
        <h3>{title}</h3>
        <table>
          <tbody>
            {rows.map(([k, v], i) => (
              <tr key={k} className={i === rows.length - 1 ? 'gold' : undefined} style={{ '--i': 24 } as object}>
                <th scope="row">{k}</th>
                <td>
                  <Num>{v}</Num>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{note}</p>
      </div>
    </div>
  </Reveal>
);
