import { ArrowDown } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { NOT_YET } from '@/content/features';
import { whole } from '@/lib/text';
import s from './LeftToYou.module.css';

/** The jobs the app does not do. Each is a slip in two halves: how far the app goes, and what the visitor does from there. */
export const LeftToYou = () => (
  <Reveal component="ul" className={s.slips}>
    {NOT_YET.map((n) => (
      <li key={n.title}>
        <h3>{n.title}</h3>
        <div className={s.ours}>
          <b>YAA ERP</b>
          <p>{whole(n.ours)}</p>
        </div>
        <div className={s.yours}>
          <ArrowDown aria-hidden strokeWidth={3} />
          <b>Then you</b>
          <p>{whole(n.yours)}</p>
        </div>
      </li>
    ))}
  </Reveal>
);
