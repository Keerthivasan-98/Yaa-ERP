// The sample screens beside the page headings, and the small pictures that go with a moment of the day.
// All names and figures are made up. They belong to the same business as the ones in proofs.ts.
import type { Visual } from './modules';
import type { Picture } from './pages';
import type { Line, Say, Shot } from './proofs';

/** The message that the app types for a bill. The same bill is drawn in components/illustrations/Bill.tsx. */
export const BILL_MESSAGE: Say[] = [
  {
    me: 'Your bill INV-0042, 18 December.',
    rows: [
      ['Total', '₹12,980'],
      ['Paid', '₹8,000'],
      ['Balance', '₹4,980'],
    ],
  },
  { they: 'Thanks. Paying the balance tomorrow.' },
];

/** Pictures at the top of the module pages that are a plain list. The others are drawn by their own component. */
export const HEADING_SCREENS: Record<
  Extract<Visual, 'dues' | 'stock' | 'purchase' | 'cash' | 'leads' | 'renewals'>,
  { title: string; lines: Line[] }
> = {
  dues: {
    title: 'Collections',
    lines: [
      ['Customer A', 'INV-0021, rep: Priya', '₹48,900', 'bad:41 days late'],
      ['Customer B', 'INV-0027, rep: Arun', '₹23,500', 'bad:33 days late'],
      ['Customer C', 'INV-0038, rep: Priya', '₹12,000', 'wait:Due in 5 days'],
      ['Customer D', 'INV-0040, rep: Arun', '₹9,350', 'good:Paid'],
    ],
  },
  stock: {
    title: 'Stock',
    lines: [
      ['Paracetamol 500 mg', 'Batch P118, expires Aug 2027', '240 strips', 'good:In stock'],
      ['Hand sanitiser 200 ml', 'Batch H042, expires Mar 2027', '12 bottles', 'wait:Low stock'],
      ['Surgical gloves M', 'Batch G009, expires Jan 2028', '0 boxes', 'bad:Out of stock'],
    ],
  },
  purchase: {
    title: 'Purchases',
    lines: [
      ['Request PR-0007', 'Copper wire 2.5 mm, 20 rolls', '₹36,000', 'info:Approved'],
      ['Bill PB-0002', 'Supplier A, with ₹5,000 shipping', '₹1,59,500', 'wait:Part paid'],
      ['Return RT-0001', '2 rolls, damaged', '₹3,600', 'good:Adjusted'],
    ],
  },
  cash: {
    title: 'Cash and bank',
    lines: [
      ['Current account', 'Bank transfer and cheque', '₹4,82,300'],
      ['UPI account', 'Counter payments', '₹61,750'],
      ['Cash in hand', 'Shop drawer', '₹18,400'],
    ],
  },
  leads: {
    title: 'Leads',
    lines: [
      ['Bakery website', 'Follow up today, 4 pm', '₹45,000', 'wait:Quotation sent'],
      ['Clinic social media', 'Follow up tomorrow', '₹18,000 a month', 'info:New'],
      ['Textile store app', 'Now a client', '₹1,20,000', 'good:Converted'],
    ],
  },
  renewals: {
    title: 'Subscriptions',
    lines: [
      ['Client A', 'Yearly plan, ends 31 Dec', '₹24,000', 'wait:Ends in 9 days'],
      ['Client B', 'Monthly plan', '₹2,500', 'good:Active'],
      ['Client C', 'Yearly plan', '₹24,000', 'good:Active'],
    ],
  },
};

