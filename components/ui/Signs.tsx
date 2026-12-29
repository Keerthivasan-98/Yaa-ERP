import clsx from 'clsx';
import { Reveal } from '@/components/motion/Reveal';
import { whole } from '@/lib/text';
import { GoArrow } from './GoArrow';
import { TextLink } from './links';
import s from './Signs.module.css';

/** Boards on posts, pointing onwards. `stack` puts them on one post, for a side column. */
export const Signs = ({
  items,
  stack,
}: {
  items: { kind: string; name: string; text: string; href: string }[];
  stack?: boolean;
}) => (
  <Reveal component="ul" className={clsx(s.signs, stack && s.stack)}>
    {items.map((i) => (
      <li key={i.href} className="lift">
        <div className={s.board}>
          <div>
            <small>{i.kind}</small>
            <h3>
              <TextLink className="stretch" href={i.href} color="inherit" underline="hover">
                {whole(i.name)}
              </TextLink>
            </h3>
            <p>{whole(i.text)}</p>
          </div>
          <GoArrow />
        </div>
      </li>
    ))}
  </Reveal>
);
