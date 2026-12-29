'use client';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import { Fragment, type ReactNode, useId, useRef, useState } from 'react';
import { TextLink } from '@/components/ui/links';
import { useHeld } from '@/hooks/useHeld';
import { useToolUse } from '@/hooks/useToolUse';
import s from './Timeline.module.css';

type Stop = {
  time: string;
  title: string;
  text: string;
  href: string;
  /** The words of the link to the module. */ more: string;
  /** What the screen shows: [label, value]. */ screen: [string, string];
  picture: ReactNode;
};

/**
 * Stops on one line, and the open one below it. On phones the stops are above each other, and each opens in place.
 * Every stop is in the page from the start. On wide screens they share one place, so nothing moves when another one opens.
 */
export const Timeline = ({ stops }: { stops: Stop[] }) => {
  const id = useId();
  const [at, setAt] = useState(0);
  const hold = useHeld(at);
  const [report] = useToolUse('day-line');
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    const button = buttons.current[i]!;
    report();
    hold(button);
    setAt(i);
    button.focus({ preventScroll: true });
  };
  return (
    <div className={s.line} style={{ '--count': stops.length } as object}>
      {stops.map((x, i) => {
        const on = i === at;
        const next = (i + 1) % stops.length;
        return (
          <Fragment key={x.time}>
            <h3 className={clsx(s.stop, i <= at && s.passed, on && s.on)} style={{ '--at': i + 1 } as object}>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                onClick={() => go(i)}
              >
                <span className={s.time}>{x.time}</span>
                <span>{x.title}</span>
              </button>
            </h3>
            <div id={`${id}-${i}`} role="group" aria-label={x.title} className={clsx(s.stage, on && s.open)}>
              <div className={s.words}>
                <p className={s.text}>{x.text}</p>
                <p className={s.fact}>
                  <b>{x.screen[1]}</b>
                  <span>{x.screen[0]}</span>
                </p>
                <TextLink href={x.href}>{x.more}</TextLink>
              </div>
              <div className={s.picture} aria-hidden>
                {x.picture}
              </div>
              <button type="button" className={s.next} onClick={() => go(next)}>
                {next ? `Next: ${stops[next].time}` : 'Back to the start'}
                <ArrowRight aria-hidden />
              </button>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
};
