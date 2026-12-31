// Words for Pricing, Contact, About and Why YAA ERP.
import type { Faq } from './modules';
import { MODULE_PROOFS, type Proof } from './proofs';

// ---------- /pricing ----------
/** An ordinary quotation, line by line, with the question that each line leaves open. */
export const SMALL_PRINT: { line: string; value: string; ask: string; why: string }[] = [
  {
    line: 'Billing software, first year',
    value: '₹ _____',
    ask: 'What does the second year cost?',
    why: 'The first year is often discounted. The renewal is the real price.',
  },
  {
    line: '1 firm and 2 users',
    value: 'Included',
    ask: 'What does one more user, shop or firm cost?',
    why: 'You’ll need one sooner or later. Ask while they still want the sale.',
  },
  {
    line: 'Setup and training',
    value: 'On request',
    ask: 'What costs extra?',
    why: 'Get the list in writing: setup, moving your data in, training and support.',
  },
  { line: 'GST', value: 'Extra', ask: 'What’s the total with GST?', why: 'That’s the amount that leaves your bank.' },
  {
    line: 'Access while the plan is active',
    value: 'Yes',
    ask: 'What can I still open if I stop paying?',
    why: 'GST records have to be kept for years, and one day someone will ask for an old bill.',
  },
];

export const PRICE_FAQS: Faq[] = [
  {
    q: 'What does YAA ERP cost?',
    a: 'The first 7 days are free. After that, the price depends on the plan: the suites you use, and how many firms, shops and people there are. Tell us those on this page, and we’ll send you the current plans and prices.',
  },
  { q: 'How long is the free trial?', a: '7 days.' },
  {
    q: 'What do I need to start?',
    a: 'A mobile number to verify with a one-time code, and your business details. If you have a GSTIN, your name and address can be filled in from it.',
  },
  {
    q: 'What happens after seven days?',
    a: 'Without a plan, you can still view your data, but you can’t add or change anything until a paid plan is active.',
  },
  { q: 'Can I use both suites?', a: 'Yes. Accounts can be set up for Sale Management, Client Management or both.' },
];

// ---------- /contact ----------
export interface ContactTopic {
  name: string;
  /** What to write, so that one message is enough. */ tip: string;
  link?: [name: string, href: string];
}

export const CONTACT_TOPICS: ContactTopic[] = [
  {
    name: 'Prices',
    tip: 'Say how many firms, shops and people there are. The pricing page has a form that asks for exactly that.',
    link: ['Ask for prices', '/pricing'],
  },
  {
    name: 'Moving my data',
    tip: 'Say where it is now: Excel, another app or a notebook. Products can come in from an Excel template, and customers from a CSV file.',
    link: ['Checklist for changing software', '/checklists#new-software'],
  },
  {
    name: 'Can it do this?',
    tip: 'Describe the job, and how you do it today. If YAA ERP doesn’t do it, we’ll say so.',
    link: ['See all features', '/features'],
  },
  {
    name: 'I use it already',
    tip: 'Give your organization name, the page you were on and what you expected to see. To send a screenshot, use email.',
  },
  { name: 'Something else', tip: 'Say it the way you’d say it on the phone.' },
];

/** Answers that appear under the message box while someone types one of `words`. The same list is shown on the page. */
export interface QuickAnswer extends Faq {
  words: string[];
  more: string;
  href: string;
}

