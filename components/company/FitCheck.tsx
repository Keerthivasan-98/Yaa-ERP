'use client';
import clsx from 'clsx';
import { type ReactNode, useId, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import { useToolUse } from '@/hooks/useToolUse';
import { whole } from '@/lib/text';
import s from './FitCheck.module.css';

type Question = { q: string; name: string; yes: string; no: string };

const list = (names: string[]) => new Intl.ListFormat('en-IN').format(names);

/** Three questions that would rule YAA ERP out. `go` is shown when nothing does, and `stop` when something does. */
export const FitCheck = ({ questions, go, stop }: { questions: Question[]; go: ReactNode; stop: ReactNode }) => {
  const id = useId();
  const [said, setSaid] = useState<(boolean | null)[]>(() => questions.map(() => null));
  const [report] = useToolUse('fit-check');
  const answer = (i: number, yes: boolean) => {
    report();
    setSaid((all) => all.map((x, n) => (n === i ? yes : x)));
  };
  const against = questions.filter((_, i) => said[i]).map((x) => x.name);
  const left = said.filter((x) => x === null).length;
  const verdict = against.length
    ? 'Look elsewhere first.'
    : left
      ? `${left} ${left === 1 ? 'question' : 'questions'} to go`
      : 'Nothing here stops you.';
  return (
    <div className={s.check}>
      <ol className={s.asks}>
        {questions.map((x, i) => (
          <li key={x.q} data-said={said[i] === null ? undefined : said[i] ? 'yes' : 'no'}>
            <fieldset>
              <legend>{whole(x.q)}</legend>
              <div className={s.pick}>
                {[true, false].map((yes) => (
                  <Choice
                    key={String(yes)}
                    name={`${id}-${i}`}
                    checked={said[i] === yes}
                    onChoose={() => answer(i, yes)}
                  >
                    {yes ? 'Yes' : 'No'}
                  </Choice>
                ))}
              </div>
            </fieldset>
            {/* Until there is an answer, everyone sees the one that matters most. */}
            <div className={s.says}>
              <p className={clsx(said[i] !== false && s.on)}>
                {said[i] === null ? <b>If yes: </b> : null}
                {whole(x.yes)}
              </p>
              <p className={clsx(said[i] === false && s.on)}>{whole(x.no)}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className={s.verdict} data-bad={against.length ? '' : undefined}>
        <div role="status">
          <strong>{verdict}</strong>
          <p>
            {against.length
              ? whole(`YAA ERP doesn’t do this today: ${list(against)}.`)
              : left
                ? 'One yes is enough to rule us out. Better now than on day six of the trial.'
                : 'Try it with your own bills. That’s the only test that counts.'}
          </p>
        </div>
        {against.length ? stop : left ? null : go}
      </div>
    </div>
  );
};
