'use client';
import { ArrowUp, RotateCcw, Search, X } from 'lucide-react';
import { type FormEvent, type KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { findTopic, MOOD_LABEL, type Mood, PERSON, POPULAR, SAYS, smallTalk, TOPICS } from '@/content/chat';
import { useToolUse } from '@/hooks/useToolUse';
import { track } from '@/lib/analytics';
import { isoDay } from '@/lib/dates';
import { type ChatIndex, findAnswer, makeIndex, suggest } from '@/lib/match';
import { title } from '@/lib/text';
import { ChatBird } from './ChatBird';
import s from './ChatPanel.module.css';
import { Message, type Said } from './Message';
import { Reply } from './Reply';
import { Welcome } from './Welcome';

/** Long enough to see that a new answer is coming. */
const THINK_MS = 450;

/** How long a passing mood stays. */
const FLASH_MS = 2400;

const phone = () => window.matchMedia('(max-width: 599.95px)').matches;

/**
 * The chat. It covers the screen on a phone and stands in the corner everywhere else, where the page beside it can still be used.
 * The answers are fetched once and looked up here, so nothing a visitor types leaves the browser.
 */
export const ChatPanel = ({
  open,
  path,
  hint,
  onClose,
}: {
  open: boolean;
  path: string;
  hint: string;
  onClose: () => void;
}) => {
  const box = useRef<HTMLDialogElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const answers = useRef<Promise<ChatIndex>>(undefined);
  const next = useRef(0);
  /** Counts the conversations, so an answer that arrives after “start again” is dropped. */
  const round = useRef(0);
  const [index, setIndex] = useState<ChatIndex>();
  const [talk, setTalk] = useState<Said[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState<'hello' | 'done' | null>('hello');
  const [report] = useToolUse('ask-yaa');

  const fetchAnswers = () =>
    (answers.current ??= fetch('/chat-answers.json')
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((entries) => {
        const made = makeIndex(entries);
        setIndex(made);
        return made;
      })
      .catch((e) => {
        answers.current = undefined; // the next question tries again
        throw e;
      }));

  useEffect(() => {
    fetchAnswers().catch(() => {});
  }, []);

  useEffect(() => {
    const d = box.current;
    if (!d) return;
    if (!open) {
      d.close();
      return;
    }
    if (phone()) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
      // The keyboard of a phone covers the lower half of the screen. The chat keeps to what is left.
      const view = window.visualViewport;
      const fit = () => {
        d.style.setProperty('--high', `${view?.height ?? window.innerHeight}px`);
        d.style.setProperty('--top', `${view?.offsetTop ?? 0}px`);
      };
      fit();
      view?.addEventListener('resize', fit);
      view?.addEventListener('scroll', fit);
      return () => {
        document.documentElement.style.overflow = '';
        view?.removeEventListener('resize', fit);
        view?.removeEventListener('scroll', fit);
      };
    }
    d.show();
    field.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), FLASH_MS);
    return () => clearTimeout(t);
  }, [flash]);

  // The last question goes to the top, so that a long answer is read from its start.
  useEffect(() => {
    const el = room.current;
    if (!el) return;
    const mine = el.querySelectorAll<HTMLElement>('[data-mine]');
    const last = mine[mine.length - 1];
    const turns = el.querySelectorAll<HTMLElement>('[data-turn]');
    // Something the bird adds by itself, after a rating for example, is shown at the foot.
    const alone = turns.length > 1 && !busy && turns[turns.length - 2] !== last && turns[turns.length - 1] !== last;
    el.scrollTo({ top: alone ? el.scrollHeight : last ? last.offsetTop - 16 : 0 });
  }, [talk, busy]);

  // The box grows with the text, up to about four lines.
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [text]);

  const answer = async (question: string): Promise<Omit<Said, 'id' | 'at'>> => {
    const topic = findTopic(question);
    if (topic && topic.asks.length > 1)
      return { text: `What would you like to know about ${topic.about}?`, others: [...topic.asks] };
    const chat = smallTalk(question);
    if (chat) return { text: chat };
    if (!/[a-z0-9]/i.test(question)) return { text: SAYS.letters, team: question, stuck: true };
    let found;
    try {
      found = findAnswer(await fetchAnswers(), topic?.asks[0] ?? question);
    } catch {
      return { text: SAYS.failed, team: question, stuck: true };
    }
    // Only our own question is reported, never what was typed.
    track(
      'chat_answer',
      found.sure ? { found: 'yes', question: found.entry.q } : { found: found.others.length ? 'choice' : 'no' },
    );
    if (found.sure)
      return {
        text: found.entry.a,
        entry: found.entry,
        about: found.entry.q === question ? undefined : found.entry.q,
        others: found.others,
        team: found.entry.q === PERSON ? '' : undefined,
      };
    return {
      text: found.others.length ? SAYS.unsure : SAYS.unknown,
      others: found.others,
      team: question,
      stuck: true,
    };
  };

  const ask = async (typed: string) => {
    const question = typed.trim();
    if (!question || busy) return;
    report();
    setText('');
    setFlash(null);
    setBusy(true);
    setTalk((all) => [...all, { id: next.current++, at: Date.now(), mine: true, text: question }]);
    const mine = round.current;
    const [reply] = await Promise.all([answer(question), new Promise((r) => setTimeout(r, THINK_MS))]);
    if (mine !== round.current) return;
    setTalk((all) => [...all, { ...reply, id: next.current++, at: Date.now() }]);
    setBusy(false);
    if (reply.entry) setFlash('done');
    // The button that was pressed may be gone. On a phone this would open the keyboard over the answer.
    if (!phone()) field.current?.focus({ preventScroll: true });
  };

  const add = (reply: Omit<Said, 'id' | 'at'>) =>
    setTalk((all) => [...all, { ...reply, id: next.current++, at: Date.now() }]);
  /** The answer that was rated is the last one, and the question before it is the one to pass on. */
  const rate = (helped: boolean) => {
    track('chat_helpful', { helped, question: talk.at(-1)?.entry?.q ?? '' });
    if (helped) add({ text: SAYS.helped });
    else add({ text: SAYS.notHelped, team: talk.findLast((said) => said.mine)?.text ?? '', stuck: true });
  };
  const topics = () => add({ text: SAYS.topics, others: TOPICS.map((t) => t.name) });

  const restart = () => {
    round.current++;
    setTalk([]);
    setBusy(false);
    setFlash('hello');
    if (!phone()) field.current?.focus({ preventScroll: true });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(text);
  };
  const keys = (e: KeyboardEvent) => {
    // Not while a word is still being put together, as on Tamil and Hindi keyboards.
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void ask(text);
    }
  };
  /** On a phone the chat covers the page that was just opened. */
  const leave = () => {
    if (phone()) onClose();
  };

  /** What the bird offers on this page, then the questions that belong to it, then what most people ask. */
  const questions = useMemo(() => {
    const here = index?.rows.filter((r) => r.entry.href === path && !r.entry.general).map((r) => r.entry.q) ?? [];
    return [...new Set([hint, ...here.slice(0, 2), ...POPULAR])].slice(0, 4);
  }, [index, path, hint]);

  const guesses = useMemo(() => (index && !busy ? suggest(index, text) : []), [index, text, busy]);

  const mood: Mood = busy ? 'thinking' : text.trim() ? 'listening' : (flash ?? (talk.at(-1)?.stuck ? 'alert' : 'idle'));

  return (
    <dialog
      ref={box}
      className={`${s.panel} no-print`}
      aria-label="YAA Assistant"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
      }}
    >
      <header className={s.bar}>
        {talk.length ? <ChatBird mood={mood} className={s.bird} /> : null}
        <div className={s.name}>
          <h2>YAA Assistant</h2>
          <p role="status">{MOOD_LABEL[mood]}</p>
        </div>
        {talk.length ? (
          <button type="button" aria-label="Start again" title="Start again" onClick={restart}>
            <RotateCcw aria-hidden size="1.25rem" />
          </button>
        ) : null}
        <button type="button" aria-label="Close the chat" title="Close" onClick={onClose}>
          <X aria-hidden size="1.4rem" />
        </button>
      </header>
      <div ref={room} className={s.room} tabIndex={0} role="region" aria-label="Conversation">
        {talk.length ? null : <Welcome mood={mood} questions={questions} onAsk={ask} />}
        <div className={s.talk} role="log">
          {talk.map((said, i) => (
            <div key={said.id} data-turn data-mine={said.mine} className={s.turn}>
              <Message
                dated={!talk.slice(0, i).some((m) => !m.mine && isoDay(m.at) === isoDay(said.at))}
                said={said}
                path={path}
                last={!busy && i === talk.length - 1}
                onAsk={ask}
                onRate={rate}
                onTopics={topics}
                onLeave={leave}
              />
            </div>
          ))}
        </div>
        {busy ? (
          <div aria-hidden>
            <Reply pose="thinking">
              <div className={s.dots}>
                <i />
                <i />
                <i />
              </div>
            </Reply>
          </div>
        ) : null}
      </div>
      <form className={s.write} onSubmit={submit}>
        {guesses.length ? (
          <ul aria-label="Suggested questions">
            {guesses.map((q) => (
              <li key={q}>
                <button type="button" onClick={() => ask(q)}>
                  <Search aria-hidden size="1rem" />
                  {title(q)}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <div>
          <textarea
            ref={field}
            rows={1}
            value={text}
            maxLength={300}
            aria-label="Your question"
            placeholder="Type your question"
            enterKeyHint="send"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={keys}
          />
          <button type="submit" aria-label="Send" disabled={!text.trim() || busy}>
            <ArrowUp aria-hidden size="1.35rem" />
          </button>
        </div>
        <p>Answers come from this website. What you type stays in your browser.</p>
      </form>
    </dialog>
  );
};