/** One fact each, so the days told in moments can be read in passing. `convert` and `ask` are drawn by MomentPicture. */
export const MOMENT_SHOTS: Record<Exclude<Picture, 'convert' | 'ask'>, Shot> = {
  dues: {
    screen: 'Overdue',
    lines: [
      ['Customer A', 'INV-0021, rep: Priya', '₹48,900', 'bad:41 days late'],
      ['Customer B', 'INV-0027, rep: Arun', '₹23,500', 'bad:33 days late'],
    ],
    total: ['Call these two first', '₹72,400'],
  },
  shelf: {
    screen: 'Stock',
    lines: [
      ['Paracetamol 500 mg', 'Batch P118', '240 strips', 'good:In stock'],
      ['Hand sanitiser 200 ml', 'Batch H042', '12 bottles', 'wait:Low stock', true],
      ['Surgical gloves M', 'Batch G009', '35 boxes', 'good:In stock'],
    ],
  },
  ending: {
    screen: 'Subscriptions',
    lines: [
      ['Client A', 'Yearly plan', '₹24,000', 'wait:Ends in 9 days', true],
      ['Client B', 'Monthly plan', '₹2,500', 'good:Active'],
      ['Client C', 'Yearly plan', '₹24,000', 'good:Active'],
    ],
  },
  drawer: {
    screen: 'Cash in hand',
    lines: [
      ['On screen', 'After every sale and expense', '₹7,400'],
      ['In the drawer', 'Notes and coins, counted', '₹7,400'],
    ],
    total: ['Difference', '₹0'],
  },
  batch: {
    screen: 'Goods received',
    lines: [
      ['Paracetamol 500 mg', 'Batch P118, expires Aug 2027', '+240 strips', '', true],
      ['Surgical gloves M', 'Batch G009, expires Jan 2028', '+35 boxes'],
    ],
  },
  challan: {
    paper: 'Delivery challan',
    no: 'DC-0014',
    rows: [
      ['Ceiling fan 1200 mm', '4 pieces'],
      ['LED batten 20 W', '10 pieces'],
    ],
    total: ['Bill it later', '14 pieces'],
  },
  share: { chat: 'WhatsApp, Customer A', says: BILL_MESSAGE },
  reps: {
    screen: 'Collected today',
    lines: [
      ['Priya', '2 receipts', '₹48,900', '', true],
      ['Arun', '1 receipt', '₹12,000'],
    ],
    total: ['Both reps', '₹60,900'],
  },
  gst: {
    paper: 'GSTR-3B summary',
    no: 'Dec 2026',
    rows: [
      ['GST on sales', '₹68,400'],
      ['Input tax credit', '− ₹51,900'],
    ],
    total: ['To pay', '₹16,500'],
  },
  lead: {
    screen: 'New lead',
    lines: [
      ['Bakery website', 'Source: a referral', 'Priya', 'info:Open', true],
      ['Clinic social media', 'Source: website form', 'Arun', 'info:Open'],
    ],
  },
  quote: {
    paper: 'Quotation',
    no: 'Bakery website',
    rows: [
      ['Design and build', '₹45,000'],
      ['GST 18%', '₹8,100'],
    ],
    total: ['Total', '₹53,100'],
  },
  won: {
    screen: 'Bakery website',
    lines: [
      ['Enquiry', 'Day 1', '', 'info:Open'],
      ['Quotation', 'Day 2', '', 'wait:Sent'],
      ['Client', 'Day 6', '', 'good:Converted', true],
    ],
  },
  receipt: {
    paper: 'Receipt',
    no: 'Bakery website',
    rows: [
      ['Project total', '₹53,100'],
      ['Still to come', '₹33,100'],
    ],
    total: ['Received by UPI', '₹20,000'],
  },
  month: {
    screen: 'Last 30 days',
    lines: [
      ['Revenue billed', '16 clients', '₹4,00,000'],
      ['Received so far', 'All accounts', '₹3,20,000'],
    ],
    total: ['Collection rate', '80%'],
  },
  renewal: {
    screen: 'Subscriptions',
    lines: [
      ['Bakery website', 'Yearly plan', '₹24,000', 'wait:Expiring soon', true],
      ['Clinic social media', 'Monthly plan', '₹18,000', 'good:Active'],
    ],
  },
};
