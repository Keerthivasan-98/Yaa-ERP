import { SITE } from '@/lib/site';
import s from './RatingPlate.module.css';

/** The label on the back of the machine: what it is, what it needs, and what not to use it for. */
export const RatingPlate = ({ rows, caution }: { rows: [name: string, value: string][]; caution: string }) => (
  <figure className={s.plate}>
    <i aria-hidden />
    <i aria-hidden />
    <i aria-hidden />
    <i aria-hidden />
    <figcaption>
      {SITE.name}
      <span>Fact plate</span>
    </figcaption>
    <dl>
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div className={s.caution}>
        <dt>Not for</dt>
        <dd>{caution}</dd>
      </div>
    </dl>
  </figure>
);
