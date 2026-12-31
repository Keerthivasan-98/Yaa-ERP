import type { Faq } from './modules';
import { REPORT_COUNT } from './reports';

/** The small pictures in components/illustrations/ that go with a moment. */
export type Picture =
  | 'dues'
  | 'convert'
  | 'shelf'
  | 'ending'
  | 'ask'
  | 'drawer'
  | 'batch'
  | 'challan'
  | 'share'
  | 'reps'
  | 'gst'
  | 'lead'
  | 'quote'
  | 'won'
  | 'receipt'
  | 'month'
  | 'renewal';

export interface Moment {
  time: string;
  picture: Picture;
  title: string;
  text: string;
  href: string;
  /** What the screen shows at that moment: [label, value]. Sample data. */ screen: [string, string];
}

/** "A working day" stories: each moment links to the module it describes. */
export const DAYS: Record<'home' | 'sale' | 'client', Moment[]> = {
  home: [
    {
      time: '9:15 am',
      picture: 'dues',
      title: 'The shop opens',
      text: 'Yesterday’s dues are sorted by age. You know who to call before the first customer walks in.',
      href: '/sale-management/customers-and-collections',
      screen: ['Overdue, 2 customers', '₹72,400'],
    },
    {
      time: '11:40 am',
      picture: 'convert',
      title: 'An old quote comes back',
      text: 'The customer says yes. The estimate becomes an invoice, with nothing typed again.',
      href: '/sale-management/sales-workflow',
      screen: ['EST-0018 is now', 'INV-0042'],
    },
    {
      time: '2:05 pm',
      picture: 'shelf',
      title: 'A shelf runs low',
      text: 'The low-stock list shows it before a customer does.',
      href: '/sale-management/inventory',
      screen: ['Hand sanitiser 200 ml', '12 left'],
    },
    {
      time: '4:30 pm',
      picture: 'ending',
      title: 'A client’s plan is ending',
      text: 'It’s marked as expiring soon, so you call while there’s still time.',
      href: '/client-management/subscriptions-and-payments',
      screen: ['Client A, yearly plan', 'Ends in 9 days'],
    },
    {
      time: '6:10 pm',
      picture: 'ask',
      title: 'One last question',
      text: '“Who hasn’t paid this month?” Copilot answers with a list.',
      href: '/ai-copilot',
      screen: ['Still to pay, 2 customers', '₹72,400'],
    },
    {
      time: '8:00 pm',
      picture: 'drawer',
      title: 'The drawer is counted',
      text: 'The cash in hand on screen matches the notes. You go home.',
      href: '/sale-management/cash-and-bank',
      screen: ['Cash in hand', '₹7,400'],
    },
  ],
  sale: [
    {
      time: 'Morning',
      picture: 'batch',
      title: 'Goods arrive',
      text: 'Record the supplier’s bill, and the stock goes up with its batch and expiry date.',
      href: '/sale-management/purchases',
      screen: ['Batch P118, Aug 2027', '+240 strips'],
    },
    {
      time: 'Midday',
      picture: 'challan',
      title: 'Orders go out',
      text: 'Make a challan now and attach it to the sale later.',
      href: '/sale-management/sales-workflow',
      screen: ['Challan DC-0014', '14 pieces'],
    },
    {
      time: 'Afternoon',
      picture: 'share',
      title: 'Bills reach phones',
      text: 'WhatsApp opens with the bill number, total and balance typed. You press send.',
      href: '/whatsapp-integration',
      screen: ['INV-0042', 'Message sent'],
    },
    {
      time: 'Evening',
      picture: 'reps',
      title: 'Reps report in',
      text: 'See what each representative collected, without calling them one by one.',
      href: '/sale-management/customers-and-collections',
      screen: ['Collected by Priya', '₹48,900'],
    },
    {
      time: 'Closing',
      picture: 'drawer',
      title: 'Cash is counted',
      text: 'Compare the drawer with the balance on screen.',
      href: '/sale-management/cash-and-bank',
      screen: ['Cash in hand', '₹7,400'],
    },
    {
      time: 'Month-end',
      picture: 'gst',
      title: 'GST is ready to check',
      text: 'Open the summary, export it and send it to your accountant.',
      href: '/sale-management/reports',
      screen: ['GSTR-3B summary', 'Ready to download'],
    },
  ],
  client: [
    {
      time: 'Day 1',
      picture: 'lead',
      title: 'An enquiry comes in',
      text: 'Add the lead with its source, and set the first follow-up.',
      href: '/client-management/leads-and-clients',
      screen: ['Bakery website', 'Open'],
    },
    {
      time: 'Day 2',
      picture: 'quote',
      title: 'The quote goes out',
      text: 'Duplicate a similar one, change the scope and message them on WhatsApp.',
      href: '/client-management/quotes-and-invoices',
      screen: ['Quotation', '₹53,100'],
    },
    {
      time: 'Day 6',
      picture: 'won',
      title: 'They say yes',
      text: 'The lead becomes a client, and the proforma follows.',
      href: '/client-management/leads-and-clients',
      screen: ['Lead status', 'Converted'],
    },
    {
      time: 'Day 10',
      picture: 'receipt',
      title: 'The advance arrives',
      text: 'Record it and send the receipt.',
      href: '/client-management/subscriptions-and-payments',
      screen: ['Receipt', '₹20,000'],
    },
    {
      time: 'Month 1',
      picture: 'month',
      title: 'You review the numbers',
      text: 'Revenue, collection rate and conversion on one page.',
      href: '/client-management/reports-and-dashboards',
      screen: ['Collection rate', '80%'],
    },
    {
      time: 'Month 11',
      picture: 'renewal',
      title: 'The renewal shows up',
      text: 'Call before the plan ends, not after.',
      href: '/client-management/subscriptions-and-payments',
      screen: ['Yearly plan', 'Expiring soon'],
    },
  ],
};

