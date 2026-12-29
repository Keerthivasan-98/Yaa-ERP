// What AI Copilot says to the sample questions on the site. All figures are sample data and agree with the other pictures.
import type { Sum } from './proofs';

export type Answer = {
  say: string;
  rows?: Sum[];
  bars?: [name: string, value: number, text: string][];
  cols?: [name: string, value: number][];
  /** Offers to email these people, and shows the preview first. */
  email?: Sum[];
};

const LATE: Sum[] = [
  ['Customer A, 41 days late', '₹48,900'],
  ['Customer B, 33 days late', '₹23,500'],
];

export type Months = {
  names: [string, string];
  /** Each month in thousands of rupees. */ rows: [month: string, first: number, second: number][];
  /** The month before these, to compare the first one with. Without it, the last line gives the second figure as a share of the first. */ before?: [
    month: string,
    first: number,
  ];
};

/** The two charts that can be read month by month. */
export const SOLD: Months = {
  names: ['Sales', 'Purchases'],
  rows: [
    ['July', 210, 155],
    ['August', 240, 180],
    ['September', 230, 190],
    ['October', 290, 205],
    ['November', 310, 240],
    ['December', 380, 285],
  ],
  before: ['June', 195],
};

export const BILLED: Months = {
  names: ['Billed', 'Received'],
  rows: [
    ['July', 330, 290],
    ['August', 350, 310],
    ['September', 380, 335],
    ['October', 390, 345],
    ['November', 430, 360],
    ['December', 400, 320],
  ],
};

const MONTHS: Answer['cols'] = SOLD.rows.map(([month, sales]) => [month.slice(0, 3), sales]);

const BEST: Answer['bars'] = [
  ['Ceiling fan 1200 mm', 86, '86 pieces'],
  ['LED batten 20 W', 74, '74 pieces'],
  ['Switch board', 51, '51 pieces'],
];

const CLIENTS_LATE: Answer = {
  say: 'Three clients still owe ₹80,000.',
  rows: [
    ['Client A', '₹38,000'],
    ['Client F', '₹26,500'],
    ['Bakery website', '₹15,500'],
  ],
  email: [
    ['Client A', '₹38,000'],
    ['Client F', '₹26,500'],
    ['Bakery website', '₹15,500'],
  ],
};

