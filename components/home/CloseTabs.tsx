'use client';
import clsx from 'clsx';
import { Check, X } from 'lucide-react';
import { type ReactNode, useRef, useState } from 'react';
import { useToolUse } from '@/hooks/useToolUse';
import s from './CloseTabs.module.css';

type Tool = { today: string; job: string; title: string; look: string; lines: string[]; link: ReactNode };

/** A messy desk with five windows. Close one, and its job moves into YAA ERP. */
export const CloseTabs = ({ tools }: { tools: Tool[] }) => {
  const [closed, setClosed] = useState<number[]>([]);
  const desk = useRef<HTMLDivElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const left = tools.length - closed.length;
  const [report] = useToolUse('close-five-tools');
  const close = (i: number) => {
    report();
    setClosed((c) => [...c, i]);
    // The button that was pressed is gone, so move on to the next window, or to the way back.
    requestAnimationFrame(() =>
      (desk.current?.querySelector<HTMLElement>('button:not([disabled])') ?? again.current)?.focus({
        preventScroll: true,
      }),
    );
  };
  return (
    <div className={s.wrap}>
      <div ref={desk} className={s.desk}>
        {tools.map((t, i) => (
          <div key={t.title} className={clsx(s.window, s[t.look], closed.includes(i) && s.closed)}>
            <div className={s.bar}>
              <span>{t.title}</span>
              <button
                type="button"
                aria-label={`Close ${t.today.toLowerCase()}`}
                disabled={closed.includes(i)}
                onClick={() => close(i)}
              >
                <X aria-hidden strokeWidth={3} />
              </button>
            </div>
            <div className={s.body} aria-hidden>
              {t.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          </div>
        ))}
        <div className={clsx(s.clear, !left && s.show)}>
          <strong>Desk cleared.</strong>
          <button ref={again} type="button" disabled={!!left} onClick={() => setClosed([])}>
            Open them again
          </button>
        </div>
      </div>
      <div className={s.app}>
        <div className={s.head}>
          <b>YAA ERP</b>
          <span role="status">{left ? `${left} still open on your desk` : 'Nothing left to close'}</span>
        </div>
        <ul>
          {tools.map((t, i) => (
            <li key={t.title} className={clsx(closed.includes(i) && s.in)}>
              <span aria-hidden className={s.box}>
                <Check strokeWidth={4} />
              </span>
              <div>
                <b>{t.job}</b>
                <p>
                  {t.today} <span aria-hidden>→</span>
                  <span className="visually-hidden">becomes</span> {t.link}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