export const QUICK_ANSWERS: QuickAnswer[] = [
  {
    words: ['price', 'prices', 'pricing', 'cost', 'costs', 'charge', 'charges', 'fee', 'fees', 'rate', 'much', 'quote'],
    q: 'What does it cost?',
    a: 'The first 7 days are free. After that, the price depends on the suites you use and how many firms, shops and people there are.',
    more: 'Ask for prices',
    href: '/pricing',
  },
  {
    words: ['demo', 'show', 'showing', 'meeting', 'call'],
    q: 'Can someone show it to me?',
    a: 'Yes. Pick what you want to see and leave your number. We’ll call to fix a time.',
    more: 'Book a demo',
    href: '/demo',
  },
  {
    words: ['gstr', 'gstr1', 'gstr3b', 'gstr9', 'filing', 'file', 'returns'],
    q: 'Does it file GST returns?',
    a: 'No. It prepares GSTR-1, GSTR-3B and GSTR-9 summaries, and you or your accountant file on the GST portal.',
    more: 'See the reports',
    href: '/sale-management/reports',
  },
  {
    words: ['eway', 'einvoice', 'einvoices', 'irn', 'waybill'],
    q: 'Does it make e-invoices or e-way bills?',
    a: 'Not today. If you need them every day, choose software that makes them.',
    more: 'Questions to ask first',
    href: '/buying-guide',
  },
  {
    words: ['offline', 'internet', 'network', 'install', 'download', 'android', 'iphone', 'laptop'],
    q: 'Does it work without internet?',
    a: 'No. It runs in your web browser and needs a connection. There’s nothing to install.',
    more: 'All questions and answers',
    href: '/faq',
  },
  {
    words: ['import', 'excel', 'csv', 'move', 'moving', 'switch', 'migrate', 'transfer'],
    q: 'Can I bring my data in?',
    a: 'Yes. Products come in from an Excel template, and customers from a CSV file.',
    more: 'Checklist for changing software',
    href: '/checklists#new-software',
  },
  {
    words: ['export', 'backup', 'leave', 'cancel'],
    q: 'Can I take my data out again?',
    a: 'Yes. Reports download as Excel, CSV or PDF, and lists such as products, customers, suppliers and purchases as Excel. There’s no single button that exports everything.',
    more: 'Questions to ask first',
    href: '/buying-guide',
  },
  {
    words: ['branch', 'branches', 'firms', 'gstins', 'companies'],
    q: 'Can I run more than one firm?',
    a: 'Yes. One login can hold several firms, each with its own GSTIN, logo and invoice numbers, and you can add branches.',
    more: 'Firms and branches',
    href: '/sale-management/multi-firm-and-branches',
  },
];

/** The lines that let support answer in one reply. They fill the email that the button opens. */
export const SUPPORT_LINES = [
  'Organization name',
  'The page I was on',
  'What I did',
  'What I expected',
  'What I saw instead',
];

// ---------- /about ----------
export const DOES: [does: string, href: string][] = [
  ['GST bills with your logo, GSTIN and signature', '/sale-management/billing-and-invoicing'],
  ['Stock by batch and expiry date', '/sale-management/inventory'],
  ['Purchases, supplier dues and expenses', '/sale-management/purchases'],
  ['Unpaid bills by age, and who should call', '/sale-management/customers-and-collections'],
  ['Leads, quotations and client plans', '/client-management/leads-and-clients'],
  ['GSTR-1, GSTR-3B and GSTR-9 summaries', '/sale-management/reports'],
  ['Several firms and branches in one login', '/sale-management/multi-firm-and-branches'],
  ['An AI assistant that asks before it acts', '/ai-copilot'],
];

export const DOES_NOT: [doesNot: string, instead: string][] = [
  ['File GST returns', 'Export the summary. You or your accountant file on the GST portal.'],
  ['Make e-invoices or e-way bills', 'If you need them every day, choose software that makes them.'],
  ['Connect to your bank', 'Record each payment, and compare the balance with your statement.'],
  ['Work without internet', 'It runs in the browser. Keep a phone hotspot as your backup.'],
];

