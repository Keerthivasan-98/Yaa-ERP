// The sums behind the free tools. Plain functions with no page code, so they can be checked on their own.

/** Reads what a person types: “1,25,000”, “₹80” or “12.5”. Anything else counts as 0. */
export const num = (text: string) => {
  const n = Number(text.replace(/[₹,%\s]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const paise = (n: number) => Math.round(n * 100);

export const inr = (n: number, places = 2) =>
  `${n < 0 ? '−' : ''}₹${Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: places, maximumFractionDigits: places })}`;

/** Whole rupees when there are no paise, otherwise two decimals. */
export const rupees = (n: number) => inr(n, paise(n) % 100 ? 2 : 0);

/** A count or a rate without needless zeros: 9, 2.5, 11.1. */
export const plain = (n: number, places = 2) =>
  n.toLocaleString('en-IN', { maximumFractionDigits: places }).replace('-', '−');

/** Works in paise, so CGST and SGST are always equal and the lines always add up to the total. */
export const gst = ({
  amount,
  rate,
  inclusive,
  interState,
}: {
  amount: number;
  rate: number;
  inclusive: boolean;
  interState: boolean;
}) => {
  const entered = paise(amount);
  const raw = (entered * rate) / (inclusive ? 100 + rate : 100);
  const half = Math.round(raw / 2);
  const tax = interState ? Math.round(raw) : half * 2;
  const taxable = inclusive ? entered - tax : entered;
  return { taxable: taxable / 100, tax: tax / 100, half: half / 100, total: (taxable + tax) / 100 };
};

const ONES = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

const words = (n: number): string => {
  for (const [size, name] of [
    [1e7, 'crore'],
    [1e5, 'lakh'],
    [1e3, 'thousand'],
    [100, 'hundred'],
  ] as const) {
    if (n >= size) return `${words(Math.floor(n / size))} ${name} ${words(n % size)}`.trim();
  }
  return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
};

/** The line under a bill: “Rupees twelve thousand nine hundred eighty only”. */
export const inWords = (amount: number) => {
  const total = paise(amount);
  return `Rupees ${words(Math.floor(total / 100)) || 'zero'}${total % 100 ? ` and ${words(total % 100)} paise` : ''} only`;
};

// ---------- GSTIN ----------
/** Codes at the start of a GSTIN. */
export const STATES: Record<string, string> = {
  '01': 'Jammu and Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '26': 'Dadra and Nagar Haveli and Daman and Diu',
  '27': 'Maharashtra',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman and Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh',
  '97': 'Other Territory',
};

/** Seen only on old registrations. */
const OLD_STATES: Record<string, string> = { '25': 'Daman and Diu (old code)', '28': 'Andhra Pradesh (old code)' };

/** The fourth letter of a PAN says what kind of holder it belongs to. */
const HOLDERS: Record<string, string> = {
  P: 'an individual',
  C: 'a company',
  H: 'a Hindu undivided family',
  F: 'a firm or LLP',
  A: 'an association of persons',
  T: 'a trust',
  B: 'a body of individuals',
  L: 'a local authority',
  J: 'an artificial juridical person',
  G: 'a government body',
};

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** The 15th character, worked out from the first 14. */
export const checkCharacter = (first14: string) => {
  const sum = [...first14].reduce((total, c, i) => {
    const product = CHARS.indexOf(c) * (i % 2 ? 2 : 1);
    return total + Math.floor(product / 36) + (product % 36);
  }, 0);
  return CHARS[(36 - (sum % 36)) % 36];
};

/** What may stand in each of the 15 places: 9 is a digit, A is a letter, * is either. */
const SHAPE = '99AAAAA9999A***';

const misfit = (c: string, i: number) => (SHAPE[i] === '9' && !/\d/.test(c)) || (SHAPE[i] === 'A' && !/[A-Z]/.test(c));

/** Characters people mix up, both ways round. */
const MIXED_UP: Record<string, string> = {
  O: '0',
  Q: '0',
  I: '1',
  L: '1',
  S: '5',
  B: '8',
  Z: '2',
  G: '6',
  0: 'O',
  1: 'I',
  5: 'S',
  8: 'B',
  2: 'Z',
  6: 'G',
};

const ordinal = (n: number) => `${n}${n > 10 && n < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;

export interface GstinPart {
  from: number;
  to: number;
  name: string;
  state: 'empty' | 'good' | 'bad';
  says: string;
}

/** Reads a GSTIN part by part. `wrong` is the place of the first character of the wrong kind, or -1. */
export const readGstin = (typed: string) => {
  const value = typed
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
    .slice(0, 15);
  const wrong = [...value].findIndex(misfit);
  const code = value.slice(0, 2);
  const state = STATES[code] ?? OLD_STATES[code];
  const holder = HOLDERS[value[5]];
  const panFits = ![...value.slice(2, 12)].some((c, i) => misfit(c, i + 2));
  const count = CHARS.indexOf(value[12] ?? '0');

  const part = (
    from: number,
    to: number,
    name: string,
    ok: boolean,
    says: { empty: string; good: string; bad: string },
  ): GstinPart => {
    const now = value.length < to ? 'empty' : ok ? 'good' : 'bad';
    return { from, to, name, state: now, says: says[now] };
  };
  const parts = [
    part(0, 2, 'State code', !!state, {
      empty: 'Two digits for the state',
      good: state ?? '',
      bad: `${code} isn’t a state code`,
    }),
    part(2, 12, 'PAN', panFits && !!holder, {
      empty: 'The PAN of the business, 10 characters',
      good: `PAN held by ${holder}`,
      bad: panFits
        ? `${value[5]} isn’t in use as the 4th letter of a PAN`
        : 'A PAN has 5 letters, 4 digits and 1 letter',
    }),
    part(12, 13, 'Registration', count > 0, {
      empty: 'Counts registrations in one state',
      good: `${ordinal(count)} registration on this PAN in the state`,
      bad: 'Counting starts at 1, not 0',
    }),
    part(13, 14, 'Default letter', value[13] === 'Z', {
      empty: 'Z on ordinary registrations',
      good: 'Z, as on ordinary registrations',
      bad: `Usually Z, not ${value[13]}`,
    }),
    part(14, 15, 'Check character', wrong < 0 && checkCharacter(value.slice(0, 14)) === value[14], {
      empty: 'Worked out from the other 14',
      good: 'Agrees with the other 14',
      bad: 'Doesn’t agree with the other 14',
    }),
  ];

  const bad = parts.find((p) => p.state === 'bad');
  const swap = MIXED_UP[value[wrong]];
  const [verdict, message]: ['empty' | 'typing' | 'good' | 'bad', string] = !value
    ? ['empty', 'Type or paste a GSTIN to check it.']
    : wrong >= 0
      ? [
          'bad',
          `The ${ordinal(wrong + 1)} character should be a ${SHAPE[wrong] === '9' ? 'number' : 'letter'}, and it’s ${value[wrong]}.${swap ? ` Did you mean ${swap}?` : ''}`,
        ]
      : bad && bad.to < 15
        ? ['bad', `${bad.says}. Check it against the registration certificate.`]
        : value.length < 15
          ? ['typing', `${value.length} of 15 characters. ${15 - value.length} to go.`]
          : bad
            ? [
                'bad',
                'The last character doesn’t agree with the other 14, so one of them is wrong. Look for O and 0, I and 1, S and 5, or B and 8.',
              ]
            : [
                'good',
                'The format is right. Now check on the GST portal that the number is active and the name matches.',
              ];
  return { value, wrong, parts, verdict, message };
};

// ---------- Cash ----------
export const NOTES = [500, 200, 100, 50, 20, 10, 5, 2, 1] as const;

export const cashTotal = (counts: Partial<Record<number, number>>) =>
  NOTES.reduce((total, n) => total + n * Math.floor(counts[n] ?? 0), 0);

/** Where to look for a gap between the drawer and the books. The size and direction of the gap point to the likely entry. */
export const cashClues = (counted: number, expected: number) => {
  const signed = paise(counted) - paise(expected);
  if (!signed) return [];
  const gap = Math.abs(signed) / 100;
  const short = signed < 0;
  const clues = short
    ? [
        `A sale of ${rupees(gap)} marked as cash that was paid by UPI or left on credit.`,
        `${rupees(gap)} taken from the drawer for an expense and not written down.`,
      ]
    : [
        `A sale or an old due of ${rupees(gap)} taken in cash and not entered.`,
        `An expense of ${rupees(gap)} entered twice, or paid by UPI and marked as cash.`,
      ];
  if (gap % 2 === 0)
    clues.push(
      short
        ? `An expense of ${rupees(gap / 2)} entered as money received.`
        : `A receipt of ${rupees(gap / 2)} entered as an expense.`,
    );
  if (gap % 9 === 0)
    clues.push('Two digits swapped in one entry, like 540 written as 450. A gap that divides by 9 is the sign.');
  return clues;
};

// ---------- Discount ----------
export const discount = ({ cost, price, off }: { cost: number; price: number; off: number }) => {
  const after = (price * (100 - Math.min(off, 100))) / 100;
  const profit = price - cost;
  const left = after - cost;
  return {
    after,
    profit,
    left,
    margin: price ? (profit / price) * 100 : 0,
    marginAfter: after ? (left / after) * 100 : 0,
    markup: cost ? (profit / cost) * 100 : 0,
    /** How many to sell for each one sold today, for the same profit. Null when no profit is left. */
    times: profit > 0 && paise(left) > 0 ? profit / left : null,
  };
};

// ---------- Reorder level ----------
export const reorder = ({
  perDay,
  lead,
  safety,
  stock,
}: {
  perDay: number;
  lead: number;
  safety: number;
  stock: number;
}) => {
  const level = Math.ceil(perDay * (lead + safety));
  return {
    level,
    /** Days until the shelf is empty. */
    lasts: perDay ? stock / perDay : 0,
    /** Days until stock falls to the reorder level. 0 means order today. */
    orderIn: perDay ? Math.max(0, Math.floor((stock - level) / perDay)) : 0,
  };
};

// ---------- Late payment ----------
export const lateCost = ({
  amount,
  days,
  rate,
  margin,
}: {
  amount: number;
  days: number;
  rate: number;
  margin: number;
}) => {
  const perDay = (amount * rate) / 100 / 365;
  return { perDay, cost: perDay * days, salesNeeded: margin ? (perDay * days * 100) / margin : 0 };
};
