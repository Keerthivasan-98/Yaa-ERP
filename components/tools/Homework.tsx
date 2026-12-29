import { Check, X } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { TextLink } from '@/components/ui/links';
import { toolPath, TOOLS } from '@/content/tools';
import { whole } from '@/lib/text';
import s from './Homework.module.css';

/** What each tool catches, marked in an exercise book: the usual answer in red, the right one in green. */
export const Homework = () => (
  <Reveal component="ol" className={s.book}>
    {TOOLS.map(({ slug, name, trap }) => (
      <li key={slug} className="lift">
        <div>
          <h3>{whole(trap.title)}</h3>
          <TextLink className="stretch" href={toolPath(slug)}>
            {name}
          </TextLink>
        </div>
        <p className={s.bad}>
          <X aria-label="Wrong" className="draw" strokeWidth={3} />
          <span>
            {trap.wrong[0]}
            <b>{trap.wrong[1]}</b>
          </span>
        </p>
        <p className={s.ok}>
          <Check aria-label="Right" className="draw" strokeWidth={3} />
          <span>
            {trap.right[0]}
            <b>{trap.right[1]}</b>
          </span>
        </p>
      </li>
    ))}
  </Reveal>
);
