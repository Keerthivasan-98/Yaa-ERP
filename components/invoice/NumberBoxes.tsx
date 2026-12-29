'use client';
import clsx from 'clsx';
import { Check, X } from 'lucide-react';
import { useState } from 'react';
import { TextBox } from '@/components/tools/TextBox';
import type { NUMBER_SAMPLES } from '@/content/resources';
import { useToolUse } from '@/hooks/useToolUse';
import { plain } from '@/lib/calc';
import s from './NumberBoxes.module.css';

const MOST = 16;

const many = (n: number) => `${n} ${n === 1 ? 'character' : 'characters'}`;

/** Sixteen boxes for an invoice number. What doesn’t fit, or isn’t allowed, turns red. */
export const NumberBoxes = ({ samples }: { samples: typeof NUMBER_SAMPLES }) => {
  const [no, setNo] = useState(samples[1].no);
  const [report] = useToolUse('invoice-number');
  const change = (value: string) => {
    report();
    setNo(value.trimStart().toUpperCase());
  };
  const chars = [...no];
  const allowed = (c: string) => /[A-Z0-9/-]/.test(c);
  const wrong = [...new Set(chars.filter((c) => !allowed(c)))].map((c) => (c === ' ' ? 'a space' : `“${c}”`));
  const over = chars.length - MOST;
  const ok = !wrong.length && over <= 0;
  const digits = no.match(/\d+$/)?.[0].length ?? 0;
  const why =
    samples.find((x) => x.no === no)?.why ??
    (wrong.length
      ? `You can’t use ${new Intl.ListFormat('en-IN').format(wrong)}. Use a hyphen or a slash.`
      : over > 0
        ? `${many(over)} too long. Shorten the year or the branch.`
        : 'It fits.');
  return (
    <div className={s.number}>
      <div className={s.form}>
        <TextBox mono label="Type your invoice number" value={no} onChange={change} maxLength={24} />
        <div aria-hidden className={s.boxes}>
          {Array.from({ length: Math.max(MOST, chars.length) }, (_, i) => (
            <i key={i} className={clsx(chars[i] && s.full, chars[i] && (i >= MOST || !allowed(chars[i])) && s.bad)}>
              {chars[i]}
            </i>
          ))}
        </div>
        <p role="status" className={clsx(s.verdict, no && !ok && s.no)}>
          {no ? (
            <>
              <b>
                {ok ? <Check aria-hidden strokeWidth={3.5} /> : <X aria-hidden strokeWidth={3.5} />}
                {ok ? 'Allowed' : 'Not allowed'}, {many(chars.length)}
              </b>
              <span>
                {why}
                {ok && digits
                  ? ` ${digits === 1 ? 'One digit' : `${digits} digits`} at the end will do for ${plain(10 ** digits - 1)} bills.`
                  : ''}
              </span>
            </>
          ) : (
            <span>Letters, numbers, hyphens and slashes. Nothing else.</span>
          )}
        </p>
      </div>
      <ul className={s.samples}>
        {samples.map((x) => (
          <li key={x.no}>
            <button type="button" aria-pressed={x.no === no} onClick={() => change(x.no)}>
              <b>{x.no}</b>
              <span className={clsx(!x.ok && s.no)}>
                {x.ok ? <Check aria-hidden strokeWidth={3.5} /> : <X aria-hidden strokeWidth={3.5} />}
                {x.ok ? 'Allowed' : 'Not allowed'}
              </span>
              <small>{x.why}</small>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