export const SUITE_FAQS: Record<'sale' | 'client', Faq[]> = {
  sale: [
    {
      q: 'What is Sale Management in YAA ERP?',
      a: `It is the suite for businesses that buy and sell goods. It covers GST invoices, estimates and challans, stock, purchases, expenses, customer dues, cash and bank, and ${REPORT_COUNT} reports.`,
    },
    {
      q: 'Who is Sale Management for?',
      a: 'Retail shops, wholesalers, distributors, medical suppliers and other traders in India, with one firm or several.',
    },
    {
      q: 'Can I start with billing and use the rest later?',
      a: 'Yes. Start with customers, products and invoices. You can switch document types such as proformas, orders and challans on when you need them.',
    },
  ],
  client: [
    {
      q: 'What is Client Management in YAA ERP?',
      a: 'It is the suite for agencies and service businesses. It covers leads, clients, quotations, proforma invoices, invoices, payments, subscriptions and dashboards.',
    },
    {
      q: 'Who is Client Management for?',
      a: 'Agencies, consultants, software and service firms, and anyone who bills clients for projects or on a subscription.',
    },
    {
      q: 'Can I use it with Sale Management?',
      a: 'Yes. If your account has both suites, you switch between them from the sidebar with the same login.',
    },
  ],
};

export const INDUSTRIES = [
  {
    slug: 'retail',
    name: 'Retail shops',
    heading: 'The queue moves.',
    marked: 'The stock keeps up.',
    metaTitle: 'GST Billing Software for Retail Shops',
    metaDescription:
      'Billing and stock software for Indian retail shops. Sell at MRP or a discount, take cash and UPI on one bill, and reorder before the shelf is empty.',
    answer:
      'For shops, YAA ERP combines GST billing with live stock. Sell at MRP or a discount, split a bill between cash and UPI, and see which items are running low before they run out.',
    needs: [
      [
        'Part cash, part UPI',
        'A customer pays ₹500 in cash and the rest by UPI. Record both on one bill, and each amount goes to the right balance.',
      ],
      [
        'MRP and the price you sell at',
        'Keep MRP on the item, take the discount off at billing, and let the customer see what they saved.',
      ],
      [
        'The shelf warns you',
        'Set a reorder level for your fast movers. When one drops below it, it joins the low-stock list.',
      ],
      [
        'Close the day in one look',
        'The day book shows what was sold, bought and spent. Cash in hand shows what the drawer should hold. Count it, compare, and lock up.',
      ],
    ],
    swaps: [
      ['Shout across the shop to ask if it’s in stock', 'See the quantity while you bill'],
      ['Count the drawer twice and still wonder', 'Compare it with the cash balance on screen'],
      ['Reorder when a customer asks for something you don’t have', 'Reorder from the low-stock list'],
    ],
    faqs: [
      {
        q: 'What billing software features does a retail shop need?',
        a: 'At least GST invoices, MRP and discounts, mixed payments, live stock with low-stock warnings, and a day-end cash check. YAA ERP covers all of these.',
      },
      {
        q: 'Can a retail shop take cash and UPI on the same bill?',
        a: 'Yes. In YAA ERP, one bill can be split across cash, cheque, online payment and any bank or UPI account you’ve added.',
      },
      { q: 'Does YAA ERP work without internet?', a: 'No. It runs in the browser and needs a connection.' },
    ],
    modules: ['billing-and-invoicing', 'inventory', 'cash-and-bank'],
  },
  {
    slug: 'wholesale-distribution',
    name: 'Wholesale and distribution',
    heading: 'Goods go out on credit.',
    marked: 'Track them back to cash.',
    metaTitle: 'Wholesale and Distribution Billing Software',
    metaDescription:
      'Software for Indian wholesalers and distributors: party-wise rates, sales orders, delivery challans, credit customers and collections by sales rep.',
    answer:
      'For wholesalers and distributors, YAA ERP handles customer-specific rates, sales orders, delivery challans and credit customers. Sales representatives get their own customers, and you see what each one has collected.',
    needs: [
      [
        'The price you promised them',
        'Every regular has a rate. Save it once, and it comes up when you bill them, whoever is at the desk.',
      ],
      [
        'Many deliveries, one bill',
        'Send goods on Monday, Wednesday and Friday. Attach all three challans to one sale at the end of the week.',
      ],
      [
        'Reps who own their routes',
        'Give each rep their own customers, then see what they’ve billed and what they’ve brought back.',
      ],
      [
        'Old dues first',
        'Credit is part of wholesale. Surprise isn’t. Ageing groups every unpaid bill by how late it is, so the oldest money gets the first call.',
      ],
    ],
    swaps: [
      ['Remember 60 customers’ special rates', 'Keep each party’s rate with the item'],
      ['Match challans to bills at month-end', 'Attach them to the sale as you go'],
      ['Learn on Friday what was collected on Monday', 'Open the sales representative report'],
    ],
    faqs: [
      {
        q: 'Can I set different prices for different customers?',
        a: 'Yes. YAA ERP supports party-wise rates, along with a wholesale price and minimum quantity for each item.',
      },
      {
        q: 'Can I bill several deliveries together?',
        a: 'Yes. Attach more than one delivery challan to the same sale.',
      },
      {
        q: 'Can I see collections by salesperson?',
        a: 'Yes. Assign customers or invoices to a sales representative and open the sales representative report.',
      },
    ],
    modules: ['sales-workflow', 'customers-and-collections', 'inventory'],
  },
  {
    slug: 'pharmacy',
    name: 'Pharmacy and medical supply',
    heading: 'Every strip has a date.',
    marked: 'Now you can see it.',
    metaTitle: 'Pharmacy Billing Software with Batch and Expiry',
    metaDescription:
      'Track medicine stock by batch, manufacturing date and expiry date, with MRP and GST billing and supplier returns. Built for medical shops and suppliers.',
    answer:
      'For medicine and medical-supply sellers, YAA ERP records batch number, manufacturing date and expiry date with stock, alongside MRP and GST billing, so you can see what you hold and when it expires.',
    needs: [
      [
        'Batch by batch',
        'Two deliveries of the same medicine can expire months apart. Each batch keeps its own quantity and dates, so you know which strip to sell first.',
      ],
      [
        'Expiry you can see',
        'Enter the date when stock arrives, in month and year or as a full date, the way the pack prints it.',
      ],
      ['MRP on every item', 'MRP sits beside your selling price, so a discount never becomes a guess.'],
      [
        'Send it back',
        'Near-expiry or damaged stock goes back to the supplier. Record the return, and what you owe them comes down by the same amount.',
      ],
    ],
    swaps: [
      ['Check strips one by one at the end of the month', 'Look at expiry dates by batch'],
      ['Sell the new batch while the old one waits', 'Choose the batch when you bill'],
      ['Return expired stock and forget to claim it', 'Record the return against the supplier'],
    ],
    faqs: [
      {
        q: 'Does YAA ERP track medicine batches and expiry dates?',
        a: 'Yes. Stock can carry a batch number, manufacturing date and expiry date.',
      },
      {
        q: 'Can I record returns to a supplier?',
        a: 'Yes. A purchase return reduces the stock and adjusts what you owe the supplier.',
      },
      {
        q: 'Does YAA ERP check prescriptions or drug licences?',
        a: 'No. It handles billing, stock and accounts. Prescription and licence records need to be kept separately.',
      },
    ],
    modules: ['inventory', 'purchases', 'billing-and-invoicing'],
  },
  {
    slug: 'agencies-services',
    name: 'Agencies and services',
    heading: 'Win the client.',
    marked: 'Keep the renewal.',
    metaTitle: 'ERP and Billing Software for Agencies',
    metaDescription:
      'Track leads, reuse quotations, raise GST invoices and see which client subscriptions end soon. ERP and billing in one login for Indian agencies.',
    answer:
      'For agencies and service firms, YAA ERP follows a client from first enquiry to renewal. Track leads, send quotations, raise invoices and see which subscriptions end soon.',
    needs: [
      [
        'Know who to call today',
        'Follow-ups appear on each person’s own dashboard in the morning, so the day starts with calls and not with a search through old chats.',
      ],
      [
        'Quote in the time it takes to talk',
        'Duplicate a similar quotation, change the scope and price, and message them on WhatsApp with the amount typed.',
      ],
      [
        'Renewals with a warning',
        'Plans, agreed fees and renewal dates in one list, with the ones ending soon marked.',
      ],
      [
        'Work without the noise',
        'Your designer doesn’t need the revenue chart. Staff open to their own leads and follow-ups, and you see the whole agency.',
      ],
    ],
    swaps: [
      ['A lead goes quiet because nobody owned it', 'Each lead has an owner and a next step'],
      ['Rewrite the same proposal every week', 'Duplicate it and change the scope'],
      ['Hear about the renewal from the client', 'Call when it’s marked as expiring soon'],
    ],
    faqs: [
      {
        q: 'Can an agency manage leads and invoices in one place?',
        a: 'Yes. YAA ERP keeps leads, quotations, invoices, payments and subscriptions on the same client record.',
      },
      {
        q: 'Can I bill clients monthly or yearly?',
        a: 'Yes. Plans can be monthly, quarterly, half-yearly or yearly. You record payments as you receive them.',
      },
      {
        q: 'Can I send quotations on WhatsApp?',
        a: 'Yes. WhatsApp or Gmail opens with the quotation’s details already typed. Download the PDF and attach it if the client wants the document.',
      },
    ],
    modules: ['leads-and-clients', 'quotes-and-invoices', 'subscriptions-and-payments'],
  },
];

