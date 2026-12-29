'use client';
import ArrowForward from '@mui/icons-material/ArrowForward';
import clsx from 'clsx';
import { Fragment, useId, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import { TextLink } from '@/components/ui/links';
import { useHeld } from '@/hooks/useHeld';
import { track } from '@/lib/analytics';
import { title, whole } from '@/lib/text';
import s from './Answers.module.css';

export interface Answered {
  q: string;
  a: string;
  /** The page the answer comes from: [name, address]. */ from?: [string, string];
}

/** “No. It prepares…” starts with the word people came for. */
const short = (a: string) => a.match(/^(Yes|No)[.,]\s*/);

/**
 * Questions by subject. Yes and No can be read off the list without opening anything.
 * On phones an answer opens under its question. From 900px it stands beside the list, in large type.
 */
export const Answers = ({ groups }: { groups: { title: string; items: Answered[] }[] }) => {
  const id = useId();
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState(0);
  const hold = useHeld(open);
  const turn = (g: number) => {
    setGroup(g);
    setOpen(0);
  };
  return (
    <div>
      <fieldset className={s.groups}>
        <legend className="visually-hidden">Subject</legend>
        {groups.map((g, i) => (
          <Choice key={g.title} name={id} checked={i === group} onChoose={() => turn(i)}>
            {g.title}
            <small>{g.items.length}</small>
          </Choice>
        ))}
      </fieldset>
      {groups.map((g, i) => (
        <div
          key={g.title}
          role="group"
          aria-label={g.title}
          hidden={i !== group}
          className={s.list}
          style={{ '--count': g.items.length } as object}
        >
          {g.items.map(({ q, a, from }, n) => {
            const on = n === open;
            const word = short(a);
            const key = `${id}-${i}-${n}`;
            const next = (n + 1) % g.items.length;
            return (
              <Fragment key={q}>
                <h3 className={clsx(s.q, on && s.on)}>
                  <button
                    type="button"
                    id={`${key}-q`}
                    aria-expanded={on}
                    aria-controls={key}
                    onClick={(e) => {
                      hold(e.currentTarget);
                      setOpen(n);
                      track('faq_expand', { question: q.slice(0, 100) });
                    }}
                  >
                    <span>{title(q)}</span>
                    {word ? <em data-no={word[1] === 'No' || undefined}>{word[1]}</em> : null}
                  </button>
                </h3>
                <div id={key} role="region" aria-labelledby={`${key}-q`} className={clsx(s.a, on && s.on)}>
                  <div>
                    {word ? <strong>{word[1]}.</strong> : null}
                    <p>{whole(word ? a.slice(word[0].length).replace(/^./, (c) => c.toUpperCase()) : a)}</p>
                  </div>
                  <div className={s.foot}>
                    {from ? (
                      <TextLink href={from[1]} color="inherit">
                        {from[0]}
                      </TextLink>
                    ) : (
                      <span />
                    )}
                    <button type="button" onClick={() => setOpen(next)}>
                      Next question
                      <ArrowForward aria-hidden />
                    </button>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};
