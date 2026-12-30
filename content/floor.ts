// Each suite as the plan of a business: which part works in which room, and which rooms notice when something happens.
import type { Suite } from './modules';
import type { Picture } from './pages';

export type Room = {
  id: string;
  name: string;
  text: string;
  slugs: string[];
  /** Two rooms wide, or two rooms tall. */ size?: 'wide' | 'tall';
  picture?: Picture;
};

/** What each room notices, in the order it happens. */
export type Happening = { name: string; moves: Record<string, string> };

export const FLOORS: Record<Exclude<Suite, 'platform'>, { rooms: Room[]; events: Happening[] }> = {
  'sale-management': {
    rooms: [
      {
        id: 'counter',
        name: 'The counter',
        text: 'Where the sale is made',
        slugs: ['billing-and-invoicing', 'sales-workflow'],
        size: 'wide',
      },
      { id: 'store', name: 'The store room', text: 'Where the goods wait', slugs: ['inventory'] },
      { id: 'gate', name: 'The back door', text: 'Where goods and bills come in', slugs: ['purchases'] },
      {
        id: 'road',
        name: 'Out on the road',
        text: 'Where the money is collected',
        slugs: ['customers-and-collections'],
      },
      { id: 'desk', name: 'The cash desk', text: 'Where the money lands', slugs: ['cash-and-bank'] },
      {
        id: 'cabin',
        name: 'Your cabin',
        text: 'Where you see all of it',
        slugs: ['reports', 'multi-firm-and-branches'],
        size: 'wide',
      },
    ],
    events: [
      {
        name: 'Sell 4 fans by UPI',
        moves: {
          counter: 'Bill INV-0042 is ready to print',
          store: '4 fans leave the count',
          desk: '+ ₹10,148 in the UPI account',
          cabin: 'Sales and the GST summary are up to date',
        },
      },
      {
        name: 'Take in 20 fans',
        moves: {
          gate: 'Purchase bill PB-0004 is saved',
          store: '20 fans join the count',
          cabin: 'Input tax credit is up to date',
        },
      },
      {
        name: 'Customer A pays',
        moves: {
          road: 'Receipt REC-0031 is ready',
          desk: '+ ₹48,900 in the bank',
          cabin: 'The dues report is ₹48,900 lighter',
        },
      },
      {
        name: 'Pay for a tempo',
        moves: {
          gate: 'Expense of ₹650, with a photo',
          desk: '− ₹650 in the drawer',
          cabin: 'Transport costs are up to date',
        },
      },
    ],
  },
  'client-management': {
    rooms: [
      {
        id: 'front',
        name: 'The front desk',
        text: 'Where enquiries arrive',
        slugs: ['leads-and-clients'],
        size: 'tall',
        picture: 'lead',
      },
      { id: 'meeting', name: 'The meeting room', text: 'Where they say yes', slugs: ['quotes-and-invoices'] },
      {
        id: 'cabin',
        name: 'Your cabin',
        text: 'Where you see all of it',
        slugs: ['reports-and-dashboards'],
        size: 'tall',
        picture: 'month',
      },
      {
        id: 'accounts',
        name: 'The accounts desk',
        text: 'Where the money lands',
        slugs: ['subscriptions-and-payments'],
      },
    ],
    events: [
      { name: 'A bakery calls', moves: { front: 'Priya adds a new lead', cabin: 'One more lead in the funnel' } },
      {
        name: 'You send a quote',
        moves: { meeting: 'Quotation for ₹53,100 is sent', front: 'Next follow-up: Monday' },
      },
      {
        name: 'They pay an advance',
        moves: {
          accounts: '₹20,000 received, receipt ready',
          meeting: 'Balance to bill: ₹33,100',
          cabin: 'The collection rate goes up',
        },
      },
      {
        name: 'They take a yearly plan',
        moves: {
          accounts: 'Plan renews on 1 January 2028',
          front: 'The plan shows on the client’s record',
          cabin: 'Revenue by product is up to date',
        },
      },
    ],
  },
};

/** The parts every account has, and where you meet them. */
export const EVERYWHERE: [slug: string, where: string, why: string][] = [
  ['ai-copilot', 'At every desk', 'Ask a question in your own words and get the answer from your own data.'],
  ['whatsapp-integration', 'In every pocket', 'A message with the bill, the total and the balance is typed for you.'],
  ['security-and-roles', 'At every door', 'Each person gets their own login, and sees what their role allows.'],
];
