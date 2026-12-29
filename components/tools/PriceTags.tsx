import clsx from 'clsx';
import { Check, X } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import type { Tool } from '@/content/tools';
import s from './PriceTags.module.css';

/** The wrong way and the right way, on two price tags. A `fact` has no wrong side, so its tags carry no mark. */
export const PriceTags = ({ wrong, right, fact }: Pick<Tool['trap'], 'wrong' | 'right' | 'fact'>) => (
  <Reveal className={s.tags}>
    {[wrong, right].map(([label, value], i) => (
      <div key={label} className={clsx(s.tag, i && s.good, value.length < 13 && s.big)}>
        <svg aria-hidden viewBox="0 0 60 100" preserveAspectRatio="none">
          <path d="M30 100C30 62 8 46 2 0" />
        </svg>
        <div>
          {fact ? null : i ? (
            <Check aria-label="Right" className="draw" strokeWidth={3.5} />
          ) : (
            <X aria-label="Wrong" className="draw" strokeWidth={3.5} />
          )}
          <span>{label}</span>
          <b>{value}</b>
        </div>
      </div>
    ))}
  </Reveal>
);
