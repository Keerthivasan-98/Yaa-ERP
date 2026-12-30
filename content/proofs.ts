// A small picture for every point on the module and industry pages, so nobody has to take our word for it.
// All names and figures are sample data. Show only what the app does today.
export type Tone = 'good' | 'wait' | 'bad' | 'info';

export type Sum = [name: string, value: string];

/** Name, the line under it, the value, a mark written as “tone:text”, and `true` for the line the picture is about. */
export type Line = [name: string, sub: string, value?: string, chip?: `${Tone}:${string}` | '', hot?: boolean];

export type Say =
  { me: string; rows?: Sum[] } | { they: string; rows?: Sum[] } | { card: string; text: string; done: string };

export type Shot =
  | { screen: string; lines: Line[]; total?: Sum }
  | { paper: string; no: string; rows: Sum[]; total?: Sum }
  /** Bars of one measure, longest first or in the order of the job. */
  | { bars: string; of: [name: string, value: number, text: string, hot?: boolean][]; total?: Sum }
  | { cols: string; of: [name: string, value: number][]; total: Sum }
  /** One amount, paid in parts. */
  | { split: string; parts: [name: 'Cash' | 'UPI' | 'Bank transfer' | 'Credit', amount: number][]; total: Sum }
  | { road: string; stops: Sum[] }
  | { letter: string; place: string; gstin: string; no: string }
  | { photo: string }
  /** The first `typed` fields are typed in. The rest fill themselves. */
  | { form: string; fields: Sum[]; typed: number; filled?: string }
  /** Boxes the visitor can really tick. */
  | { ticks: string; items: [name: string, on: boolean][]; yes: string; no: string }
  | { chat: string; says: Say[] }
  | { sheet: string; cells: string[][] };

/** One picture, or a question with a picture for each answer. */
export type Proof = Shot | { ask: string; of: Record<string, Shot> };

const TRADERS: Shot = {
  letter: 'Sample Traders',
  place: 'Salem, Tamil Nadu 636001',
  gstin: '33AAAFS0000S1ZG',
  no: 'ST-0042',
};

const AGENCIES: Shot = {
  letter: 'Sample Agencies',
  place: 'Bengaluru, Karnataka 560001',
  gstin: '29AAACB0000B1ZR',
  no: 'SA-0007',
};

export const DELIVERIES: Proof = {
  ask: 'What day is it?',
  of: {
    Monday: {
      paper: 'Challans to bill',
      no: 'Customer A',
      rows: [['DC-0014, Monday', '4 fans']],
      total: ['Waiting for a bill', '4 fans'],
    },
    Wednesday: {
      paper: 'Challans to bill',
      no: 'Customer A',
      rows: [
        ['DC-0014, Monday', '4 fans'],
        ['DC-0015, Tuesday', '2 fans'],
        ['DC-0016, Wednesday', '6 fans'],
      ],
      total: ['Waiting for a bill', '12 fans'],
    },
    Friday: {
      paper: 'Tax invoice',
      no: 'INV-0042',
      rows: [
        ['DC-0014, Monday', '4 fans'],
        ['DC-0015, Tuesday', '2 fans'],
        ['DC-0016, Wednesday', '6 fans'],
        ['DC-0017, Thursday', '3 fans'],
        ['DC-0018, Friday', '5 fans'],
      ],
      total: ['One bill for all five', '20 fans'],
    },
  },
};

const RENEWALS: Shot = {
  screen: 'Subscriptions',
  lines: [
    ['Client A', 'Yearly plan, ends 31 Dec', '₹24,000', 'wait:Expiring soon', true],
    ['Client B', 'Monthly plan', '₹2,500', 'good:Active'],
    ['Client C', 'Yearly plan', '₹24,000', 'good:Active'],
  ],
  total: ['Call this week', '1 client'],
};

const NEW_QUOTE: Proof = {
  ask: 'Open a quotation',
  of: {
    'Last month’s': {
      paper: 'Quotation',
      no: 'Clinic website',
      rows: [
        ['Design and build', '₹38,000'],
        ['GST 18%', '₹6,840'],
      ],
      total: ['Total', '₹44,840'],
    },
    'Its duplicate': {
      paper: 'Quotation',
      no: 'Bakery website',
      rows: [
        ['Design and build', '₹45,000'],
        ['GST 18%', '₹8,100'],
      ],
      total: ['Total', '₹53,100'],
    },
  },
};

const FOLLOW_UPS: Proof = {
  ask: 'Whose dashboard?',
  of: {
    Priya: {
      screen: 'Follow-ups today',
      lines: [
        ['Bakery website', 'Call back at 4 pm', '₹45,000', 'wait:Contacted'],
        ['Textile store app', 'Send the quotation', '₹1,20,000', 'info:Qualified'],
      ],
    },
    Arun: {
      screen: 'Follow-ups today',
      lines: [
        ['Clinic social media', 'First call', '₹18,000', 'info:Open'],
        ['Salon booking page', 'Ask about the logo', '₹22,000', 'wait:Contacted'],
      ],
    },
  },
};

const REPS: Proof = {
  ask: 'Show me what is',
  of: {
    Collected: {
      bars: 'Collected this month',
      of: [
        ['Priya', 62000, '₹62,000'],
        ['Arun', 41500, '₹41,500'],
      ],
      total: ['Both reps', '₹1,03,500'],
    },
    'Still open': {
      bars: 'Still to collect',
      of: [
        ['Priya', 60900, '₹60,900'],
        ['Arun', 38450, '₹38,450'],
      ],
      total: ['Both reps', '₹99,350'],
    },
  },
};

