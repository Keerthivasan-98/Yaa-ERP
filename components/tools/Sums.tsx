import { Fragment } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import s from './Sums.module.css';

const blocks = (sum: string) =>
  (sum.match(/[×÷+−()]|[^×÷+−()]+/g) ?? [])
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => (
      <Fragment key={i}>
        {i ? ' ' : ''}
        {/^[×÷+−()]$/.test(p) ? <i>{p}</i> : <b>{p}</b>}
      </Fragment>
    ));

/** The sums behind a tool. Every number you need is a block, and every sign stands between two of them. */
export const Sums = ({ lines }: { lines: [string, string][] }) => (
  <Reveal component="dl" className={s.sums}>
    {lines.map(([name, sum]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>
          {sum
            .split(/(\(.+?\))/)
            .map((part, i) =>
              part.startsWith('(') ? <span key={i}>{blocks(part)}</span> : <Fragment key={i}>{blocks(part)}</Fragment>,
            )}
        </dd>
      </div>
    ))}
  </Reveal>
);
