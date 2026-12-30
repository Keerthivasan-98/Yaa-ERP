import { LayoutGrid, Mail, ThumbsDown, ThumbsUp } from 'lucide-react';
import { ButtonLink, TextLink } from '@/components/ui/links';
import { mailFor } from '@/content/chat';
import type { ChatEntry } from '@/lib/match';
import { title, whole } from '@/lib/text';
import s from './Message.module.css';

export interface Said {
  id: number;
  mine?: true;
  text: string;
  entry?: ChatEntry;
  /** The question it answers, when that is not word for word what was asked. */ about?: string;
  /** Questions to go on with. */ others?: string[];
  /** Shows the buttons that reach the team. The text goes in the email, and can be empty. */ team?: string;
  /** Nothing was found, or it is not certain. */ stuck?: true;
}

/** One message of the chat, with what belongs to an answer: its steps, the page it is from and what to ask next. */
export const Message = ({
  said: { mine, text, entry, about, others, team },
  path,
  last,
  onAsk,
  onRate,
  onTopics,
  onLeave,
}: {
  said: Said;
  path: string;
  /** Only the newest answer asks whether it helped. */ last: boolean;
  onAsk: (question: string) => void;
  onRate: (helped: boolean) => void;
  onTopics: () => void;
  /** A link to another page was followed. */ onLeave: () => void;
}) =>
  mine ? (
    <p className={s.mine}>
      <span className={s.unseen}>You asked: </span>
      {text}
    </p>
  ) : (
    <div className={s.reply}>
      <img src="/yaa-assistant/avatar.webp" alt="" width={120} height={120} />
      <div className={s.body}>
        <div className={s.answer}>
          {about ? <b>{title(about)}</b> : null}
          <p>{whole(text)}</p>
          {entry?.steps ? (
            <ol>
              {entry.steps.map((step) => (
                <li key={step}>{whole(step)}</li>
              ))}
            </ol>
          ) : null}
          {entry?.href && entry.href.split('#')[0] !== path ? (
            <TextLink href={entry.href} event="cta_click" place="chat" className={s.more} onClickCapture={onLeave}>
              {entry.more}
            </TextLink>
          ) : null}
        </div>
        {others?.length ? (
          <div className={s.others} role="group" aria-label="Questions to go on with">
            {others.map((q) => (
              <button key={q} type="button" onClick={() => onAsk(q)}>
                {title(q)}
              </button>
            ))}
          </div>
        ) : null}
        {team !== undefined ? (
          <div className={s.team}>
            <a href={mailFor(team)}>
              <Mail aria-hidden size="1.1rem" />
              {team ? 'Email this question' : 'Email us'}
            </a>
            {path === '/contact' ? null : (
              <ButtonLink href="/contact" place="chat" variant="outlined" size="small" onClickCapture={onLeave}>
                Contact page
              </ButtonLink>
            )}
          </div>
        ) : null}
        {last ? (
          <div className={s.after}>
            {entry ? (
              <div role="group" aria-label="Did this help?">
                <span>Did this help?</span>
                <button type="button" onClick={() => onRate(true)}>
                  <ThumbsUp aria-hidden size="1.05rem" />
                  Yes
                </button>
                <button type="button" onClick={() => onRate(false)}>
                  <ThumbsDown aria-hidden size="1.05rem" />
                  No
                </button>
              </div>
            ) : null}
            <button type="button" onClick={onTopics}>
              <LayoutGrid aria-hidden size="1.05rem" />
              All subjects
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
