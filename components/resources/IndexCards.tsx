'use client';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import clsx from 'clsx';
import { useId, useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { Choice } from '@/components/ui/Choice';
import { TextLink } from '@/components/ui/links';
import { useToolUse } from '@/hooks/useToolUse';
import { whole } from '@/lib/text';
import s from './IndexCards.module.css';

export interface Card {
  id: string;
  term: string;
  text: string;
  example: string;
  /** Which of the places it belongs to. */ place: number;
}

/** A drawer of index cards. Picking a place moves its cards to the front. Nothing is ever hidden, so links to #hsn-code keep working. */
export const IndexCards = ({ places, cards }: { places: string[]; cards: Card[] }) => {
  const name = useId();
  const [lit, setLit] = useState(-1);
  const [drawer] = useAutoAnimate<HTMLDListElement>({ duration: 350 });
  const inOrder = [...cards].sort((a, b) => Number(b.place === lit) - Number(a.place === lit));
  const [report] = useToolUse('glossary-cards');
  const pick = (i: number) => {
    setLit(i);
    if (i >= 0) report();
  };
  return (
    <>
      <fieldset className={s.places}>
        <legend>Where did you see the word?</legend>
        <div>
          {['Anywhere', ...places].map((p, i) => (
            <Choice key={p} name={name} checked={i - 1 === lit} onChoose={() => pick(i - 1)}>
              {p}
            </Choice>
          ))}
        </div>
      </fieldset>
      <Reveal>
        <dl ref={drawer} className={s.cards}>
          {inOrder.map((c) => (
            <div key={c.id} id={c.id} className={clsx(s.card, c.place === lit && s.lit)}>
              <span aria-hidden className={s.tab}>
                {c.term[0]}
              </span>
              <dt>{whole(c.term)}</dt>
              <dd>{whole(c.text)}</dd>
              <dd className={s.example}>
                <span className="visually-hidden">Example: </span>
                {whole(c.example)}
              </dd>
            </div>
          ))}
          <div className={clsx(s.card, s.ask)}>
            <dt>Seen a word that isn’t here?</dt>
            <dd>
              <TextLink href="/contact" color="inherit">
                Ask us
              </TextLink>{' '}
              what it means.
            </dd>
          </div>
        </dl>
      </Reveal>
    </>
  );
};
