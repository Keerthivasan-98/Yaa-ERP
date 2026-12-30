import type { Balance, EntryKind } from '@/components/features/OneEntry';
import type { Entry } from '@/components/ui/Finder';
import { findModule, modulePath, MODULES } from './modules';

/** What people type when they mean a module, where its own words don’t say it. */
export const ALSO: Record<string, string> = {
  'billing-and-invoicing':
    'gst bill billing invoice tax cgst sgst igst print pdf hsn discount shipping template layout design',
  'sales-workflow': 'estimate quotation proforma sales order delivery challan convert',
  'customers-and-collections':
    'dues credit udhaar outstanding overdue pending payment reminder ledger khata receipt rep salesman',
  inventory: 'stock product item batch expiry reorder low mrp wholesale excel import upload',
  purchases: 'purchase supplier vendor buy expense rent return',
  'cash-and-bank': 'upi drawer transfer deposit withdraw balance account',
  reports: 'report profit loss gstr day book export excel csv pdf accountant cash flow',
  'multi-firm-and-branches': 'gstin company companies firm branch several two shops',
  'leads-and-clients': 'crm lead enquiry follow-up followup call client',
  'quotes-and-invoices': 'quote quotation proforma service',
  'subscriptions-and-payments': 'renewal amc plan monthly yearly recurring',
  'reports-and-dashboards': 'dashboard revenue conversion funnel top',
  'ai-copilot': 'ai chat ask question assistant',
  'whatsapp-integration': 'whatsapp share send message pdf gmail email',
  'security-and-roles': 'staff permission role login password otp access log employee user',
};

/** What the app leaves to the visitor: how far it goes, and who takes over. The same four answer the look-up box, with `text`. */
export const NOT_YET = [
  {
    title: 'File your GST returns',
    q: 'Does it file my GST returns?',
    also: 'gstr filing portal',
    text: 'Take the GSTR summary from Reports. You or your accountant file it on the GST portal.',
    ours: 'Adds up GSTR-1, GSTR-3B and GSTR-9.',
    yours: 'File on the GST portal, or send the summary to your accountant.',
  },
  {
    title: 'Make e-invoices or e-way bills',
    q: 'Does it make e-invoices or e-way bills?',
    also: 'irn qr einvoicing',
    text: 'Both come from the government portals. If you need them every day, choose software that makes them.',
    ours: 'Makes the tax invoice, with HSN codes and the GST split.',
    yours: 'Use the government portals. If it’s every day, choose software that makes them.',
  },
  {
    title: 'Work without internet',
    q: 'Does it work without internet?',
    also: 'offline network connection',
    text: 'It runs in your browser. Keep a phone hotspot ready for the days the line drops.',
    ours: 'Runs in your browser, with nothing to install.',
    yours: 'Keep a phone hotspot ready for the days the line drops.',
  },
  {
    title: 'Read your bank account',
    q: 'Does it read my bank account?',
    also: 'connect sync feed import statement',
    text: 'You record each payment, then compare the balance on screen with your statement.',
    ours: 'Keeps a balance for bank accounts, UPI and cash.',
    yours: 'Record each payment, then compare the balance with your statement.',
  },
];

/** The same for single points and questions. */
const ALSO_POINT: Record<string, string> = {
  'One bill, many ways to pay': 'split payment',
  'One item, several prices': 'price list rate',
  'Can I limit what staff can see?': 'access permission restrict rights',
};

/** Left out: three that NOT_YET answers, and two that mean something else when they stand alone. */
const SKIP = [
  'Does YAA ERP file my GST returns?',
  'Does YAA ERP generate e-way bills?',
  'Does YAA ERP connect to my bank?',
  'Can a quotation have an expiry date?',
  'Suppliers too',
];

/** Everything the look-up box on the features page knows: the modules, their points, their questions and their steps. */
export const JOBS: Entry[] = [
  ...MODULES.flatMap((m) => {
    const link = { href: modulePath(m), more: `See ${m.name}` };
    const said = [
      ...m.points.map((p): [string, string] => [p.title, p.text]),
      ...m.faqs.map((f): [string, string] => [f.q, f.a]),
    ];
    return [
      ...said
        .filter(([name]) => !SKIP.includes(name))
        .map(([name, text]) => ({ name, text, also: ALSO_POINT[name], ...link })),
      { name: m.name, text: m.summary, also: ALSO[m.slug], ...link },
      { name: m.howTo.q, text: m.howTo.steps.join(' '), ...link },
    ];
  }),
  {
    name: 'Who owes me money?',
    text: 'Open Collections. Customer balances and overdue bills are in one list, and you can filter by due today, overdue or upcoming.',
    href: '/sale-management/customers-and-collections',
    more: 'See Collections',
  },
  ...NOT_YET.map((n) => ({
    name: n.q,
    text: `No. ${n.text}`,
    also: n.also,
    href: '/why-yaa-erp',
    more: 'See when something else suits you better',
  })),
];

const at = (id: string, slug: string, name: string, from: number, unit?: string): Balance => ({
  id,
  name,
  from,
  unit,
  part: findModule(slug).name,
  href: modulePath(findModule(slug)),
});

export const BALANCES: Balance[] = [
  at('stock', 'inventory', 'Ceiling fans in stock', 40, 'fans'),
  at('owed', 'customers-and-collections', 'Customers owe you', 72400),
  at('cash', 'cash-and-bank', 'Cash, UPI and bank', 98400),
  at('owe', 'purchases', 'You owe suppliers', 36000),
  at('profit', 'reports', 'Profit today', 0),
  at('gst', 'reports', 'GST to pay this month', 4500),
];

/** The prices behind the entries: one fan is bought at ₹2,000 + ₹360 GST and sold at ₹2,500 + ₹450 GST. */
export const ENTRIES_NOTE = 'Sample figures. Each fan costs ₹2,000 and sells for ₹2,500, plus 18% GST.';

export const ENTRIES: EntryKind[] = [
  {
    name: 'Sold 4 fans for ₹11,800',
    text: 'Half by UPI, half on credit',
    moves: { stock: -4, cash: 5900, owed: 5900, profit: 2000, gst: 1800 },
  },
  {
    name: 'Bought 10 fans for ₹23,600',
    text: 'From a supplier, on credit',
    moves: { stock: 10, owe: 23600, gst: -3600 },
  },
  { name: 'A customer paid ₹12,000', text: 'For last month’s bill, in cash', moves: { cash: 12000, owed: -12000 } },
  {
    name: 'Took back 1 fan',
    text: 'Returned, and taken off the customer’s dues',
    moves: { stock: 1, owed: -2950, profit: -500, gst: -450 },
  },
  { name: 'Paid a supplier ₹10,000', text: 'By bank transfer', moves: { cash: -10000, owe: -10000 } },
  { name: 'Paid ₹500 for transport', text: 'From the drawer', moves: { cash: -500, profit: -500 } },
];