const AGEING: Shot = {
  bars: 'Unpaid bills by age',
  of: [
    ['Not due yet', 40000, '₹40,000'],
    ['1 to 30 days late', 32000, '₹32,000'],
    ['31 to 60 days late', 15500, '₹15,500'],
    ['More than 60 days late', 7500, '₹7,500', true],
  ],
  total: ['Overdue', '₹55,000'],
};

export const BATCHES: Shot = {
  screen: 'Paracetamol 500 mg',
  lines: [
    ['Batch P121', 'Made Mar 2025, expires Feb 2027', '60 strips', 'wait:Sell first', true],
    ['Batch P118', 'Made Sep 2025, expires Aug 2027', '240 strips', 'good:In stock'],
  ],
  total: ['On the shelf', '300 strips'],
};

/** By the slug of a module, in the order of its points. */
export const MODULE_PROOFS: Record<string, [Proof, Proof, Proof, Proof]> = {
  'billing-and-invoicing': [
    {
      ask: 'Try a sale',
      of: {
        'Same state': {
          paper: 'Tax invoice',
          no: 'INV-0042',
          rows: [
            ['Taxable value', '₹11,000'],
            ['CGST 9%', '₹990'],
            ['SGST 9%', '₹990'],
          ],
          total: ['Total', '₹12,980'],
        },
        'Another state': {
          paper: 'Tax invoice',
          no: 'INV-0042',
          rows: [
            ['Taxable value', '₹11,000'],
            ['IGST 18%', '₹1,980'],
          ],
          total: ['Total', '₹12,980'],
        },
        'Two GST rates': {
          paper: 'Tax invoice',
          no: 'INV-0043',
          rows: [
            ['Item A', '₹8,600'],
            ['GST on it, 18%', '₹1,548'],
            ['Item B', '₹2,400'],
            ['GST on it, 5%', '₹120'],
          ],
          total: ['Total', '₹12,668'],
        },
      },
    },
    {
      ask: 'How did they pay?',
      of: {
        'UPI only': { split: 'Bill of ₹12,980', parts: [['UPI', 12980]], total: ['Goes to their balance', '₹0'] },
        'UPI and credit': {
          split: 'Bill of ₹12,980',
          parts: [
            ['UPI', 8000],
            ['Credit', 4980],
          ],
          total: ['Goes to their balance', '₹4,980'],
        },
        'A bit of each': {
          split: 'Bill of ₹12,980',
          parts: [
            ['Cash', 3000],
            ['UPI', 5000],
            ['Credit', 4980],
          ],
          total: ['Goes to their balance', '₹4,980'],
        },
      },
    },
    { ask: 'Whose bill is it?', of: { 'Sample Traders': TRADERS, 'Sample Agencies': AGENCIES } },
    {
      ask: 'Which firm?',
      of: {
        'Sample Traders': {
          screen: 'Next numbers',
          lines: [
            ['Tax invoice', 'Prefix ST-', 'ST-0043'],
            ['Estimate', 'Prefix ST-EST-', 'ST-EST-0019'],
            ['Receipt', 'Prefix ST-R-', 'ST-R-0032'],
          ],
        },
        'Sample Agencies': {
          screen: 'Next numbers',
          lines: [
            ['Tax invoice', 'Prefix SA-', 'SA-0008'],
            ['Estimate', 'Prefix SA-EST-', 'SA-EST-0004'],
            ['Receipt', 'Prefix SA-R-', 'SA-R-0006'],
          ],
        },
      },
    },
  ],
  'sales-workflow': [
    {
      ask: 'How do you sell?',
      of: {
        'Straight to the bill': {
          road: 'Two steps',
          stops: [
            ['Estimate', 'EST-0018'],
            ['Tax invoice', 'INV-0042'],
          ],
        },
        'With an order': {
          road: 'Three steps',
          stops: [
            ['Estimate', 'EST-0018'],
            ['Sales order', 'SO-0009'],
            ['Tax invoice', 'INV-0042'],
          ],
        },
        'Every step': {
          road: 'Five steps',
          stops: [
            ['Estimate', 'EST-0018'],
            ['Proforma invoice', 'PI-0011'],
            ['Sales order', 'SO-0009'],
            ['Delivery challan', 'DC-0014'],
            ['Tax invoice', 'INV-0042'],
          ],
        },
      },
    },
    {
      paper: 'Tax invoice',
      no: 'INV-0042',
      rows: [
        ['Made from', 'EST-0018'],
        ['Fan, price you quoted', '₹2,150'],
        ['Fan, price you billed', '₹2,150'],
      ],
      total: ['Difference', '₹0'],
    },
    DELIVERIES,
    {
      ticks: 'Documents you use',
      items: [
        ['Estimate', true],
        ['Proforma invoice', false],
        ['Sales order', true],
        ['Delivery challan', true],
      ],
      yes: 'In the menu',
      no: 'Hidden',
    },
  ],
  'customers-and-collections': [
    {
      ask: 'Show me bills that are',
      of: {
        Overdue: {
          screen: 'Collections',
          lines: [
            ['Customer A', 'INV-0021, rep: Priya', '₹48,900', 'bad:41 days late'],
            ['Customer B', 'INV-0027, rep: Arun', '₹23,500', 'bad:33 days late'],
          ],
          total: ['Call these two first', '₹72,400'],
        },
        'Due today': {
          screen: 'Collections',
          lines: [['Customer E', 'INV-0035, rep: Arun', '₹8,200', 'wait:Due today']],
          total: ['One friendly call', '₹8,200'],
        },
        Upcoming: {
          screen: 'Collections',
          lines: [
            ['Customer C', 'INV-0038, rep: Priya', '₹12,000', 'info:In 5 days'],
            ['Customer F', 'INV-0041, rep: Arun', '₹6,750', 'info:In 9 days'],
          ],
          total: ['Nothing to do yet', '₹18,750'],
        },
      },
    },
    {
      paper: 'Statement',
      no: 'Customer A',
      rows: [
        ['Bill INV-0009', '+ ₹32,000'],
        ['Paid by UPI', '− ₹32,000'],
        ['Bill INV-0021', '+ ₹50,900'],
        ['Goods returned', '− ₹2,000'],
      ],
      total: ['They owe you', '₹48,900'],
    },
    REPS,
    {
      paper: 'Receipt',
      no: 'REC-0031',
      rows: [
        ['Bill INV-0021', '₹48,900'],
        ['Received by cheque', '− ₹20,000'],
      ],
      total: ['Still to come', '₹28,900'],
    },
  ],
  inventory: [
    BATCHES,
    {
      ask: 'What time is it?',
      of: {
        'Opening time': {
          screen: 'Stock',
          lines: [
            ['Hand sanitiser 200 ml', 'Reorder level 20', '26 bottles', 'good:In stock'],
            ['Paracetamol 500 mg', 'Reorder level 100', '240 strips', 'good:In stock'],
            ['Surgical gloves M', 'Reorder level 10', '35 boxes', 'good:In stock'],
          ],
        },
        'Closing time': {
          screen: 'Stock',
          lines: [
            ['Hand sanitiser 200 ml', 'Reorder level 20', '12 bottles', 'wait:Low stock', true],
            ['Paracetamol 500 mg', 'Reorder level 100', '212 strips', 'good:In stock'],
            ['Surgical gloves M', 'Reorder level 10', '31 boxes', 'good:In stock'],
          ],
        },
      },
    },
    {
      ask: 'Who is buying?',
      of: {
        'A walk-in': {
          paper: 'Ceiling fan 1200 mm',
          no: '1 piece',
          rows: [
            ['MRP', '₹2,600'],
            ['Your price', '₹2,150'],
          ],
          total: ['They pay', '₹2,150'],
        },
        'A shop': {
          paper: 'Ceiling fan 1200 mm',
          no: '10 pieces',
          rows: [
            ['Wholesale, from 10 pieces', '₹1,950'],
            ['Quantity', '10'],
          ],
          total: ['They pay', '₹19,500'],
        },
        'Your regular': {
          paper: 'Ceiling fan 1200 mm',
          no: '1 piece',
          rows: [
            ['Your price', '₹2,150'],
            ['The rate you gave them', '₹2,050'],
          ],
          total: ['They pay', '₹2,050'],
        },
      },
    },
    {
      ticks: 'Suggested from the photo',
      items: [
        ['Hand sanitiser 200 ml', true],
        ['Category: Personal care', true],
        ['Unit: Bottle', true],
        ['Description: gel, pump top', false],
      ],
      yes: 'Keep',
      no: 'Leave out',
    },
  ],
  purchases: [
    {
      ask: 'You decide',
      of: {
        Approve: {
          screen: 'Request PR-0007',
          lines: [['Copper wire 2.5 mm', '20 rolls, needed by 5 Jan', '₹36,000', 'good:Approved', true]],
          total: ['Next', 'Make it a purchase'],
        },
        Reject: {
          screen: 'Request PR-0007',
          lines: [['Copper wire 2.5 mm', 'Reason: we have enough till March', '₹36,000', 'bad:Rejected', true]],
          total: ['Money spent', '₹0'],
        },
      },
    },
    {
      bars: 'What you owe',
      of: [
        ['Supplier A', 55900, '₹55,900'],
        ['Supplier B', 31200, '₹31,200'],
        ['Supplier C', 8400, '₹8,400'],
      ],
      total: ['In all', '₹95,500'],
    },
    {
      split: 'Paid to Supplier A',
      parts: [
        ['Bank transfer', 70000],
        ['UPI', 20000],
        ['Cash', 10000],
      ],
      total: ['One payment', '₹1,00,000'],
    },
    {
      bars: 'Expenses in December',
      of: [
        ['Rent', 18000, '₹18,000'],
        ['Transport', 6400, '₹6,400'],
        ['Electricity', 4150, '₹4,150'],
        ['Tea and snacks', 1950, '₹1,950', true],
      ],
      total: ['In all', '₹30,500'],
    },
  ],
  'cash-and-bank': [
    {
      screen: 'Cash and bank',
      lines: [
        ['Current account', 'Bank transfer and cheque', '₹4,82,300'],
        ['Savings account', 'Bank transfer', '₹1,20,000'],
        ['UPI account', 'Counter payments', '₹61,750'],
        ['Cash in hand', 'Shop drawer', '₹18,400'],
      ],
      total: ['In all', '₹6,82,450'],
    },
    {
      ask: 'Count the drawer',
      of: {
        'It matches': {
          screen: 'Cash in hand',
          lines: [
            ['On screen', 'After every sale and expense', '₹7,400'],
            ['In the drawer', 'Notes and coins, counted', '₹7,400'],
          ],
          total: ['Difference', '₹0'],
        },
        'It’s short': {
          screen: 'Cash in hand',
          lines: [
            ['On screen', 'After every sale and expense', '₹7,400'],
            ['In the drawer', 'Notes and coins, counted', '₹7,100', 'bad:Check today', true],
          ],
          total: ['Look for', '₹300'],
        },
      },
    },
    {
      ask: 'Open an entry',
      of: {
        'UPI ₹4,500': {
          paper: 'Money in',
          no: '18 Dec',
          rows: [
            ['From', 'Customer D'],
            ['For', 'Bill INV-0036'],
          ],
          total: ['Received by UPI', '₹4,500'],
        },
        'Bank ₹36,000': {
          paper: 'Money out',
          no: '18 Dec',
          rows: [
            ['To', 'Supplier B'],
            ['For', 'Purchase PB-0003'],
          ],
          total: ['Paid by bank', '₹36,000'],
        },
        'Cash ₹650': {
          paper: 'Money out',
          no: '18 Dec',
          rows: [
            ['For', 'Transport'],
            ['Receipt', 'Photo attached'],
          ],
          total: ['Paid in cash', '₹650'],
        },
      },
    },
    {
      ask: 'What did you do with ₹15,000?',
      of: {
        'Sold goods': {
          paper: 'Cash sale',
          no: '18 Dec',
          rows: [['Cash in hand', '+ ₹15,000']],
          total: ['Your sales go up by', '₹15,000'],
        },
        'Banked it': {
          paper: 'Deposit',
          no: '18 Dec',
          rows: [
            ['Cash in hand', '− ₹15,000'],
            ['Current account', '+ ₹15,000'],
          ],
          total: ['Your sales go up by', '₹0'],
        },
      },
    },
  ],
  reports: [
    {
      ask: 'Which bill was better?',
      of: {
        'By sales': {
          bars: 'Sales by bill',
          of: [
            ['Bill A', 50000, '₹50,000', true],
            ['Bill B', 18000, '₹18,000'],
          ],
          total: ['Looks better', 'Bill A'],
        },
        'By profit': {
          bars: 'Profit by bill',
          of: [
            ['Bill A', 4000, '₹4,000'],
            ['Bill B', 5400, '₹5,400', true],
          ],
          total: ['Is better', 'Bill B'],
        },
      },
    },
    {
      ask: 'Open a summary',
      of: {
        'GSTR-1': {
          paper: 'GSTR-1 summary',
          no: 'Dec 2026',
          rows: [
            ['Sales to businesses', '₹2,60,000'],
            ['Sales to consumers', '₹1,20,000'],
          ],
          total: ['Taxable sales', '₹3,80,000'],
        },
        'GSTR-3B': {
          paper: 'GSTR-3B summary',
          no: 'Dec 2026',
          rows: [
            ['GST on sales', '₹68,400'],
            ['Input tax credit', '− ₹51,900'],
          ],
          total: ['To pay', '₹16,500'],
        },
        'By HSN': {
          paper: 'HSN summary',
          no: 'Dec 2026',
          rows: [
            ['8414, fans', '₹2,45,000'],
            ['9405, lights', '₹1,35,000'],
          ],
          total: ['Taxable sales', '₹3,80,000'],
        },
      },
    },
    {
      screen: 'Day book, 18 December',
      lines: [
        ['Sales', '14 bills', '₹38,400'],
        ['Purchases', '1 bill', '₹36,000'],
        ['Money received', '9 receipts', '₹29,700'],
        ['Expenses', 'Transport and tea', '₹1,800'],
      ],
    },
    {
      sheet: 'sales-december.xlsx',
      cells: [
        ['Date', 'Bill', 'Taxable', 'GST'],
        ['17 Dec', 'INV-0041', '5,720', '1,030'],
        ['18 Dec', 'INV-0042', '11,000', '1,980'],
        ['18 Dec', 'INV-0043', '11,000', '1,668'],
        ['19 Dec', 'INV-0044', '2,400', '432'],
      ],
    },
  ],
  'multi-firm-and-branches': [
    {
      form: 'New firm',
      fields: [
        ['GSTIN', '33AAAFS0000S1ZG'],
        ['Business name', 'Sample Traders'],
        ['Address', '12 Main Road, Salem'],
        ['State', 'Tamil Nadu'],
        ['PIN code', '636001'],
      ],
      typed: 1,
    },
    { ask: 'Pick the firm on the bill', of: { 'Sample Traders': TRADERS, 'Sample Agencies': AGENCIES } },
    {
      ask: 'Who is looking?',
      of: {
        You: {
          bars: 'Sales today',
          of: [
            ['Salem', 38400, '₹38,400'],
            ['Erode', 27100, '₹27,100'],
            ['Namakkal', 19800, '₹19,800'],
          ],
          total: ['All branches', '₹85,300'],
        },
        'Salem’s admin': {
          bars: 'Sales today',
          of: [['Salem', 38400, '₹38,400']],
          total: ['Other branches', 'Not shown'],
        },
      },
    },
    {
      screen: 'New invoice',
      lines: [
        ['Sample Traders', 'Your default firm', '', 'good:Selected', true],
        ['Sample Agencies', 'One tap away', ''],
      ],
      total: ['Next number', 'ST-0043'],
    },
  ],
  'leads-and-clients': [
    FOLLOW_UPS,
    {
      ask: 'What do they say?',
      of: {
        '“Let me think”': {
          screen: 'Lead',
          lines: [['Bakery website', 'Name, phone, source, interest', '₹45,000', 'wait:Contacted']],
          total: ['Next follow-up', 'Monday, 4 pm'],
        },
        '“Yes”': {
          screen: 'Client',
          lines: [['Bakery website', 'Name, phone, source, interest', '₹45,000', 'good:Converted', true]],
          total: ['Typed again', 'Nothing'],
        },
      },
    },
    {
      screen: 'Bakery website',
      lines: [
        ['GSTIN', '33AAAPA0000A1ZE', ''],
        ['Documents', 'Agreement and logo', '2 files'],
        ['Subscription', 'Yearly plan', '₹24,000', 'good:Active'],
        ['Billing', '2 invoices, 1 unpaid', '₹33,100', 'wait:Due'],
      ],
    },
    {
      bars: 'Where 40 enquiries came from',
      of: [
        ['Referral', 14, '14'],
        ['Website form', 11, '11'],
        ['WhatsApp', 9, '9'],
        ['Walk-in', 6, '6'],
      ],
      total: ['Best source', 'Referral'],
    },
  ],
  'quotes-and-invoices': [
    NEW_QUOTE,
    {
      screen: 'Quotations',
      lines: [
        ['Bakery website', 'Sent 2 days ago', '₹53,100', 'info:Sent', true],
        ['Clinic social media', 'Replied today', '₹21,240', 'good:Accepted'],
        ['Textile store app', 'Not sent yet', '₹1,41,600', 'wait:Draft'],
        ['Salon booking page', 'Valid till 30 Nov', '₹25,960', 'bad:Expired'],
      ],
      total: ['Chase this one', '₹53,100'],
    },
    {
      road: 'From yes to tax invoice',
      stops: [
        ['Quotation accepted', '₹53,100'],
        ['Proforma sent', '₹53,100'],
        ['Advance received', '₹20,000'],
        ['Tax invoice', '₹53,100'],
      ],
    },
    {
      ask: 'Send it by',
      of: {
        WhatsApp: {
          chat: 'WhatsApp, bakery',
          says: [
            {
              me: 'Your quotation for the bakery website.',
              rows: [
                ['Total', '₹53,100'],
                ['Valid till', '15 Jan'],
              ],
            },
            { they: 'Looks good. Please go ahead.' },
          ],
        },
        Gmail: {
          form: 'New message',
          fields: [
            ['To', 'The client’s email'],
            ['Subject', 'Quotation for your bakery website'],
            ['Message', 'Total ₹53,100, valid till 15 January'],
          ],
          typed: 0,
        },
      },
    },
  ],
  'subscriptions-and-payments': [
    RENEWALS,
    {
      ask: 'Bill them every',
      of: {
        Month: {
          paper: 'Website care',
          no: 'One client',
          rows: [
            ['Starts', '1 Jan 2027'],
            ['Renews', '1 Feb 2027'],
          ],
          total: ['Each time', '₹2,500'],
        },
        Quarter: {
          paper: 'Website care',
          no: 'One client',
          rows: [
            ['Starts', '1 Jan 2027'],
            ['Renews', '1 Apr 2027'],
          ],
          total: ['Each time', '₹7,200'],
        },
        'Half year': {
          paper: 'Website care',
          no: 'One client',
          rows: [
            ['Starts', '1 Jan 2027'],
            ['Renews', '1 Jul 2027'],
          ],
          total: ['Each time', '₹13,800'],
        },
        Year: {
          paper: 'Website care',
          no: 'One client',
          rows: [
            ['Starts', '1 Jan 2027'],
            ['Renews', '1 Jan 2028'],
          ],
          total: ['Each time', '₹24,000'],
        },
      },
    },
    {
      ask: 'Whose plan?',
      of: {
        'Everyone’s': {
          paper: 'Yearly plan',
          no: 'From 1 Jan 2027',
          rows: [
            ['Price', '₹24,000'],
            ['Agreed fee', 'The same'],
            ['Renews', '1 Jan 2028'],
          ],
          total: ['They pay', '₹24,000'],
        },
        'Client C’s': {
          paper: 'Yearly plan',
          no: 'From 1 Jan 2027',
          rows: [
            ['Price', '₹24,000'],
            ['Agreed fee', '₹22,000'],
            ['Renews', '1 Jan 2028'],
          ],
          total: ['They pay', '₹22,000'],
        },
      },
    },
    {
      screen: 'Payments',
      lines: [
        ['Client B', '18 Dec, by UPI', '₹2,950', 'good:Receipt ready'],
        ['Client D', '17 Dec, by bank transfer', '₹8,496', 'good:Receipt ready'],
        ['Client E', '15 Dec, in cash', '₹2,950', 'good:Receipt ready'],
      ],
    },
  ],
  'reports-and-dashboards': [
    {
      ask: 'Who is logging in?',
      of: {
        'The owner': {
          screen: 'Overview',
          lines: [
            ['Billed this month', '16 clients', '₹4,00,000'],
            ['Received', '80% of what was billed', '₹3,20,000'],
            ['Top client', 'Client A', '₹85,000'],
          ],
        },
        'A staff member': {
          screen: 'My day',
          lines: [
            ['Call the bakery', 'Follow-up at 4 pm', '', 'wait:Today'],
            ['Send the clinic’s quotation', 'Follow-up at 5 pm', '', 'wait:Today'],
            ['My open leads', 'Two are new', '6 leads'],
          ],
        },
      },
    },
    {
      bars: 'Conversion funnel',
      of: [
        ['New leads', 40, '40'],
        ['Contacted', 22, '22', true],
        ['Qualified', 12, '12'],
        ['Became clients', 8, '8'],
      ],
      total: ['Never contacted', '18 people'],
    },
    {
      ask: 'Rank it by',
      of: {
        Client: {
          bars: 'Revenue by client',
          of: [
            ['Client A', 85000, '₹85,000'],
            ['Client B', 62000, '₹62,000'],
            ['Client C', 48000, '₹48,000'],
          ],
          total: ['Top three', '₹1,95,000'],
        },
        Product: {
          bars: 'Revenue by product',
          of: [
            ['Website care', 160000, '₹1,60,000'],
            ['Social media', 140000, '₹1,40,000'],
            ['Design work', 100000, '₹1,00,000'],
          ],
          total: ['In all', '₹4,00,000'],
        },
      },
    },
    {
      ask: 'Look at the last',
      of: {
        '30 days': {
          cols: 'Billed each week, in thousands',
          of: [
            ['Week 1', 120],
            ['Week 2', 104],
            ['Week 3', 92],
            ['Week 4', 84],
          ],
          total: ['It looks like', 'Trouble'],
        },
        '90 days': {
          cols: 'Billed each month, in thousands',
          of: [
            ['Oct', 390],
            ['Nov', 430],
            ['Dec', 400],
          ],
          total: ['It looks like', 'A slower month'],
        },
        'One year': {
          cols: 'Billed each quarter, in thousands',
          of: [
            ['Jan to Mar', 810],
            ['Apr to Jun', 920],
            ['Jul to Sep', 1060],
            ['Oct to Dec', 1220],
          ],
          total: ['It is', 'A good year'],
        },
      },
    },
  ],
  'ai-copilot': [
    {
      ask: 'Answer me with',
      of: {
        'A sentence': {
          chat: 'AI Copilot',
          says: [{ me: 'Who hasn’t paid this month?' }, { they: 'Two customers owe ₹72,400 in total.' }],
        },
        'A table': {
          chat: 'AI Copilot',
          says: [
            { me: 'Show me the list' },
            {
              they: 'Here are the two that are late.',
              rows: [
                ['Customer A, 41 days', '₹48,900'],
                ['Customer B, 33 days', '₹23,500'],
              ],
            },
          ],
        },
        'A chart': {
          cols: 'Sales by month, in thousands',
          of: [
            ['Jul', 210],
            ['Aug', 240],
            ['Sep', 230],
            ['Oct', 290],
            ['Nov', 310],
            ['Dec', 380],
          ],
          total: ['Best month', 'December'],
        },
      },
    },
    {
      ask: 'What do you say?',
      of: {
        Confirm: {
          chat: 'AI Copilot',
          says: [
            { me: 'Email them a reminder' },
            { card: 'Send 2 emails?', text: 'Read the preview first.', done: 'Confirmed. 2 emails sent.' },
          ],
        },
        Cancel: {
          chat: 'AI Copilot',
          says: [
            { me: 'Email them a reminder' },
            { card: 'Send 2 emails?', text: 'Read the preview first.', done: 'Cancelled. Nothing was changed.' },
          ],
        },
      },
    },
    {
      ask: 'Who is asking?',
      of: {
        'The owner': {
          chat: 'AI Copilot',
          says: [{ me: 'What was our profit last month?' }, { they: 'Net profit was ₹64,200.' }],
        },
        'Billing staff': {
          chat: 'AI Copilot',
          says: [
            { me: 'What was our profit last month?' },
            { they: 'Your role doesn’t include reports, so I can’t show that.' },
          ],
        },
      },
    },
    {
      screen: 'Your chats',
      lines: [
        ['Reminder emails', 'Started 2 minutes ago', '3 of 8', 'info:Running', true],
        ['Overdue customers', 'Yesterday', ''],
        ['Sales by month', 'Monday', ''],
      ],
    },
  ],
  'whatsapp-integration': [
    {
      chat: 'WhatsApp, Customer A',
      says: [
        {
          me: 'Your bill INV-0042, 18 December.',
          rows: [
            ['Total', '₹12,980'],
            ['Paid', '₹8,000'],
            ['Balance', '₹4,980'],
          ],
        },
        { they: 'Got it before I reached the car!' },
      ],
    },
    { ask: 'What do you attach?', of: { 'A photo': { photo: 'IMG_2041.jpg' }, 'A PDF': TRADERS } },
    {
      ask: 'Send the details of a',
      of: {
        Quotation: {
          chat: 'WhatsApp, Customer A',
          says: [{ me: 'Your estimate EST-0018.', rows: [['Total', '₹12,980']] }, { they: 'OK, please send them.' }],
        },
        Receipt: {
          chat: 'WhatsApp, Customer A',
          says: [
            {
              me: 'Payment received, REC-0031.',
              rows: [
                ['Received', '₹12,980'],
                ['Balance', '₹0'],
              ],
            },
            { they: 'See you next month.' },
          ],
        },
        Return: {
          chat: 'WhatsApp, Customer A',
          says: [
            { me: 'Your return is recorded.', rows: [['Value', '₹2,000']] },
            { they: 'Thanks for sorting it out.' },
          ],
        },
      },
    },
    {
      chat: 'WhatsApp, Supplier A',
      says: [
        {
          me: 'Payment for bill PB-0002.',
          rows: [
            ['Paid', '₹1,00,000'],
            ['Balance', '₹55,900'],
          ],
        },
        { they: 'Received, thank you.' },
      ],
    },
  ],
  'security-and-roles': [
    {
      ticks: 'Role: Billing',
      items: [
        ['Sales invoices', true],
        ['Customers', true],
        ['Stock', true],
        ['Purchases', false],
        ['Reports', false],
        ['Settings', false],
      ],
      yes: 'Allowed',
      no: 'Not allowed',
    },
    {
      ask: 'Who is looking?',
      of: {
        Owner: {
          screen: 'What they see',
          lines: [
            ['Salem branch', 'Tamil Nadu', '', 'good:Yes'],
            ['Erode branch', 'Tamil Nadu', '', 'good:Yes'],
            ['Bengaluru branch', 'Karnataka', '', 'good:Yes'],
          ],
          total: ['Works in', 'Every firm'],
        },
        'Area admin': {
          screen: 'What they see',
          lines: [
            ['Salem branch', 'Tamil Nadu', '', 'good:Yes'],
            ['Erode branch', 'Tamil Nadu', '', 'good:Yes'],
            ['Bengaluru branch', 'Karnataka', '', 'bad:No'],
          ],
          total: ['Works in', 'Tamil Nadu'],
        },
        'Branch admin': {
          screen: 'What they see',
          lines: [
            ['Salem branch', 'Tamil Nadu', '', 'good:Yes'],
            ['Erode branch', 'Tamil Nadu', '', 'bad:No'],
            ['Bengaluru branch', 'Karnataka', '', 'bad:No'],
          ],
          total: ['Works in', 'Salem'],
        },
        Staff: {
          screen: 'What they see',
          lines: [
            ['Salem branch', 'Only the billing modules', '', 'wait:Partly'],
            ['Erode branch', 'Tamil Nadu', '', 'bad:No'],
            ['Bengaluru branch', 'Karnataka', '', 'bad:No'],
          ],
          total: ['Works in', 'Billing, Salem'],
        },
      },
    },
    {
      screen: 'Activity log, 18 December',
      lines: [
        ['Product price changed', 'Arun, Inventory, 3:12 pm', '', 'good:Success', true],
        ['Invoice INV-0042 created', 'Priya, Sales, 11:42 am', '', 'good:Success'],
        ['Signed in', 'Arun, 9:02 am', '', 'good:Success'],
      ],
    },
    {
      ask: 'Sign in with',
      of: {
        'A password': {
          form: 'Sign in',
          fields: [
            ['Email or phone', 'priya@example.com'],
            ['Password', '••••••••'],
          ],
          typed: 2,
        },
        'A code': {
          form: 'Sign in',
          fields: [
            ['Mobile number', '•••••• 0042'],
            ['6-digit code', '4 8 2 0 1 5'],
          ],
          typed: 2,
        },
      },
    },
  ],
};

