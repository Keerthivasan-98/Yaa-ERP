'use client';
import WhatsApp from '@mui/icons-material/WhatsApp';
import Button from '@mui/material/Button';
import clsx from 'clsx';
import { RefreshCw } from 'lucide-react';
import { useId, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import { CopyButton } from '@/components/ui/CopyButton';
import type { FOUR_LINES, FOUR_RULES } from '@/content/messages';
import { useToolUse } from '@/hooks/useToolUse';
import { track } from '@/lib/analytics';
import s from './FourLines.module.css';

/** Which of our wordings a line shows. When `at` is one past the last, it shows the visitor’s own words. */
type Line = { at: number; own: string };

const START: Line[] = Array.from({ length: 4 }, () => ({ at: 0, own: '' }));

const LONG = 45;

/** Four rules with a line to write under each. The message builds up beside them, and so does the likely reply. */
export const FourLines = ({ rules, kinds }: { rules: typeof FOUR_RULES; kinds: typeof FOUR_LINES }) => {
  const id = useId();
  const [report] = useToolUse('four-lines');
  const [kind, setKind] = useState(0);
  const [all, setAll] = useState(() => kinds.map(() => START));
  const { lines, replies } = kinds[kind];
  const textOf = ({ at, own }: Line, i: number) => lines[i][at] ?? own;
  const texts = all[kind].map(textOf);
  const change = (i: number, line: Line) => {
    report();
    setAll(all.map((ls, k) => (k === kind ? ls.map((l, n) => (n === i ? line : l)) : ls)));
  };
  const message = texts
    .map((t) => t.trim())
    .filter(Boolean)
    .join('\n');
  const words = message.split(/\s+/).filter(Boolean).length;
  const reply = replies[all[kind][2].at];
  const sent = (how: string) => track('template_copy', { template: 'four-lines', language: 'en', how });

  return (
    <div className={s.desk}>
      <div className={s.sheet}>
        <fieldset className={s.kinds}>
          <legend>What are you writing about?</legend>
          <div>
            {kinds.map((k, i) => (
              <Choice key={k.name} name={id} checked={i === kind} onChoose={() => setKind(i)}>
                {k.name}
              </Choice>
            ))}
          </div>
        </fieldset>
        <ol className={s.rules}>
          {rules.map((r, i) => {
            const line = all[kind][i];
            return (
              <li key={r.title}>
                <div>
                  <h3 id={`${id}-${i}`}>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <div className={s.write}>
                  <textarea
                    aria-labelledby={`${id}-${i}`}
                    rows={2}
                    maxLength={200}
                    value={texts[i]}
                    onChange={(e) => change(i, { at: lines[i].length, own: e.target.value })}
                  />
                  <Button
                    size="small"
                    startIcon={<RefreshCw aria-hidden width="1.1rem" height="1.1rem" />}
                    aria-describedby={`${id}-${i}`}
                    onClick={() =>
                      change(i, { ...line, at: (line.at + 1) % (lines[i].length + (line.own.trim() ? 1 : 0)) })
                    }
                  >
                    Say it another way
                  </Button>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className={s.phone}>
        <div className={s.chat}>
          <p key={message} className={s.mine}>
            {message || 'Write a line, and it shows up here.'}
          </p>
          <p key={reply} className={clsx(s.theirs, !reply && s.none)}>
            {reply ?? '…'}
          </p>
        </div>
        <div className={s.send}>
          <p role="status">
            <b>
              {words} {words === 1 ? 'word' : 'words'}.
            </b>{' '}
            {words > LONG ? 'It’s getting long. Take something out.' : 'Short enough to be answered at the counter.'}
          </p>
          <div>
            <CopyButton text={message} color="inherit" onCopied={() => sent('copy')} />
            <Button
              component="a"
              href={`https://wa.me/?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              color="secondary"
              startIcon={<WhatsApp />}
              onClick={() => sent('whatsapp')}
            >
              Open in WhatsApp
            </Button>
          </div>
          <small>The names, amounts and replies are made up. Type your own over them. Nothing is sent to us.</small>
        </div>
      </div>
    </div>
  );
};
