import {
  Boxes,
  CalendarCheck,
  IndianRupee,
  type LucideIcon,
  MessageCircle,
  ReceiptText,
  UserRound,
} from 'lucide-react';
import { type Mood, TOPICS } from '@/content/chat';
import { title } from '@/lib/text';
import { ChatBird } from './ChatBird';
import s from './Welcome.module.css';

const ICONS: Record<(typeof TOPICS)[number]['icon'], LucideIcon> = {
  price: IndianRupee,
  trial: CalendarCheck,
  bill: ReceiptText,
  stock: Boxes,
  whatsapp: MessageCircle,
  person: UserRound,
};

/** The first screen of the chat: the bird says hello, six subjects to tap, and questions that fit the page. */
export const Welcome = ({
  mood,
  questions,
  onAsk,
}: {
  mood: Mood;
  questions: string[];
  onAsk: (question: string) => void;
}) => (
  <>
    <div className={s.hero}>
      <p>
        Hello! How can I help <span>you today?</span>
      </p>
      <ChatBird mood={mood} className={s.bird} />
    </div>
    <ul className={s.tiles}>
      {TOPICS.map(({ icon, name }) => {
        const Icon = ICONS[icon];
        return (
          <li key={name}>
            <button type="button" onClick={() => onAsk(name)}>
              <i aria-hidden>
                <Icon size="1.3rem" />
              </i>
              {name}
            </button>
          </li>
        );
      })}
    </ul>
    <h3 className={s.head}>People often ask</h3>
    <ul className={s.list}>
      {questions.map((q) => (
        <li key={q}>
          <button type="button" onClick={() => onAsk(q)}>
            {title(q)}
          </button>
        </li>
      ))}
    </ul>
  </>
);
