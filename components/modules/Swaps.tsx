import { Check, X } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import s from './Swaps.module.css';

/** The same job without and with YAA ERP. A real table, so search and answer engines can read the pairs. */
export const Swaps = ({ rows }: { rows: string[][] }) => (
  <table className={s.swaps} role="table">
    <thead role="rowgroup">
      <tr role="row">
        <th scope="col" role="columnheader">
          Before
        </th>
        <th scope="col" role="columnheader">
          With YAA ERP
        </th>
      </tr>
    </thead>
    <Reveal component="tbody" role="rowgroup">
      {rows.map(([before, after]) => (
        <tr key={before} role="row">
          <td role="cell" className={s.before}>
            <div className="torn">
              <span className={s.tag}>
                <X aria-hidden className="draw" strokeWidth={3} width="1.4rem" height="1.4rem" />
                Before
              </span>
              {before}
            </div>
          </td>
          <td role="cell" className={s.after}>
            <div>
              <b>
                <Check aria-hidden className="draw" strokeWidth={4} width="1.5rem" height="1.5rem" />
                With YAA ERP
              </b>
              {after}
            </div>
          </td>
        </tr>
      ))}
    </Reveal>
  </table>
);