export const ANSWERS: Record<string, Answer> = {
  'What did we sell today?': {
    say: 'You made 14 bills today, for ₹38,400 in all.',
    rows: [
      ['UPI', '₹21,700'],
      ['Cash', '₹9,200'],
      ['On credit', '₹7,500'],
    ],
  },
  'Which invoices are still unpaid?': {
    say: 'Five invoices are open, worth ₹99,350. Two of them are late.',
    rows: LATE,
    email: LATE,
  },
  'Show sales by month as a chart': {
    say: 'Here are your sales for six months, in thousands of rupees. December is the best so far.',
    cols: MONTHS,
  },
  'Show me this month’s sales': {
    say: 'December stands at ₹3,80,000. This is each week, in thousands of rupees.',
    cols: [
      ['Week 1', 95],
      ['Week 2', 104],
      ['Week 3', 98],
      ['Week 4', 83],
    ],
  },
  'Which customers bought the most this month?': {
    say: 'These three bought the most in December.',
    bars: [
      ['Customer A', 92000, '₹92,000'],
      ['Customer B', 74500, '₹74,500'],
      ['Customer C', 51000, '₹51,000'],
    ],
  },
  'How many invoices did we make this week?': {
    say: 'You made 31 invoices this week.',
    cols: [
      ['Mon', 7],
      ['Tue', 6],
      ['Wed', 5],
      ['Thu', 6],
      ['Fri', 7],
    ],
  },
  'Which customers owe us the most?': {
    say: 'Two customers are late, and they owe the most.',
    rows: LATE,
    email: LATE,
  },
  'Who hasn’t paid this month?': { say: 'Two customers owe ₹72,400 in total.', rows: LATE, email: LATE },
  'List invoices more than 30 days overdue': {
    say: 'There are two, worth ₹72,400.',
    rows: [
      ['INV-0021, 41 days', '₹48,900'],
      ['INV-0027, 33 days', '₹23,500'],
    ],
    email: LATE,
  },
  'Which items are low on stock?': {
    say: 'Two items are below their reorder level.',
    rows: [
      ['Hand sanitiser 200 ml', '12 left'],
      ['Cotton rolls', '4 left'],
    ],
  },
  'What sold the most this month?': { say: 'Ceiling fans, with 86 pieces.', bars: BEST },
  'How much stock do we have of ceiling fans?': {
    say: 'You have 64 pieces of Ceiling fan 1200 mm.',
    rows: [
      ['In stock', '64 pieces'],
      ['Reorder level', '25 pieces'],
    ],
  },
  'How much do we owe our suppliers?': {
    say: 'You owe ₹95,500 to three suppliers.',
    bars: [
      ['Supplier A', 55900, '₹55,900'],
      ['Supplier B', 31200, '₹31,200'],
      ['Supplier C', 8400, '₹8,400'],
    ],
  },
  'Which supplier did we buy from most?': {
    say: 'Supplier A, with ₹2,10,000 this year.',
    bars: [
      ['Supplier A', 210000, '₹2,10,000'],
      ['Supplier B', 134000, '₹1,34,000'],
      ['Supplier C', 48000, '₹48,000'],
    ],
  },
  'Show pending supplier payments': {
    say: 'Three purchase bills are open.',
    rows: [
      ['PB-0002, Supplier A', '₹55,900'],
      ['PB-0003, Supplier B', '₹31,200'],
      ['PB-0005, Supplier C', '₹8,400'],
    ],
  },
  'How does this month compare with last month?': {
    say: 'December is ₹70,000 ahead of November. That’s 22.6% more.',
    cols: [
      ['Nov', 310],
      ['Dec', 380],
    ],
  },
  'What were our best-selling items?': { say: 'These three sold the most in December.', bars: BEST },
  'Compare sales by branch': {
    say: 'Salem leads this month.',
    bars: [
      ['Salem', 172000, '₹1,72,000'],
      ['Erode', 121000, '₹1,21,000'],
      ['Namakkal', 87000, '₹87,000'],
    ],
  },
  'Which branch sold the most this month?': {
    say: 'Salem, with ₹1,72,000. That’s 45% of the total.',
    rows: [
      ['Salem', '45%'],
      ['Erode', '32%'],
      ['Namakkal', '23%'],
    ],
  },
  'What is outstanding in each branch?': {
    say: '₹99,350 is unpaid across three branches.',
    bars: [
      ['Salem', 48350, '₹48,350'],
      ['Erode', 31000, '₹31,000'],
      ['Namakkal', 20000, '₹20,000'],
    ],
  },
  'Which leads need a follow-up today?': {
    say: 'Two leads are waiting for a call.',
    rows: [
      ['Bakery website, 4 pm', 'Priya'],
      ['Clinic social media', 'Arun'],
    ],
  },
  'How many leads became clients this month?': {
    say: 'Eight of 40. That’s 20%.',
    bars: [
      ['New leads', 40, '40'],
      ['Contacted', 22, '22'],
      ['Qualified', 12, '12'],
      ['Became clients', 8, '8'],
    ],
  },
  'Show my open leads': {
    say: 'You have six open leads. These are the newest.',
    rows: [
      ['Clinic social media', '₹18,000'],
      ['Salon booking page', '₹22,000'],
      ['Textile store app', '₹1,20,000'],
    ],
  },
  'What is our revenue this month?': {
    say: 'You billed ₹4,00,000 to 16 clients.',
    rows: [
      ['Received', '₹3,20,000'],
      ['Still to come', '₹80,000'],
    ],
  },
  'Which clients have pending payments?': CLIENTS_LATE,
  'Who are our top clients?': {
    say: 'These three brought in the most this month.',
    bars: [
      ['Client A', 85000, '₹85,000'],
      ['Client B', 62000, '₹62,000'],
      ['Client C', 48000, '₹48,000'],
    ],
  },
  'Which subscriptions end this month?': {
    say: 'One plan ends on 31 December. Two more end in January.',
    rows: [
      ['Client A, 31 Dec', '₹24,000'],
      ['Client G, 12 Jan', '₹7,200'],
      ['Client H, 20 Jan', '₹24,000'],
    ],
  },
  'Show revenue by product': {
    say: 'Website care brings in the most.',
    bars: [
      ['Website care', 160000, '₹1,60,000'],
      ['Social media', 140000, '₹1,40,000'],
      ['Design work', 100000, '₹1,00,000'],
    ],
  },
  'Who are our top five clients?': {
    say: 'These five are 65% of this month’s revenue.',
    bars: [
      ['Client A', 85000, '₹85,000'],
      ['Client B', 62000, '₹62,000'],
      ['Client C', 48000, '₹48,000'],
      ['Client D', 36000, '₹36,000'],
      ['Client E', 29000, '₹29,000'],
    ],
  },
  'How is revenue this month against last month?': {
    say: 'December is ₹30,000 behind November. That’s 7% less.',
    cols: [
      ['Nov', 430],
      ['Dec', 400],
    ],
  },
  'What is our lead conversion rate?': {
    say: '20%. Eight of 40 leads became clients. Most dropped out before the first call.',
    bars: [
      ['New leads', 40, '40'],
      ['Contacted', 22, '22'],
      ['Qualified', 12, '12'],
      ['Became clients', 8, '8'],
    ],
  },
  'What needs my attention today?': {
    say: 'Three things, starting with the money.',
    rows: [
      ['Two bills are over 30 days late', '₹72,400'],
      ['Items below reorder level', '2'],
      ['Plans ending on 31 December', '1'],
    ],
    email: LATE,
  },
  'How were sales last month?': {
    say: 'November closed at ₹3,10,000, a little better than October.',
    cols: [
      ['Sep', 230],
      ['Oct', 290],
      ['Nov', 310],
    ],
  },
};