/** By the slug of an industry, in the order of its needs. */
export const INDUSTRY_PROOFS: Record<string, [Proof, Proof, Proof, Proof]> = {
  retail: [
    {
      ask: 'They pay ₹1,840 with',
      of: {
        'Cash and UPI': {
          split: 'Bill of ₹1,840',
          parts: [
            ['Cash', 500],
            ['UPI', 1340],
          ],
          total: ['Into the drawer', '₹500'],
        },
        'UPI only': { split: 'Bill of ₹1,840', parts: [['UPI', 1840]], total: ['Into the drawer', '₹0'] },
        'Cash only': { split: 'Bill of ₹1,840', parts: [['Cash', 1840]], total: ['Into the drawer', '₹1,840'] },
      },
    },
    {
      paper: 'Bill',
      no: 'INV-0042',
      rows: [
        ['Mixer grinder, MRP', '₹3,400'],
        ['Your discount', '− ₹450'],
        ['Customer pays', '₹2,950'],
      ],
      total: ['They saved', '₹450'],
    },
    {
      ask: 'What time is it?',
      of: {
        'Opening time': {
          screen: 'Stock',
          lines: [
            ['Bath soap 100 g', 'Reorder level 30', '44 pieces', 'good:In stock'],
            ['Cooking oil 1 L', 'Reorder level 12', '20 packs', 'good:In stock'],
            ['Notebook, 200 pages', 'Reorder level 15', '60 pieces', 'good:In stock'],
          ],
        },
        'Closing time': {
          screen: 'Stock',
          lines: [
            ['Bath soap 100 g', 'Reorder level 30', '21 pieces', 'wait:Low stock', true],
            ['Cooking oil 1 L', 'Reorder level 12', '14 packs', 'good:In stock'],
            ['Notebook, 200 pages', 'Reorder level 15', '52 pieces', 'good:In stock'],
          ],
        },
      },
    },
    {
      ask: 'Before you lock up, open',
      of: {
        'Day book': {
          screen: 'Day book, 18 December',
          lines: [
            ['Sold', '46 bills', '₹38,400'],
            ['Bought', '1 bill', '₹12,000'],
            ['Spent', 'Transport and tea', '₹1,800'],
          ],
        },
        'Cash in hand': {
          screen: 'Cash in hand',
          lines: [
            ['On screen', 'After every sale and expense', '₹7,400'],
            ['In the drawer', 'Notes and coins, counted', '₹7,400'],
          ],
          total: ['Difference', '₹0'],
        },
      },
    },
  ],
  'wholesale-distribution': [
    {
      ask: 'Who are you billing?',
      of: {
        'Customer A': {
          paper: 'LED batten 20 W',
          no: '50 pieces',
          rows: [
            ['List price', '₹240'],
            ['The rate you gave them', '₹225'],
          ],
          total: ['They pay', '₹11,250'],
        },
        'Customer B': {
          paper: 'LED batten 20 W',
          no: '50 pieces',
          rows: [
            ['List price', '₹240'],
            ['The rate you gave them', '₹218'],
          ],
          total: ['They pay', '₹10,900'],
        },
        'Someone new': {
          paper: 'LED batten 20 W',
          no: '50 pieces',
          rows: [
            ['List price', '₹240'],
            ['Special rate', 'None yet'],
          ],
          total: ['They pay', '₹12,000'],
        },
      },
    },
    DELIVERIES,
    REPS,
    AGEING,
  ],
  pharmacy: [
    {
      ask: 'Which medicine?',
      of: {
        Paracetamol: BATCHES,
        'Cough syrup': {
          screen: 'Cough syrup 100 ml',
          lines: [
            ['Batch C044', 'Made Jan 2026, expires Dec 2027', '36 bottles', 'good:In stock'],
            ['Batch C051', 'Made Jun 2026, expires May 2028', '48 bottles', 'good:In stock'],
          ],
          total: ['On the shelf', '84 bottles'],
        },
      },
    },
    {
      ask: 'How does the pack print it?',
      of: {
        'Month and year': {
          form: 'Goods received',
          fields: [
            ['Item', 'Paracetamol 500 mg'],
            ['Batch number', 'P121'],
            ['Made', '03/2025'],
            ['Expires', '02/2027'],
          ],
          typed: 4,
        },
        'Full date': {
          form: 'Goods received',
          fields: [
            ['Item', 'Rapid test kit'],
            ['Batch number', 'K207'],
            ['Made', '14 Aug 2026'],
            ['Expires', '13 Aug 2028'],
          ],
          typed: 4,
        },
      },
    },
    {
      paper: 'Cough syrup 100 ml',
      no: '1 bottle',
      rows: [
        ['MRP on the pack', '₹110.00'],
        ['Discount, 10%', '− ₹11.00'],
      ],
      total: ['Your price', '₹99.00'],
    },
    {
      paper: 'Purchase return',
      no: 'RT-0001',
      rows: [
        ['You owed Supplier A', '₹42,000'],
        ['60 strips sent back', '− ₹900'],
      ],
      total: ['You owe now', '₹41,100'],
    },
  ],
  'agencies-services': [
    FOLLOW_UPS,
    NEW_QUOTE,
    RENEWALS,
    {
      ask: 'Who is logging in?',
      of: {
        You: {
          screen: 'Overview',
          lines: [
            ['Billed this month', '16 clients', '₹4,00,000'],
            ['Received', '80% of what was billed', '₹3,20,000'],
            ['Leads', '12 are qualified', '40 leads'],
          ],
        },
        'Your designer': {
          screen: 'My day',
          lines: [
            ['Bakery website', 'Ask about the home page', '', 'wait:Today'],
            ['Salon booking page', 'Ask for the logo', '', 'wait:Today'],
            ['My open leads', 'Two are new', '6 leads'],
          ],
        },
      },
    },
  ],
};

