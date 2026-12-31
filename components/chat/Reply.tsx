import { CalendarDays } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Mood } from '@/content/chat';
import { clock, isoDay } from '@/lib/dates';
import s from './Reply.module.css';

/** What the bird says, as in the app: the bird in a pose that fits, its name, the time, and the date above the first reply of a day. */
export const Reply = ({
  pose,
  at,
  dated,
  children,
}: {
  pose: Exclude<Mood, 'idle'>;
  /** When it was said, in milliseconds. A reply that is still being looked up has none. */ at?: number;
  dated?: boolean;
  children: ReactNode;
}) => {
  const day = at && dated ? isoDay(at) : '';
  return (
    <div className={s.reply}>
      <img src={`/yaa-assistant/${pose}.webp`} alt="" width={400} height={400} draggable={false} />
      <div className={s.head}>
        <p>
          <b>YAA Assistant</b>
          {at ? <time dateTime={new Date(at).toISOString()}>{clock(at)}</time> : null}
        </p>
        {day ? (
          <span className={s.day}>
            <CalendarDays aria-hidden size="1.05rem" />
            {day === isoDay(Date.now()) ? `Today (${day})` : day}
          </span>
        ) : null}
      </div>
      <div className={s.body}>{children}</div>
    </div>
  );
};