export const GENERAL_FAQS: Faq[] = [
  {
    q: 'What is YAA ERP?',
    a: 'YAA ERP is browser-based business software made in Tamil Nadu. It brings GST billing, inventory, purchases, collections, leads and client subscriptions together in one login for Indian businesses.',
  },
  {
    q: 'Who is YAA ERP for?',
    a: 'Indian traders, retailers, distributors, medical suppliers, agencies and service firms, from a single shop to an organization with several firms and branches.',
  },
  {
    q: 'How is YAA ERP different from a billing app?',
    a: 'A billing app usually stops at invoices and stock. YAA ERP also manages leads, clients and subscriptions, and adds organization, branch and staff levels with an AI assistant that works on your own data.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. You can try YAA ERP free for 7 days. You verify your mobile number, choose a plan and add your business details to begin.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. YAA ERP runs in your web browser, so there’s no app to download. You need an internet connection to use it.',
  },
  {
    q: 'Do I have to use both suites?',
    a: 'No. Use Sale Management, Client Management or both, depending on how your organization is set up.',
  },
  {
    q: 'Does YAA ERP file GST returns?',
    a: 'No. It prepares GST summaries that you or your accountant use to file returns on the GST portal.',
  },
];

export const COMPARISON = {
  columns: ['Billing-only app', 'Desktop accounting', 'Lead tracking app', 'YAA ERP'],
  rows: [
    ['GST invoices', 'Yes', 'Yes', 'Usually an add-on', 'Yes'],
    ['Inventory with batch and expiry', 'Often', 'Often', 'Rarely', 'Yes'],
    ['Purchases and expenses', 'Usually', 'Yes', 'Rarely', 'Yes'],
    ['Leads and follow-ups', 'Rarely', 'Rarely', 'Yes', 'Yes'],
    ['Client subscriptions', 'Rarely', 'Rarely', 'Sometimes', 'Yes'],
    ['Collections by sales rep', 'Sometimes', 'Sometimes', 'Rarely', 'Yes'],
    ['Organization and branch levels', 'Limited', 'Varies', 'Varies', 'Yes'],
    ['AI assistant on your data', 'Varies', 'Varies', 'Often', 'Yes, asks before acting'],
    ['Runs in a browser', 'Often', 'Usually not', 'Yes', 'Yes'],
    ['Works without internet', 'Sometimes', 'Yes', 'Rarely', 'No'],
    ['Files GST returns', 'Sometimes', 'Often', 'No', 'No, it prepares the figures'],
  ],
  /** What YAA ERP does about each row, by its name. */
  notes: {
    'GST invoices': 'CGST, SGST or IGST worked out on the bill.',
    'Inventory with batch and expiry': 'Every sale takes from a batch, and low stock is marked.',
    'Purchases and expenses': 'Purchases add stock. Expenses are kept beside them.',
    'Leads and follow-ups': 'Each lead has a next step and a date.',
    'Client subscriptions': 'See which plans end soon, before they do.',
    'Collections by sales rep': 'See what each person collected.',
    'Organization and branch levels': 'The owner sees every branch. A branch sees its own.',
    'AI assistant on your data': 'Ask in plain words. It checks with you before it acts.',
    'Runs in a browser': 'Nothing to install, and nothing to update.',
    'Works without internet': 'YAA ERP needs a connection. If yours drops often, choose desktop software.',
    'Files GST returns': 'YAA ERP prepares the figures. You or your accountant file on the portal.',
  } as Record<string, string>,
};

