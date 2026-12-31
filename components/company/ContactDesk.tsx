'use client';
import clsx from 'clsx';
import Image from 'next/image';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { Choice } from '@/components/ui/Choice';
import { TextLink } from '@/components/ui/links';
import type { ContactTopic, QuickAnswer } from '@/content/company';
import { track } from '@/lib/analytics';
import { SITE } from '@/lib/site';
import { whole } from '@/lib/text';
import s from './ContactDesk.module.css';

/** “E-way bill” is found as e, way and eway. */
const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .split(/\s+/)
    .flatMap((w) => [w.replace(/[^a-z0-9]/g, ''), ...w.split(/[^a-z0-9]+/)]);

/** The lines under the message on the postcard, and what stands there until they are filled in. */
const SENDER = [
  ['name', 'Your name'],
  ['business', 'Business name'],
  ['phone', 'Phone number'],
  ['email', 'Email'],
] as const;

/** Pick a subject, get a tip on what to write, and see everything you type on a postcard. If the message asks something with a known answer, the answer appears under it. `children` are the words at the top of the page. */
export const ContactDesk = ({
  topics,
  answers,
  children,
}: {
  topics: ContactTopic[];
  answers: QuickAnswer[];
  children: ReactNode;
}) => {
  const [topic, setTopic] = useState(0);
  const [card, setCard] = useState({ name: '', business: '', phone: '', email: '', message: '' });
  const [posted, setPosted] = useState('');
  const told = useRef('');
  const typed = wordsOf(card.message);
  const answer = answers.find((a) => a.words.some((w) => typed.includes(w)));
  if (answer && told.current !== answer.q) {
    told.current = answer.q;
    track('quick_answer', { question: answer.q });
  }
  // A long message scrolls inside the card, so the words just typed stay in view.
  const written = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (written.current) written.current.scrollTop = written.current.scrollHeight;
  }, [card.message]);

  return (
    <div className={s.desk}>
      <div>{children}</div>

      <div className={s.form}>
        <EnquiryForm
          form="contact"
          topics={[topics[topic].name]}
          onChange={setCard}
          onSent={() =>
            setPosted(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }))
          }
          under={
            <div role="status">
              {answer ? (
                <div className={s.answer}>
                  <b>{whole(answer.q)}</b>
                  <p>
                    {whole(answer.a)}{' '}
                    <TextLink href={answer.href} event="cta_click" place="quick_answer">
                      {answer.more}
                    </TextLink>
                  </p>
                </div>
              ) : null}
            </div>
          }
        >
          <fieldset className={s.topics}>
            <legend>What’s it about?</legend>
            <div>
              {topics.map((t, i) => (
                <Choice key={t.name} name="topic" checked={i === topic} onChoose={() => setTopic(i)}>
                  {t.name}
                </Choice>
              ))}
            </div>
            {/* All tips share one place, so the fields below never move. */}
            <div className={s.tips} aria-live="polite">
              {topics.map((t, i) => (
                <p key={t.name} className={clsx(i === topic && s.on)}>
                  {t.tip}
                  {t.link ? (
                    <>
                      {' '}
                      <TextLink href={t.link[1]}>{t.link[0]}</TextLink>
                    </>
                  ) : null}
                </p>
              ))}
            </div>
          </fieldset>
        </EnquiryForm>
      </div>

      <section aria-label="Your message as a postcard" className={s.card}>
        <div className={s.note}>
          <b>{topics[topic].name}</b>
          <p ref={written} className={clsx(!card.message.trim() && s.empty)}>
            {card.message.trim() || 'What you write appears here.'}
          </p>
          <ul>
            {SENDER.map(([field, blank]) => (
              <li key={field} className={clsx(!card[field].trim() && s.empty)}>
                {card[field].trim() || blank}
              </li>
            ))}
          </ul>
        </div>
        <div className={s.side}>
          <div className={s.stamp}>
            <Image src="/logo-icon.png" alt="" width={56} height={56} />
          </div>
          {posted ? (
            <svg className={s.mark} viewBox="0 0 200 100" role="img" aria-label={`Posted on ${posted}`}>
              <circle cx="50" cy="50" r="44" />
              <circle cx="50" cy="50" r="30" />
              <path d="M98 26q12-10 24 0t24 0 24 0 24 0M98 44q12-10 24 0t24 0 24 0 24 0M98 62q12-10 24 0t24 0 24 0 24 0" />
              <text x="50" y="47">
                {posted.split(' ').slice(0, 2).join(' ')}
              </text>
              <text x="50" y="65">
                {posted.split(' ')[2]}
              </text>
            </svg>
          ) : null}
          <address>
            {SITE.name} team
            <br />
            <span>
              {SITE.email.split('@')[0]}@<wbr />
              {SITE.email.split('@')[1]}
            </span>
          </address>
        </div>
      </section>
    </div>
  );
};
