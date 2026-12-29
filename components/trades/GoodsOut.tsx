'use client';
import clsx from 'clsx';
import { useId, useState } from 'react';
import { Choice } from '@/components/ui/Choice';
import { usePlay } from '@/hooks/usePlay';
import { rupees } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import frame from './frame.module.css';
import s from './GoodsOut.module.css';

/** One customer’s month: three loads on challans, one bill for all of them, and the money coming back in two parts. Sample data. */
const STEPS: { day: string; kind: 'load' | 'bill' | 'money'; paper: string; amount: number; say: string }[] = [
  { day: 'Mon', kind: 'load', paper: 'Challan DC-0031', amount: 40000, say: 'The first load goes out.' },
  { day: 'Wed', kind: 'load', paper: 'Challan DC-0032', amount: 35000, say: 'The second load follows.' },
  { day: 'Fri', kind: 'load', paper: 'Challan DC-0033', amount: 43000, say: 'The third one makes it a full week.' },
  { day: 'Sat', kind: 'bill', paper: 'Invoice INV-0107', amount: 118000, say: 'One bill for all three challans.' },
  {
    day: 'Day 20',
    kind: 'money',
    paper: 'Receipt, by Arun',
    amount: 70000,
    say: 'Their rep brings a part of it back.',
  },
  {
    day: 'Day 30',
    kind: 'money',
    paper: 'Receipt, bank transfer',
    amount: 48000,
    say: 'The rest arrives. Nothing is open.',
  },
];

const ALL = 118000;

const sum = (kind: 'load' | 'money', at: number) =>
  STEPS.slice(0, at + 1)
    .filter((x) => x.kind === kind)
    .reduce((n, x) => n + x.amount, 0);

const Load = () => (
  <>
    <path d="M-40 -34h46v26h-46z" fill={COLOR.gold} />
    <path d="M-34 -28h15v14h-15zM-15 -28h15v14h-15z" fill={COLOR.goldDark} />
    <path d="M8 -26h16l10 11v7H8z" fill="#fff" />
    <path d="M13 -22h9l6 7H13z" fill={COLOR.ink} />
    <circle cx="-26" cy="-6" r="7" fill={COLOR.inkDark} stroke="#fff" strokeWidth="2.5" />
    <circle cx="20" cy="-6" r="7" fill={COLOR.inkDark} stroke="#fff" strokeWidth="2.5" />
  </>
);

const Bill = () => (
  <>
    <path d="M-17 -52h34v46l-5.700 -4-5.700 4-5.600 -4-5.600 4-5.700 -4-5.700 4z" fill="#fff" />
    <path d="M-11 -44h22v3h-22zM-11 -36h22v3h-22zM-11 -28h13v3h-13z" fill={COLOR.steel} />
    <path d="M-11 -21h22v6h-22z" fill={COLOR.gold} />
  </>
);

const Money = () => (
  <>
    <path d="M-26 -34h52v28h-52z" fill={COLOR.gold} />
    <path d="M-22 -30h44v20h-44z" fill="none" stroke={COLOR.ink} strokeWidth="1.500" />
    <text y="-13.500" textAnchor="middle" fontSize="19" fontWeight="800" fill={COLOR.ink}>
      ₹
    </text>
  </>
);

const MOVES = { load: Load, bill: Bill, money: Money };

/** Goods go right, money comes left, and the bar shows how much is still out. */
export const GoodsOut = () => {
  const name = useId();
  const [at, setAt] = useState(0);
  const [ref, touched] = usePlay('goods-out', () => setAt((n) => Math.min(n + 1, STEPS.length - 1)), STEPS.length - 1);
  const { kind, paper, amount, say } = STEPS[at];
  const Moving = MOVES[kind];
  const back = sum('money', at);
  const billed = at > 2 ? ALL - back : 0;
  const out = at > 2 ? 0 : sum('load', at);
  const parts: [string, number, string][] = [
    ['Sent on challans', out, s.sent],
    ['Billed, not paid', billed, s.billed],
    ['Back with you', back, s.back],
  ];
  return (
    <div ref={ref} className={frame.box}>
      <div className={clsx(frame.panel, s.trip)}>
        <svg aria-hidden viewBox="0 0 480 134">
          <path d="M0 112h480v22H0z" fill={COLOR.inkRaised} />
          <path d="M96 123h288" stroke={COLOR.steel} strokeWidth="2" strokeDasharray="10 8" />
          <path d="M12 112V52l40-22 40 22v60z" fill={COLOR.inkSoft} />
          <path d="M26 112V66h52v46z" fill={COLOR.inkDark} />
          <path d="M26 74h52M26 84h52M26 94h52M26 104h52" stroke={COLOR.inkRaised} strokeWidth="3" />
          <path d="M388 112V46h80v66z" fill={COLOR.panel} />
          <path d="M396 100V74h34v26z" fill={COLOR.sky} />
          <path d="M440 112V72h20v40z" fill={COLOR.inkRaised} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M${384 + i * 17.6} 42h17.600v14a8.800 8.800 0 0 1-17.600 0z`}
              fill={i % 2 ? '#fff' : COLOR.gold}
            />
          ))}
          <g key={at} className={kind === 'money' ? s.home : s.away} transform="translate(240 118)">
            <g>
              <Moving />
            </g>
          </g>
        </svg>
        <fieldset className={s.days}>
          <legend className="visually-hidden">Which day?</legend>
          {STEPS.map((x, i) => (
            <Choice
              key={x.day}
              name={name}
              checked={i === at}
              onChoose={() => {
                touched();
                setAt(i);
              }}
            >
              {x.day}
            </Choice>
          ))}
        </fieldset>
        <div className={s.note}>
          <div>
            <b>{paper}</b>
            <span>{say}</span>
          </div>
          <strong>{rupees(amount)}</strong>
        </div>
        <div aria-hidden className={s.stack}>
          {parts.map(([label, value, look]) => (
            <i key={label} className={look} style={{ width: `${(value / ALL) * 100}%` }} />
          ))}
        </div>
        <dl className={s.sums}>
          {parts.map(([label, value, look]) => (
            <div key={label}>
              <dt>
                <i aria-hidden className={look} />
                {label}
              </dt>
              <dd>{rupees(value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};