/** What many small businesses juggle today, and where each job lives in YAA ERP. */
/** Each one is a window on a messy desk. `look` picks its style, and `lines` are what is in it. */
export const REPLACES = [
  {
    today: 'A billing app',
    title: 'Billing app',
    look: 'bill',
    lines: ['INV-0042', '₹12,980'],
    job: 'GST invoices, stock and purchases',
    slug: 'billing-and-invoicing',
  },
  {
    today: 'A spreadsheet of dues',
    title: 'dues-final-v3.xlsx',
    look: 'sheet',
    lines: ['Kumar  12,500', 'Devi   paid?'],
    job: 'Overdue lists, ageing and collections by rep',
    slug: 'customers-and-collections',
  },
  {
    today: 'A notebook of enquiries',
    title: 'Notebook',
    look: 'note',
    lines: ['Call the bakery!', 'Clinic, after 4?'],
    job: 'Leads with a status, an owner and a next step',
    slug: 'leads-and-clients',
  },
  {
    today: 'Calendar alarms for renewals',
    title: 'Reminder',
    look: 'alarm',
    lines: ['Client A’s plan', 'ended yesterday'],
    job: 'Subscriptions marked when they’re ending soon',
    slug: 'subscriptions-and-payments',
  },
  {
    today: 'A folder of bills for the accountant',
    title: 'Bills, December',
    look: 'photos',
    lines: ['214 photos'],
    job: 'GST summaries and ledgers, as Excel, PDF or print',
    slug: 'reports',
  },
];

export const DIFFERENCES = [
  {
    title: 'Sell a fan. Bill a retainer.',
    text: 'Trading and client work run from the same account. Switch between the two from the sidebar.',
  },
  {
    title: 'An assistant that asks first',
    text: 'AI Copilot answers from your own data and shows every action for approval before it runs.',
  },
  {
    title: 'Made for more than one shop',
    text: 'Organization, sub-organization, branch and staff each get their own dashboard and permissions.',
  },
  {
    title: 'Billing that cares about getting paid',
    text: 'Overdue invoices, customers assigned to reps and recovery reports sit next to the bill.',
  },
  {
    title: 'A photo starts the product form',
    text: 'AI suggests the name, description, category and unit. You choose what to keep.',
  },
];

