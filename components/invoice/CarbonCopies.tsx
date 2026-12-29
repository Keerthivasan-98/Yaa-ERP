import { Reveal } from '@/components/motion/Reveal';
import s from './CarbonCopies.module.css';

/** White for the buyer, pink for the road, yellow for the file, as in a carbon bill book. */
export const CarbonCopies = ({ copies }: { copies: { mark: string; who: string; when: string }[] }) => (
  <Reveal component="ul" className={s.copies}>
    {copies.map((c) => (
      <li key={c.mark}>
        <div className={s.sheet}>
          <h3>{c.mark}</h3>
          <p>{c.who}</p>
          <div aria-hidden className={s.bones}>
            <i />
            <i />
            <i />
            <i />
          </div>
          <span>{c.when}</span>
        </div>
      </li>
    ))}
  </Reveal>
);
