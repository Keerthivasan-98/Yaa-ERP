'use client';
import Box from '@mui/material/Box';
import { type KeyboardEvent, type PointerEvent, useEffect, useState } from 'react';
import { num, plain, reorder } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import { Bench } from './Bench';
import { Field } from './Field';
import { Slip } from './Slip';

const days = (n: number) => `${plain(n, 1)} ${n === 1 ? 'day' : 'days'}`;

const SOFT = COLOR.inkSoft;

/** Stock falling day by day. The same facts are in the numbered list under it. */
const Fall = ({
  perDay,
  stock,
  level,
  orderDay,
  arriveDay,
}: {
  perDay: number;
  stock: number;
  level: number;
  orderDay: number;
  arriveDay: number;
}) => {
  const [day, setDay] = useState<number | null>(null);
  const empty = stock / perDay;
  const span = Math.max(empty, arriveDay, 1);
  const top = Math.max(stock, level) * 1.12;
  const at = (d: number) => Math.max(0, stock - perDay * d);
  const x = (d: number) => (d / span) * 100;
  const y = (v: number) => (v / top) * 100;
  const last = Math.floor(span);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setDay(Math.min(last, Math.max(0, Math.round(((e.clientX - box.left) / box.width) * span))));
  };
  const keys = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setDay((d) => Math.min(last, Math.max(0, (d ?? 0) + step)));
  };
  const says = (d: number) => `Day ${d}: ${plain(at(d), 1)} left`;
  const labelLeft = orderDay / span > 0.5;
  // From right to left: a dot that would cover the one before it moves up a step.
  let lift = 0;
  const dots = [
    { n: 1, d: orderDay },
    { n: 2, d: arriveDay },
    { n: 3, d: empty },
  ]
    .sort((a, b) => b.d - a.d)
    .map((dot, i, all) => {
      lift = i && x(all[i - 1].d) - x(dot.d) < 7 ? lift + 1 : 0;
      return { ...dot, lift };
    });

  return (
    <Box
      role="slider"
      tabIndex={0}
      aria-label="Stock left on each day"
      aria-valuemin={0}
      aria-valuemax={last}
      aria-valuenow={day ?? 0}
      aria-valuetext={says(day ?? 0)}
      onKeyDown={keys}
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={() => setDay(null)}
      onBlur={() => setDay(null)}
      sx={{
        position: 'relative',
        height: '12rem',
        borderBottom: `1px solid ${SOFT}`,
        cursor: 'crosshair',
        touchAction: 'pan-y',
      }}
    >
      <Box
        component="svg"
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
      >
        <polygon points={`0,100 0,${100 - y(stock)} ${x(empty)},100`} fill={COLOR.gold} opacity="0.12" />
        <line
          x1="0"
          x2="100"
          y1={100 - y(level)}
          y2={100 - y(level)}
          stroke={SOFT}
          strokeWidth="1.5"
          strokeDasharray="6 4"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={`0,${100 - y(stock)} ${x(empty)},100`}
          fill="none"
          stroke={COLOR.gold}
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </Box>
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: `calc(${y(level)}% + 0.25rem)`,
          ...(labelLeft ? { left: 0 } : { right: 0 }),
          color: SOFT,
          fontSize: '0.88rem',
        }}
      >
        Reorder level {plain(level)}
      </Box>
      {dots.map(({ n, d, lift: up }) => (
        <Dot key={n} n={n} left={x(d)} bottom={`calc(${y(at(d))}% + ${up * 1.6}rem)`} />
      ))}
      {day === null ? null : (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${x(day)}%`,
            borderLeft: '1px solid #fff',
            pointerEvents: 'none',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              ...(x(day) > 60 ? { right: '0.4rem' } : { left: '0.4rem' }),
              whiteSpace: 'nowrap',
              bgcolor: '#fff',
              color: 'text.primary',
              fontWeight: 700,
              fontSize: '0.9rem',
              px: 1,
              py: 0.5,
              borderRadius: '4px',
            }}
          >
            {says(day)}
          </Box>
        </Box>
      )}
    </Box>
  );
};

const Dot = ({ n, left, bottom }: { n: number; left?: number; bottom?: string }) => (
  <Box
    aria-hidden
    component="span"
    sx={{
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      width: '1.5rem',
      height: '1.5rem',
      borderRadius: '50%',
      bgcolor: '#fff',
      color: 'primary.main',
      fontSize: '0.875rem',
      fontWeight: 800,
      lineHeight: 1,
      ...(left === undefined
        ? {}
        : {
            position: 'absolute',
            left: `${left}%`,
            bottom,
            transform: 'translate(-50%, 50%)',
            boxShadow: `0 0 0 2px ${COLOR.ink}`,
            pointerEvents: 'none',
          }),
    }}
  >
    {n}
  </Box>
);

export const ReorderLevel = () => {
  const [sold, setSold] = useState('8');
  const [lead, setLead] = useState('5');
  const [spare, setSpare] = useState('3');
  const [stock, setStock] = useState('120');
  // Known only in the visitor’s browser: the page itself was built on another day.
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const v = { perDay: num(sold), lead: num(lead), safety: num(spare), stock: num(stock) };
  const r = reorder(v);
  const date = (d: number) =>
    today
      ? new Date(today.getFullYear(), today.getMonth(), today.getDate() + Math.floor(d)).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          ...(d > 300 ? { year: 'numeric' } : { weekday: 'short' }),
        })
      : `day ${Math.floor(d)}`;
  const arrive = r.orderIn + v.lead;
  const dry = Math.max(0, arrive - r.lasts);
  const events: [string, string][] = [
    ['Place the order', r.orderIn ? date(r.orderIn) : 'Today'],
    ['New stock arrives', date(arrive)],
    ['The shelf would be empty', date(r.lasts)],
  ];

  return (
    <Bench
      tool="reorder-level"
      slip={
        <Slip
          title="When to order"
          rows={[
            ['Stock will last', v.perDay ? days(r.lasts) : 'Enter daily sales'],
            ['Order when stock falls to', plain(r.level)],
          ]}
          total={['Place the order', !v.perDay ? 'Not yet' : r.orderIn ? `in ${days(r.orderIn)}` : 'today']}
          words={
            dry > 0 && v.perDay
              ? `Even if you order today, you’ll be out of it for about ${days(Math.ceil(dry))}.`
              : `${plain(v.perDay)} × (${plain(v.lead)} + ${plain(v.safety)}) = ${plain(v.perDay * (v.lead + v.safety))}`
          }
        />
      }
      below={
        v.perDay && v.stock ? (
          <Box>
            <Fall
              key={`${sold}|${stock}|${lead}|${spare}`}
              perDay={v.perDay}
              stock={v.stock}
              level={r.level}
              orderDay={r.orderIn}
              arriveDay={arrive}
            />
            <Box
              component="ol"
              sx={{
                listStyle: 'none',
                m: 0,
                mt: 2.5,
                p: 0,
                display: 'flex',
                flexWrap: 'wrap',
                columnGap: 3,
                rowGap: 1,
              }}
            >
              {events.map(([what, when], i) => (
                <Box component="li" key={what} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Dot n={i + 1} />
                  <span>
                    {what}: <b>{when}</b>
                  </span>
                </Box>
              ))}
            </Box>
          </Box>
        ) : undefined
      }
    >
      <Field label="Sold in a day" value={sold} onChange={setSold} />
      <Field label="Delivery takes" after="days" value={lead} onChange={setLead} />
      <Field label="Spare days" after="days" value={spare} onChange={setSpare} />
      <Field label="In stock now" value={stock} onChange={setStock} />
    </Bench>
  );
};
