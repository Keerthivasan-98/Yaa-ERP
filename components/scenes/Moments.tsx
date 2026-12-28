// The moments of a day (or of a client’s first year) as cards: when, what happens, and what the screen shows.
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import type { Moment } from '@/content/pages';
import { TextLink } from '../links';
import { Num, Reveal } from '../motion';
import { MomentPicture } from '../visuals';
import s from './Moments.module.css';

/** “9:15 am” is a big clock with a small am. “Morning” and “Day 1” stay whole. */
const Time = ({ time }: { time: string }) => {
  const [, clock, half] = time.match(/^([\d:]+) (am|pm)$/) ?? [];
  return <span className={s.time}><span>{clock ?? time}{half ? <small> {half}</small> : null}</span></span>;
};

/** Side by side on wide screens, in a pile on phones. With `deck` they are a pile everywhere, and wide screens add the pictures. */
export const Moments = ({ moments, deck, className }: { moments: Moment[]; deck?: boolean; className?: string }) => (
  <Reveal component="ol" className={clsx(s.moments, deck && s.deck, className)}>
    {moments.map((m, i) => (
      <li key={m.time} className="lift" style={{ '--i': i } as object}>
        <div className={s.words}>
          <Time time={m.time} />
          <Typography variant="h3" sx={{ mt: 2 }}><TextLink className="stretch" href={m.href} color="inherit" underline="hover">{m.title}</TextLink></Typography>
          <Typography className={s.text} sx={{ mt: 1 }}>{m.text}</Typography>
        </div>
        <div className={s.screen}><span>{m.screen[0]}</span><b><Num>{m.screen[1]}</Num></b></div>
        {deck ? <div className={s.picture} aria-hidden><MomentPicture kind={m.picture} /></div> : null}
      </li>
    ))}
  </Reveal>
);
