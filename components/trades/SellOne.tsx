'use client';
import Button from '@mui/material/Button';
import clsx from 'clsx';
import { type ReactNode, useState } from 'react';
import { usePlay } from '@/hooks/usePlay';
import { rupees } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import frame from './frame.module.css';
import s from './SellOne.module.css';

/** Sample goods. `low` is the reorder level. Each pack is drawn 40 wide and stands on y = 60. */
const GOODS: { name: string; price: number; stock: number; low: number; pack: ReactNode }[] = [
  {
    name: 'Bath soap',
    price: 45,
    stock: 6,
    low: 3,
    pack: (
      <>
        <path d="M3 34h34v26H3z" fill={COLOR.sky} />
        <path d="M3 42h34v10H3z" fill="#fff" />
        <path d="M12 46h16v2.5H12z" fill={COLOR.ink} />
      </>
    ),
  },
  {
    name: 'Biscuits',
    price: 30,
    stock: 6,
    low: 2,
    pack: (
      <>
        <path d="M8 14l3-5 3 5 3-5 3 5 3-5 3 5 3-5 3 5z" fill={COLOR.goldDark} />
        <path d="M8 14h24v46H8z" fill={COLOR.gold} />
        <path d="M8 26h24v20H8z" fill="#fff" />
        <circle cx="20" cy="36" r="6.5" fill="#c98a1a" />
      </>
    ),
  },
  {
    name: 'Hair oil',
    price: 180,
    stock: 5,
    low: 2,
    pack: (
      <>
        <path d="M14 4h12v8H14z" fill={COLOR.gold} />
        <path d="M13 12h14l5 12v36H8V24z" fill={COLOR.steel} />
        <path d="M8 32h24v17H8z" fill="#fff" />
        <path d="M13 39h14v3H13z" fill={COLOR.ink} />
      </>
    ),
  },
  {
    name: 'Tea, 250 g',
    price: 140,
    stock: 5,
    low: 2,
    pack: (
      <>
        <path d="M5 18l4-7h22l4 7z" fill="#1f6b40" />
        <path d="M5 18h30v42H5z" fill="#2f8a55" />
        <path d="M11 27h18v20H11z" fill="#fff" />
        <path d="M20 30c6 4 6 10 0 14-6-4-6-10 0-14z" fill="#2f8a55" />
      </>
    ),
  },
];

const NONE = GOODS.map(() => 0);

const PEOPLE = [COLOR.gold, '#fff', COLOR.sky];

/** A shelf that empties as you bill. Tap goods to sell them, and call the next customer. */
export const SellOne = () => {
  const [bill, setBill] = useState([0, 1, 0, 1]);
  const [before, setBefore] = useState([2, 2, 1, 1]);
  const [customer, setCustomer] = useState(4);
  const left = GOODS.map((g, i) => g.stock - before[i] - bill[i]);
  const sell = (i: number) => setBill(bill.map((n, k) => (k === i ? n + 1 : n)));
  const [ref, touched] = usePlay('shop-shelf', () => sell(0), 1, 1600);
  const low = GOODS.filter((g, i) => left[i] <= g.low).map((g) => g.name);
  const next = () => {
    touched();
    setBefore(before.map((n, i) => n + bill[i]));
    setBill(NONE);
    setCustomer(customer + 1);
  };
  const refill = () => {
    touched();
    setBefore(bill.map((n) => -n));
  };
  return (
    <div ref={ref} className={frame.box}>
      <div className={clsx(frame.panel, s.shop)}>
        <div>
          <p className={s.ask}>Tap something to sell it</p>
          <ul className={s.shelf}>
            {GOODS.map((g, i) => (
              <li key={g.name}>
                <button
                  type="button"
                  aria-label={`Sell one ${g.name} for ${rupees(g.price)}. ${left[i]} left.`}
                  disabled={!left[i]}
                  className={clsx(left[i] <= g.low && s.low)}
                  onClick={() => {
                    touched();
                    sell(i);
                  }}
                >
                  <span className={s.packs}>
                    {Array.from({ length: g.stock }, (_, n) => (
                      <span key={n}>
                        <svg aria-hidden viewBox="0 0 40 60" className={clsx(n >= left[i] && s.gone)}>
                          {g.pack}
                        </svg>
                      </span>
                    ))}
                  </span>
                  <b>{g.name}</b>
                  <span className={s.tag}>
                    {rupees(g.price)}
                    <span className={s.left}>
                      {!left[i] ? 'Sold out' : left[i] <= g.low ? `Only ${left[i]}` : `${left[i]} left`}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.till}>
          <div className={s.slip}>
            <div className="torn">
              <p>Bill for customer {customer}</p>
              <ul>
                {GOODS.map((g, i) =>
                  bill[i] ? (
                    <li key={g.name}>
                      <span>
                        {bill[i]} × {g.name}
                      </span>
                      <b>{rupees(bill[i] * g.price)}</b>
                    </li>
                  ) : null,
                )}
                {bill.some(Boolean) ? null : <li className={s.hint}>Nothing yet</li>}
              </ul>
              <div className={s.total}>
                <span>Total</span>
                <b>{rupees(GOODS.reduce((sum, g, i) => sum + bill[i] * g.price, 0))}</b>
              </div>
            </div>
          </div>
          <p className={s.list}>
            <b>Low-stock list:</b> {low.length ? low.join(', ') : 'empty'}
          </p>
        </div>
        <div className={s.floor}>
          <svg key={customer} aria-hidden viewBox="0 0 210 50" className={s.queue}>
            {[0, 1, 2, 3, 4].map((n) => (
              <g key={n} transform={`translate(${20 + n * 40} 48)`} fill={PEOPLE[(customer + n) % 3]}>
                <path d="M-10 0v-18a10 10 0 0 1 20 0v18z" />
                <circle cy="-36" r="8.5" />
              </g>
            ))}
          </svg>
          <div>
            <Button color="inherit" onClick={refill} sx={{ visibility: low.length ? 'visible' : 'hidden' }}>
              Refill the shelf
            </Button>
            <Button variant="contained" color="secondary" onClick={next}>
              Next customer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
