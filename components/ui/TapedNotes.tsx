import { Reveal } from '@/components/motion/Reveal';
import s from './TapedNotes.module.css';

/** Three or four tips, taped to the wall by the till. */
export const TapedNotes = ({ items }: { items: { title: string; text: string }[] }) => (
  <Reveal component="ul" className={s.notes} style={{ '--count': items.length } as object}>
    {items.map((n) => (
      <li key={n.title}>
        <h3>{n.title}</h3>
        <p>{n.text}</p>
      </li>
    ))}
  </Reveal>
);