export const GLOSSARY = [
  [
    'Bill of supply',
    'A document issued instead of a tax invoice when no GST is charged, for example by a composition dealer or for exempt goods.',
  ],
  [
    'CGST and SGST',
    'The two halves of GST on a sale within one state: one goes to the central government, the other to the state.',
  ],
  [
    'Composition scheme',
    'A simpler GST option for eligible small businesses, which pay a fixed percentage of turnover and don’t charge GST separately on bills.',
  ],
  ['Customer ageing', 'A report that groups unpaid invoices by how long they have been outstanding.'],
  ['Day book', 'A list of everything recorded on one day: sales, purchases, payments and expenses.'],
  ['Delivery challan', 'A document that goes with goods being moved, used when the tax invoice is issued separately.'],
  ['E-way bill', 'An electronic document generated on the government portal for moving goods above a set value.'],
  ['FEFO', 'First expired, first out: selling the batch with the nearest expiry date first.'],
  ['GSTIN', 'The 15-character GST registration number of a business. The first two digits are the state code.'],
  ['GSTR-1', 'The GST return that lists a business’s outward supplies, meaning its sales.'],
  ['GSTR-3B', 'A summary GST return that shows tax on sales, input tax credit and the net tax to pay.'],
  ['GSTR-9', 'The annual GST return, which brings together a year’s sales, purchases, tax and input tax credit.'],
  ['HSN code', 'A code that classifies goods, used on invoices to identify the product for GST.'],
  ['IGST', 'The GST charged on a sale from one state to another.'],
  ['Input tax credit (ITC)', 'GST paid on purchases that a business can set off against the GST it collects on sales.'],
  ['MRP', 'Maximum retail price: the highest price at which a packaged product may be sold to a consumer.'],
  [
    'Place of supply',
    'The location that decides whether a sale is within a state or between states, and so which GST applies.',
  ],
  ['Proforma invoice', 'A document that shows what a sale will cost before it happens. It is not a tax invoice.'],
  [
    'Reorder level',
    'The stock quantity at which you should buy more, set so that new stock arrives before the old runs out.',
  ],
  ['SAC code', 'A code that classifies services for GST, in the way HSN classifies goods.'],
  [
    'Sales order',
    'A document that confirms what a customer has agreed to buy, before the goods are delivered or billed.',
  ],
  [
    'Taxable value',
    'The amount on which GST is worked out, usually the price after any discount shown on the invoice.',
  ],
] as const;

/** What the word looks like at work. By term. */
export const GLOSSARY_EXAMPLES: Record<(typeof GLOSSARY)[number][0], string> = {
  'Bill of supply': 'A shop on the composition scheme gives this, not a tax invoice',
  'CGST and SGST': '₹1,000 at 18%, same state: ₹90 + ₹90',
  'Composition scheme': 'The bill says “not eligible to collect tax on supplies”',
  'Customer ageing': '₹32,000 up to 30 days late, ₹7,500 over 60 days',
  'Day book': '28 December: 14 sales, 2 purchases, 6 payments, 1 expense',
  'Delivery challan': 'DC-0014: 4 fans, sent on Monday, billed on Friday',
  'E-way bill': 'Usually needed when the goods are worth more than ₹50,000',
  FEFO: 'The strip that expires in February goes before the one for August',
  GSTIN: '33AAAFS0000S1ZG, where 33 is Tamil Nadu',
  'GSTR-1': 'Every sale to a registered buyer, bill by bill',
  'GSTR-3B': '₹90,000 on sales − ₹62,000 credit = ₹28,000 to pay',
  'GSTR-9': 'Once a year, after the year ends',
  'HSN code': '8414 on a ceiling fan',
  IGST: '₹1,000 at 18%, another state: ₹180',
  'Input tax credit (ITC)': 'You paid ₹62,000 GST on purchases. It comes off what you owe',
  MRP: 'Printed on the pack, with taxes included',
  'Place of supply': 'Billed in Salem, delivered in Bengaluru: Karnataka',
  'Proforma invoice': 'Sent when they say yes, so that they can pay the advance',
  'Reorder level': 'Sells 8 a day, arrives in 6 days: order at 48, plus a few spare',
  'SAC code': '9983 on a consultant’s bill. Codes for services start with 99',
  'Sales order': 'SO-0021: 20 fans, agreed at ₹1,950 each',
  'Taxable value': '₹2,600 less ₹450 discount = ₹2,150',
};

/** Where you meet each word. Every term is in one group. */
export const GLOSSARY_PLACES: { name: string; terms: (typeof GLOSSARY)[number][0][] }[] = [
  { name: 'On the bill', terms: ['GSTIN', 'HSN code', 'SAC code', 'Taxable value', 'Place of supply', 'MRP'] },
  { name: 'The tax', terms: ['CGST and SGST', 'IGST', 'Input tax credit (ITC)', 'Composition scheme'] },
  { name: 'Papers', terms: ['Proforma invoice', 'Sales order', 'Delivery challan', 'Bill of supply', 'E-way bill'] },
  { name: 'Returns', terms: ['GSTR-1', 'GSTR-3B', 'GSTR-9'] },
  { name: 'Stock and dues', terms: ['Reorder level', 'FEFO', 'Customer ageing', 'Day book'] },
];

