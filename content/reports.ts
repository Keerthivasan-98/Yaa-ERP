// The reports in the app, group by group. The number on the site is counted from here.
export interface ReportGroup {
  name: string;
  ask: string;
  /** Every report in the group. */
  items: string[];
  /** Replaces “All of them are here”. */
  lead?: string;
}

export const REPORT_GROUPS: ReportGroup[] = [
  {
    name: 'Sales',
    ask: 'Who buys the most, and what do they buy?',
    items: [
      'Sales',
      'Sales returns',
      'Estimates, orders and challans',
      'Item-wise discount',
      'Items by customer',
      'Order items',
      'Sales representatives',
      'Quotations that became sales',
    ],
  },
  {
    name: 'Purchases',
    ask: 'Where is the buying money going?',
    items: ['Purchases', 'Purchase returns', 'Purchase requests'],
  },
  {
    name: 'Stock',
    ask: 'What’s sitting on the shelf, and what is it worth?',
    items: [
      'Stock value',
      'Stock movement',
      'Low stock',
      'Batch and expiry',
      'Item register',
      'Fast and slow movers',
      'Dead stock',
    ],
  },
  {
    name: 'Dues',
    ask: 'Who still owes us, and for how long?',
    items: ['Party statement', 'Outstanding balance', 'Ageing'],
  },
  {
    name: 'Finance',
    ask: 'Did we make money this month?',
    items: [
      'Profit by bill, item or customer',
      'Profit and loss',
      'Day book',
      'Cash flow',
      'Branch performance',
      'Firm performance',
      'Business position',
    ],
  },
  {
    name: 'Cash and bank',
    ask: 'Where did the money go?',
    items: ['Cash book', 'Bank statement', 'Payments in and out', 'Collections'],
  },
  {
    name: 'Expenses',
    ask: 'Which small costs are adding up?',
    items: ['By category', 'By date', 'By payment mode', 'Every expense'],
    lead: 'One report, read four ways:',
  },
  {
    name: 'GST and tax',
    ask: 'What does the accountant need?',
    items: [
      'GST by rate',
      'GSTR-1 summary',
      'GSTR-3B summary',
      'GSTR-9 summary',
      'Input tax credit',
      'HSN and SAC summary',
      'GST transactions',
    ],
  },
];

/** A group with a `lead` is one report with several views. */
export const countOf = (g: ReportGroup) => (g.lead ? 1 : g.items.length);

export const REPORT_COUNT = REPORT_GROUPS.reduce((sum, g) => sum + countOf(g), 0);
