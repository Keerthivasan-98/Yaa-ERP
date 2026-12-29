'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useRef, useState } from 'react';
import type { Sum } from '@/content/proofs';
import { useToolUse } from '@/hooks/useToolUse';
import { whole } from '@/lib/text';
import s from './AskBox.module.css';

type Item = { q: string; answer: ReactNode; email?: Sum[] };

/** Tap a question and the answer comes in, as it would in the app. Answers that offer an email show the preview, and wait for a yes. `children` are the words beside it. */
export const AskBox = ({ items, icon, children }: { items: Item[]; icon: ReactNode; children: ReactNode }) => {
  const id = useId();
  const [at, setAt] = useState(0);
  const [mail, setMail] = useState<'offer' | 'preview' | 'sent' | 'stopped'>('offer');
  const [asked, setAsked] = useState(false);
  const chat = useRef<HTMLDivElement>(null);
  const [count] = useToolUse('ask-copilot');
  const report = () => {
    count();
    setAsked(true);
  };
  const ask = (i: number) => {
    report();
    setAt(i);
    setMail('offer');
    // On phones the questions can be on screen without the answer above them.
    const box = chat.current;
    if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView();
  };
  const next = (step: typeof mail) => {
    report();
    setMail(step);
  };
  return (
    <div className={s.ask}>
      <div className={s.words}>{children}</div>
      <div ref={chat} className={s.chat}>
        <div className={s.bar}>
          <b>AI Copilot</b>
          <span>Sample data</span>
        </div>
        <div id={id} className={s.room} aria-live="polite">
          {items.map((x, i) => {
            const on = i === at;
            return (
              <div key={x.q} className={clsx(s.turn, on && s.on, on && asked && s.play)}>
                <p className={s.mine}>{whole(x.q)}</p>
                <div className={s.reply}>
                  <span aria-hidden className={s.dots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <div className={s.answer}>{x.answer}</div>
                </div>
                {x.email && (!on || mail === 'offer') ? (
                  <div className={s.offer}>
                    <button type="button" onClick={() => next('preview')}>
                      Email them a reminder
                    </button>
                  </div>
                ) : null}
                {x.email && on && mail !== 'offer' ? (
                  <div className={s.card} data-state={mail}>
                    {mail === 'preview' ? (
                      <>
                        <b>Send {x.email.length} emails?</b>
                        <p>
                          “Hello {x.email[0][0].split(',')[0]}, {x.email[0][1]} is still open on your account. When can
                          we expect it?”
                        </p>
                        <div>
                          <button type="button" onClick={() => next('sent')}>
                            Confirm
                          </button>
                          <button type="button" onClick={() => next('stopped')}>
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      <p>
                        <b>
                          {mail === 'sent'
                            ? `✓ Done. ${x.email.length} emails sent.`
                            : '✕ Cancelled. Nothing was changed.'}
                        </b>{' '}
                        {mail === 'sent'
                          ? 'Well, it would be. This is only a sample.'
                          : 'You always have the last word.'}
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div className={s.questions} role="group" aria-label="Questions to try">
          {items.map((x, i) => (
            <button key={x.q} type="button" aria-pressed={i === at} aria-controls={id} onClick={() => ask(i)}>
              {icon}
              <span>{whole(x.q)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