/** Pairs people swap. Each side is a term and what it means in a few words. */
export const MIXED_UP: { a: [string, string]; b: [string, string]; tell: string; name: string; href: string }[] = [
  {
    a: ['Margin', 'Profit as a share of your price'],
    b: ['Markup', 'Profit as a share of your cost'],
    tell: 'Buy at ₹80 and sell at ₹100. The margin is 20%, and the markup is 25%.',
    name: 'Discount calculator',
    href: '/tools/discount-calculator',
  },
  {
    a: ['CGST + SGST', 'The sale stays in your state'],
    b: ['IGST', 'The sale goes to another state'],
    tell: 'The total is the same. At 18%, it’s 9 and 9, or a single 18.',
    name: 'GST calculator',
    href: '/tools/gst-calculator',
  },
  {
    a: ['HSN', 'A code for goods'],
    b: ['SAC', 'A code for services'],
    tell: 'If the code starts with 99, it’s a service.',
    name: 'Where it goes on a bill',
    href: '/gst-invoice-format#part-8',
  },
  {
    a: ['Estimate', 'They’re still deciding'],
    b: ['Proforma', 'They’ve agreed, and you haven’t sold it yet'],
    tell: 'Neither one is a tax invoice, so neither goes in your GST return.',
    name: 'Which one to send',
    href: '/blog/estimate-vs-proforma-vs-tax-invoice',
  },
  {
    a: ['GSTR-1', 'The list of your sales'],
    b: ['GSTR-3B', 'The summary you pay tax with'],
    tell: 'One is the list and the other is the total. The sales in both should agree.',
    name: 'What’s the difference?',
    href: '/blog/gstr-1-vs-gstr-3b',
  },
  {
    a: ['Reorder level', 'When to order'],
    b: ['Order quantity', 'How many to order'],
    tell: '“Order when 64 are left” is the level. “Order 200” is the quantity. You need both.',
    name: 'Reorder calculator',
    href: '/tools/reorder-level',
  },
];

/** The papers of one sale, in order: [name, when it is used, address]. */
export const PAPERS: [string, string, string][] = [
  ['Estimate', 'They ask for a price', '/blog/estimate-vs-proforma-vs-tax-invoice'],
  ['Proforma invoice', 'They want to approve it or pay an advance', '/blog/estimate-vs-proforma-vs-tax-invoice'],
  ['Delivery challan', 'The goods leave before the bill', '/blog/delivery-challan-explained'],
  ['Tax invoice', 'You make the sale. This one goes in your GST return', '/gst-invoice-format'],
  ['Receipt', 'The money arrives', '/message-templates#paid'],
];

export const termId = (term: string) =>
  term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  sections: { h: string; p: string[] }[];
  /** A module in content/modules.ts. */ related: string;
  /** A free resource that goes with the guide: [name, text, address]. */ now: [string, string, string];
}