// ---------- /why-yaa-erp ----------
/** One picture for each of the DIFFERENCES in content/pages.ts, in the same order. */
export const WHY_PROOFS: Proof[] = [
  {
    ask: 'What did you sell today?',
    of: {
      'Two fans': {
        paper: 'Tax invoice',
        no: 'INV-0042',
        rows: [
          ['Ceiling fan 1200 mm, 2 pieces', '₹4,300'],
          ['CGST 9%', '₹387'],
          ['SGST 9%', '₹387'],
        ],
        total: ['Total', '₹5,074'],
      },
      'A month of work': {
        paper: 'Tax invoice',
        no: 'INV-0108',
        rows: [
          ['Social media, December', '₹25,000'],
          ['CGST 9%', '₹2,250'],
          ['SGST 9%', '₹2,250'],
        ],
        total: ['Total', '₹29,500'],
      },
    },
  },
  MODULE_PROOFS['ai-copilot'][1],
  {
    ask: 'Who signed in?',
    of: {
      'The owner': {
        bars: 'Sales this month',
        of: [
          ['Salem', 412000, '₹4,12,000'],
          ['Erode', 286000, '₹2,86,000'],
          ['Namakkal', 198000, '₹1,98,000'],
        ],
        total: ['All branches', '₹8,96,000'],
      },
      'A branch': {
        bars: 'Sales this month',
        of: [['Salem', 412000, '₹4,12,000']],
        total: ['Other branches', 'Not shown'],
      },
      'Billing staff': {
        screen: 'Role: Billing',
        lines: [
          ['Sales invoices', 'Make and print bills', '', 'good:Allowed'],
          ['Customers', 'Look up and add', '', 'good:Allowed'],
          ['Settings', 'Firms, logo and numbers', '', 'bad:Admins only'],
        ],
        total: ['Works in', 'Salem'],
      },
    },
  },
  {
    ask: 'Look at the dues',
    of: {
      'By age': {
        bars: 'Unpaid bills by age',
        of: [
          ['1 to 30 days late', 32000, '₹32,000'],
          ['31 to 60 days late', 15500, '₹15,500'],
          ['More than 60 days late', 7500, '₹7,500', true],
        ],
        total: ['Overdue', '₹55,000'],
      },
      'By person': {
        bars: 'Overdue, by who should call',
        of: [
          ['Priya', 31500, '₹31,500'],
          ['Arun', 23500, '₹23,500'],
        ],
        total: ['Overdue', '₹55,000'],
      },
    },
  },
  {
    ticks: 'Suggested from the photo',
    items: [
      ['Ceiling fan 1200 mm, white', true],
      ['Category: Fans', true],
      ['Unit: Piece', true],
      ['Description: three blades', false],
    ],
    yes: 'Keep',
    no: 'Leave out',
  },
];

/** `yes` is shown before anyone answers, because it is what a careful buyer wants to read. */
export const FIT: {
  q: string;
  name: string;
  /** On the shutter. */ short: string;
  fine: string;
  yes: string;
  no: string;
}[] = [
  {
    q: 'Do you need to file GST returns or make e-way bills inside the same software?',
    name: 'GST filing or e-way bills in the same software',
    short: 'GST filing',
    fine: 'You don’t need GST filing',
    yes: 'YAA ERP doesn’t do either today. It prepares the summaries, and the filing happens on the government portal. If it all has to be in one place, choose software that files.',
    no: 'Then the summaries are enough. Export them, and you or your accountant file on the portal.',
  },
  {
    q: 'Does your internet often stop working?',
    name: 'working without internet',
    short: 'Weak internet',
    fine: 'Your internet is steady',
    yes: 'YAA ERP runs in the browser and needs a connection. Desktop accounting software is a safer choice where the network drops often.',
    no: 'Then a browser will do. There’s nothing to install, and nothing to update.',
  },
  {
    q: 'Do you want bank entries to come in by themselves?',
    name: 'a bank connection',
    short: 'Bank entries',
    fine: 'You don’t need bank entries',
    yes: 'YAA ERP doesn’t connect to your bank. You record each payment and compare the balance with your statement.',
    no: 'Then you record each payment as it arrives, and compare the balance with your statement.',
  },
];
