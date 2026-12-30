import type { Suite, Visual } from './modules';
import { REPORT_COUNT } from './reports';

export interface SuitePageContent {
  suite: Exclude<Suite, 'platform'>;
  /** Which day in DAYS, and which questions in SUITE_FAQS. */
  story: 'sale' | 'client';
  /** Search title, description and address. */
  meta: [title: string, description: string, path: string];
  intro: { heading: string; marked: string; answer: string };
  /** The picture beside the heading. */
  visual: Visual;
  floor: { title: string; text: string };
  day: { title: string; text: string };
}

export const SUITE_PAGES: Record<SuitePageContent['suite'], SuitePageContent> = {
  'sale-management': {
    suite: 'sale-management',
    story: 'sale',
    meta: [
      'Billing, Stock and Collections Software',
      `GST billing, batch-wise stock, purchases, customer dues, cash and bank, and ${REPORT_COUNT} reports in one place, for Indian traders, retailers and distributors.`,
      '/sale-management',
    ],
    intro: {
      heading: 'Buy it, sell\u00a0it,',
      marked: 'get paid for it.',
      answer: `Sale Management is the YAA ERP suite for businesses that buy and sell goods. It covers GST invoices, stock, purchases, customer dues, cash and bank, and ${REPORT_COUNT} reports, for one firm or several.`,
    },
    visual: 'reports',
    floor: {
      title: 'Eight parts that talk to each other',
      text: 'Walk through your own shop. Something happens in one room, and the others already know.',
    },
    day: {
      title: 'From delivery van to GST summary',
      text: 'A day in a trading business, and the part of YAA ERP that helps at each point.',
    },
  },
  'client-management': {
    suite: 'client-management',
    story: 'client',
    meta: [
      'CRM, Quotation and Subscription Software',
      'Follow each client from first enquiry to renewal. Leads, quotations, GST invoices, payments and subscriptions for Indian agencies and service firms.',
      '/client-management',
    ],
    intro: {
      heading: 'Win clients. Bill\u00a0them.',
      marked: 'Keep them.',
      answer:
        'Client Management is the YAA ERP suite for agencies and service businesses. It follows a client from first enquiry through quotation, invoice and payment to the next renewal.',
    },
    visual: 'leads',
    floor: {
      title: 'Four parts, one client record',
      text: 'Walk through your own office. Something happens in one room, and the others already know.',
    },
    day: {
      title: 'From first call to first renewal',
      text: 'A client’s first year, and the part of YAA ERP that helps at each point.',
    },
  },
};