export const POSTS: Post[] = [
  {
    slug: 'estimate-vs-proforma-vs-tax-invoice',
    title: 'Estimate, proforma or tax invoice: which one to send',
    date: '2026-12-22',
    related: 'sales-workflow',
    now: ['GST invoice format', 'See every part of a tax invoice, marked on a sample bill.', '/gst-invoice-format'],
    description:
      'When to send an estimate, a proforma invoice or a tax invoice, what each one is for, which one counts for GST, and where mistakes creep in.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'Send an estimate when the customer is still deciding. Send a proforma invoice when they have agreed and need a document to approve or pay against. Send a tax invoice when you make the sale.',
        ],
      },
      {
        h: 'Estimate or quotation',
        p: [
          'An estimate says what you expect to charge. The customer can ask for changes, and neither side has sold or bought anything yet.',
          'Put a “valid until” date on it so that an old price doesn’t come back months later.',
        ],
      },
      {
        h: 'Proforma invoice',
        p: [
          'A proforma looks like an invoice but comes before the sale. Buyers use it to get internal approval or to release an advance.',
          'It is not a tax invoice, so label it clearly.',
        ],
      },
      {
        h: 'Tax invoice',
        p: [
          'The tax invoice records the sale itself. It carries your GSTIN, the invoice number, HSN or SAC codes and the GST charged, and it is what feeds your GST returns.',
        ],
      },
      {
        h: 'Where mistakes happen',
        p: [
          'Most errors come from retyping the same items into each document. Converting one document into the next keeps the prices and quantities the same.',
        ],
      },
    ],
  },
  {
    slug: 'cgst-sgst-or-igst',
    title: 'CGST and SGST, or IGST? How to tell',
    date: '2026-12-22',
    related: 'billing-and-invoicing',
    now: ['GST calculator', 'Enter a price, a rate and the buyer’s state, and see the split.', '/tools/gst-calculator'],
    description:
      'Same state or another state? How the place of supply decides between CGST with SGST and IGST, with a worked ₹10,000 example.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'If the seller and the place of supply are in the same state, charge CGST and SGST. If they are in different states, charge IGST. The total rate is the same either way.',
        ],
      },
      {
        h: 'An example',
        p: [
          'A seller in Tamil Nadu sells goods worth ₹10,000 at 18% GST.',
          'To a buyer in Tamil Nadu: ₹900 CGST plus ₹900 SGST. To a buyer in Karnataka: ₹1,800 IGST. The customer pays ₹11,800 in both cases.',
        ],
      },
      {
        h: 'Check the GSTIN',
        p: [
          'The first two digits of a GSTIN are the state code, for example 33 for Tamil Nadu and 29 for Karnataka. It is a quick way to spot a wrong address.',
        ],
      },
      {
        h: 'When it is less simple',
        p: [
          'The place of supply is not always the buyer’s billing address, for example when goods are shipped somewhere else, or for some services. Ask your accountant if you are unsure.',
        ],
      },
    ],
  },
  {
    slug: 'get-paid-on-time',
    title: 'Five habits that get invoices paid sooner',
    date: '2026-12-22',
    related: 'customers-and-collections',
    now: [
      'Payment reminders',
      'Six messages to copy, from two days before the due date to thirty days late.',
      '/message-templates#getting-paid',
    ],
    description:
      'Five simple changes to how you bill and follow up, from same-day invoices to a weekly look at ageing, so that dues don’t pile up.',
    sections: [
      {
        h: '1. Send the bill the same day',
        p: ['The payment clock starts when the customer gets the invoice. Share it as soon as the goods leave.'],
      },
      {
        h: '2. Put a due date on it',
        p: ['“Payable by 15 January” is clearer than “30 days credit”, and easier to follow up.'],
      },
      {
        h: '3. Look at ageing every week',
        p: [
          'Sort dues by how late they are. A bill that is ten days late is easier to recover than one that is ninety.',
        ],
      },
      {
        h: '4. Give each customer an owner',
        p: ['When one person is responsible for a customer, the follow-up happens.'],
      },
      {
        h: '5. Record part payments',
        p: [
          'If a customer pays half, record it against the invoice at once, so the next reminder asks for the right amount.',
        ],
      },
    ],
  },
  {
    slug: 'gstr-1-vs-gstr-3b',
    title: 'GSTR-1 and GSTR-3B: what’s the difference?',
    date: '2026-12-23',
    related: 'reports',
    now: ['Month-end checklist', 'Eight checks before the figures go to your accountant.', '/checklists#month-end'],
    description:
      'GSTR-1 lists your sales. GSTR-3B is a summary with the tax you pay. How the two returns work together, and what to check before filing them.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'GSTR-1 lists your sales. GSTR-3B is a summary return that shows the tax on those sales, the input tax credit you claim and the tax left to pay. The sales in both should agree.',
        ],
      },
      {
        h: 'What goes in GSTR-1',
        p: [
          'GSTR-1 covers outward supplies, which means what you sold. Sales to GST-registered buyers are listed invoice by invoice, and an HSN summary goes with them.',
          'Your buyer’s tax credit depends on it. If you leave their invoice out, they will call you.',
        ],
      },
      {
        h: 'What goes in GSTR-3B',
        p: [
          'GSTR-3B works in totals: tax on sales, input tax credit on purchases, and the net amount payable. It is the return you pay tax with.',
        ],
      },
      {
        h: 'An example',
        p: [
          'Your sales for the month carry ₹90,000 of GST. Your purchases give you ₹62,000 of eligible input tax credit.',
          'GSTR-1 lists the sales behind the ₹90,000. GSTR-3B shows ₹90,000 minus ₹62,000, so ₹28,000 is left to pay. This is simplified: the order in which IGST, CGST and SGST credit is used also matters.',
        ],
      },
      {
        h: 'What to check before filing',
        p: [
          'Compare total sales in both returns. Look for invoices with a wrong GSTIN, a missing HSN code or the wrong tax type.',
          'Due dates depend on your turnover and filing scheme, and they do change, so confirm the current dates on the GST portal.',
        ],
      },
    ],
  },
  {
    slug: 'gstin-format-explained',
    title: 'How to read a GSTIN: what the 15 characters mean',
    date: '2026-12-23',
    related: 'multi-firm-and-branches',
    now: ['GSTIN checker', 'Type a number, and each part explains itself.', '/tools/gstin-checker'],
    description:
      'What each part of a GST number means, how to spot a wrong one before you bill, and why the first two digits matter for CGST, SGST and IGST.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'A GSTIN has 15 characters: a 2-digit state code, the 10-character PAN of the business, 1 character for the registration number within that state, the letter Z by default, and 1 check character.',
        ],
      },
      {
        h: 'Take one apart',
        p: [
          'Look at 33AAAAA0000A1Z9, a made-up number. 33 is Tamil Nadu. AAAAA0000A is where the PAN goes. 1 means the first registration on that PAN in the state. Z is there by default, and 9 is the check character, worked out from the other fourteen.',
        ],
      },
      {
        h: 'Why the first two digits matter',
        p: [
          'They tell you where the buyer is registered: 33 for Tamil Nadu, 29 for Karnataka, 27 for Maharashtra. That is a quick clue to whether a sale is within your state or to another one.',
          'It is only a clue. The place of supply decides the tax, and it can differ from the registration address.',
        ],
      },
      {
        h: 'How to spot a wrong GSTIN',
        p: [
          'Count the characters. Check that the state code matches the address. Compare the middle ten characters with the PAN if you have it.',
          'A number can look right and still be cancelled or belong to someone else, so verify it on the GST portal or with a lookup in your billing software before the first bill.',
        ],
      },
    ],
  },
  {
    slug: 'delivery-challan-explained',
    title: 'Delivery challan: when to use it, what to write',
    date: '2026-12-23',
    related: 'sales-workflow',
    now: ['GST invoice format', 'See what goes on the tax invoice that follows the challan.', '/gst-invoice-format'],
    description:
      'What a delivery challan is, when goods can move without a tax invoice, what to write on it, and how to bill several challans together.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'A delivery challan goes with goods that are moving when a tax invoice isn’t issued at that moment. It says what is being sent, how much and to whom. It doesn’t record a sale by itself.',
        ],
      },
      {
        h: 'When businesses use one',
        p: [
          'Common cases are goods sent for job work, goods sent on approval, movement that isn’t a sale, such as stock going to your own branch in the same state, and supplies where the exact quantity isn’t known when they leave.',
        ],
      },
      {
        h: 'What to write on it',
        p: [
          'Include the challan number and date, the names, addresses and GSTINs of both sides, the HSN code, description and quantity of the goods, the taxable value, the tax where it applies, the place of supply for goods going to another state, and a signature.',
          'It is usually made in three copies: for the receiver, the transporter and the sender.',
        ],
      },
      {
        h: 'Several challans, one bill',
        p: [
          'If you deliver to the same customer through the week, keep each challan number on the final invoice. The customer can then match what arrived with what they are paying for.',
        ],
      },
      {
        h: 'Does a challan replace an e-way bill?',
        p: [
          'No. An e-way bill is a separate document made on the government portal for goods above a set value. A challan can travel with it.',
        ],
      },
    ],
  },
  {
    slug: 'batch-and-expiry-tracking',
    title: 'Batch and expiry tracking: how to waste less stock',
    date: '2026-12-23',
    related: 'inventory',
    now: [
      'Stock count checklist',
      'Eight steps for counting one shelf, batch and expiry included.',
      '/checklists#stock-count',
    ],
    description:
      'Why the total quantity isn’t enough for medicine, food and cosmetics, and a simple weekly routine for selling the right batch first.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'Record the batch number and expiry date when stock arrives, sell the batch that expires first, and look at the next three months of expiry dates every week.',
        ],
      },
      {
        h: 'Why the total isn’t enough',
        p: [
          '“300 strips in stock” sounds healthy. If 60 of them expire in February and the rest in August, you have two different problems, and only one of them is urgent.',
        ],
      },
      {
        h: 'First expired, first out',
        p: [
          'Many shops sell the oldest delivery first. That is first in, first out. For dated goods, use first expired, first out, because a newer delivery can have an earlier expiry date.',
        ],
      },
      {
        h: 'A ten-minute weekly routine',
        p: [
          'List what expires in the next 90 days. Move those packs to the front. Ask the supplier about returns while there is still time. Hold back new orders for anything that is already slow.',
        ],
      },
      {
        h: 'What to record at the door',
        p: [
          'Batch number, expiry date, quantity and supplier. It takes a minute when the box is open, and it’s very hard to do later. If a batch is recalled, you will know whether you have it.',
        ],
      },
    ],
  },
];