/** A sample page from each group of reports, by the name of the group. */
export const REPORT_SHOTS: Record<string, Shot> = {
  Finance: {
    paper: 'Profit and loss',
    no: 'Dec 2026',
    rows: [
      ['Sales', '₹3,80,000'],
      ['Returns', '− ₹13,300'],
      ['Cost of goods', '− ₹2,72,000'],
      ['Expenses', '− ₹30,500'],
    ],
    total: ['Net profit', '₹64,200'],
  },
  Stock: {
    bars: 'Stock value by item',
    of: [
      ['Ceiling fans', 128000, '₹1,28,000'],
      ['LED battens', 46000, '₹46,000'],
      ['Switch boards', 31500, '₹31,500'],
      ['Copper wire', 27000, '₹27,000'],
    ],
    total: ['On the shelf', '₹2,32,500'],
  },
  Purchases: {
    bars: 'Bought in December',
    of: [
      ['Supplier A', 142000, '₹1,42,000'],
      ['Supplier B', 88000, '₹88,000'],
      ['Supplier C', 58000, '₹58,000'],
    ],
    total: ['In all', '₹2,88,000'],
  },
  Sales: {
    bars: 'Sales by customer, December',
    of: [
      ['Customer A', 92000, '₹92,000', true],
      ['Customer B', 74500, '₹74,500'],
      ['Customer C', 51000, '₹51,000'],
    ],
    total: ['These three', '₹2,17,500'],
  },
  Dues: AGEING,
  'Cash and bank': {
    paper: 'Cash book',
    no: '18 Dec 2026',
    rows: [
      ['Opening cash', '₹10,000'],
      ['Cash sales', '+ ₹14,200'],
      ['Transport and tea', '− ₹1,800'],
      ['Deposited in the bank', '− ₹15,000'],
    ],
    total: ['Closing cash', '₹7,400'],
  },
  Expenses: {
    bars: 'Expenses in December',
    of: [
      ['Rent', 18000, '₹18,000'],
      ['Transport', 6400, '₹6,400'],
      ['Electricity', 4150, '₹4,150'],
      ['Tea and snacks', 1950, '₹1,950', true],
    ],
    total: ['In all', '₹30,500'],
  },
  'GST and tax': {
    paper: 'GSTR-3B summary',
    no: 'Dec 2026',
    rows: [
      ['GST on sales', '₹68,400'],
      ['Input tax credit', '− ₹51,900'],
    ],
    total: ['To pay', '₹16,500'],
  },
};

/** The picture a module is known by: the first one on its page. */
export const firstShot = (proof: Proof): Shot => ('ask' in proof ? Object.values(proof.of)[0] : proof);
