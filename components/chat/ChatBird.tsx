import clsx from 'clsx';
import type { Mood } from '@/content/chat';
import s from './ChatBird.module.css';

const POSES = ['hello', 'listening', 'thinking', 'done', 'alert'] as const;

/** The YAA bird in the mood of the moment. The poses lie on top of each other and cross-fade. It is decoration: the words beside it say the same. */
export const ChatBird = ({ mood, className }: { mood: Mood; className?: string }) => (
  <span aria-hidden className={clsx(s.bird, s[mood], className)}>
    {POSES.map((pose) => (
      <img
        key={pose}
        src={`/yaa-assistant/${pose}.webp`}
        alt=""
        draggable={false}
        data-on={pose === (mood === 'idle' ? 'hello' : mood)}
      />
    ))}
  </span>
);