/** One sale through its documents: name, number and why it is made. The numbers match the sample bill. */
export const FLOW = [
  ['Estimate', 'EST-0018', 'The customer asks for a price'],
  ['Proforma invoice', 'PI-0011', 'They need it for approval'],
  ['Sales order', 'SO-0009', 'They say yes'],
  ['Delivery challan', 'DC-0014', 'The goods go out'],
  ['Tax invoice', 'INV-0042', 'You bill the sale'],
  ['Payment received', 'REC-0031', 'The money comes in'],
];

/** What a visitor can ask to see in a demo. `bring` finishes “Have ready:”. `slug` picks the icon. */
export const DEMO_TOPICS = [
  {
    slug: 'billing-and-invoicing',
    name: 'A GST bill',
    show: 'From estimate to invoice to payment',
    bring: 'one bill you made this week.',
  },
  {
    slug: 'inventory',
    name: 'Stock and expiry',
    show: 'Batches, expiry dates and low stock',
    bring: 'the names of three items that sell fast.',
  },
  {
    slug: 'customers-and-collections',
    name: 'Money owed to you',
    show: 'Unpaid bills, sorted by age',
    bring: 'one customer who pays late.',
  },
  {
    slug: 'reports',
    name: 'Reports',
    show: 'Profit, stock and GST summaries',
    bring: 'the report your accountant asks for.',
  },
  {
    slug: 'leads-and-clients',
    name: 'Leads and quotations',
    show: 'From first enquiry to client',
    bring: 'one enquiry you’re following up.',
  },
  {
    slug: 'subscriptions-and-payments',
    name: 'Renewals',
    show: 'Client plans, and the ones about to end',
    bring: 'one plan that ends soon.',
  },
  {
    slug: 'multi-firm-and-branches',
    name: 'Firms and branches',
    show: 'Separate numbers, and who sees what',
    bring: 'a list of who should see what.',
  },
  {
    slug: 'ai-copilot',
    name: 'AI Copilot',
    show: 'Questions answered from your data',
    bring: 'a question you ask every evening.',
  },
];
