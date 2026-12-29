// The short answer and the sample picture of each guide in content/pages.ts.
import type { Post } from './pages';
import { BATCHES, DELIVERIES, type Proof } from './proofs';

/** Guides that don’t open with “The short answer” have one here. */
const SHORT: Record<string, string> = {
  'get-paid-on-time':
    'Send the bill the same day and put a due date on it. Then look every week at who is late, and make sure someone is there to call them.',
};

const opens = (p: Post) => p.sections[0].h === 'The short answer';

export const shortAnswer = (p: Post) => (opens(p) ? p.sections[0].p[0] : SHORT[p.slug]);

/** Everything after the short answer. */
export const restOf = (p: Post) => (opens(p) ? p.sections.slice(1) : p.sections);

export const GUIDE_SHOTS: Record<string, Proof> = {
  'estimate-vs-proforma-vs-tax-invoice': {
    ask: 'What did they say?',
    of: {
      '“How much?”': {
        paper: 'Estimate',
        no: 'EST-0031',
        rows: [
          ['20 fans at ₹1,950', '₹39,000'],
          ['Valid until', '15 January'],
        ],
        total: ['In your GST return', 'No'],
      },
      '“Yes”': {
        paper: 'Proforma invoice',
        no: 'PI-0019',
        rows: [
          ['20 fans at ₹1,950', '₹39,000'],
          ['Advance to pay now', '₹10,000'],
        ],
        total: ['In your GST return', 'No'],
      },
      '“Send them”': {
        paper: 'Tax invoice',
        no: 'INV-0042',
        rows: [
          ['20 fans at ₹1,950', '₹39,000'],
          ['CGST 9%', '₹3,510'],
          ['SGST 9%', '₹3,510'],
        ],
        total: ['In your GST return', 'Yes'],
      },
    },
  },
  'cgst-sgst-or-igst': {
    ask: 'A shop in Tamil Nadu sells to',
    of: {
      'Tamil Nadu': {
        paper: 'Tax invoice',
        no: 'Same state',
        rows: [
          ['Goods', '₹10,000'],
          ['CGST 9%', '₹900'],
          ['SGST 9%', '₹900'],
        ],
        total: ['They pay', '₹11,800'],
      },
      Karnataka: {
        paper: 'Tax invoice',
        no: 'Another state',
        rows: [
          ['Goods', '₹10,000'],
          ['IGST 18%', '₹1,800'],
        ],
        total: ['They pay', '₹11,800'],
      },
    },
  },
  'get-paid-on-time': {
    ask: 'When did you send the bill?',
    of: {
      'The same day': {
        paper: '30 days’ credit',
        no: 'INV-0042',
        rows: [
          ['Goods left', '1 December'],
          ['Bill sent', '1 December'],
        ],
        total: ['Money is due', '31 December'],
      },
      'A week later': {
        paper: '30 days’ credit',
        no: 'INV-0042',
        rows: [
          ['Goods left', '1 December'],
          ['Bill sent', '8 December'],
        ],
        total: ['Money is due', '7 January'],
      },
    },
  },
  'gstr-1-vs-gstr-3b': {
    ask: 'Open the return for December',
    of: {
      'GSTR-1': {
        paper: 'GSTR-1',
        no: 'The list',
        rows: [
          ['Bills to registered buyers', '38'],
          ['All other sales', '112'],
          ['HSN summary', 'Included'],
        ],
        total: ['GST on sales', '₹90,000'],
      },
      'GSTR-3B': {
        paper: 'GSTR-3B',
        no: 'The summary',
        rows: [
          ['GST on sales', '₹90,000'],
          ['Input tax credit', '− ₹62,000'],
        ],
        total: ['Left to pay', '₹28,000'],
      },
    },
  },
  'gstin-format-explained': {
    screen: '33AAAAA0000A1Z9',
    lines: [
      ['33', 'State code: Tamil Nadu'],
      ['AAAAA0000A', 'PAN of the business'],
      ['1', 'First registration in this state'],
      ['Z', 'There by default'],
      ['9', 'Check character', '', 'good:Matches', true],
    ],
  },
  'delivery-challan-explained': DELIVERIES,
  'batch-and-expiry-tracking': {
    ask: 'Count the strips by',
    of: {
      Total: { screen: 'Paracetamol 500 mg', lines: [['All batches', 'Looks fine', '300 strips', 'good:In stock']] },
      Batch: BATCHES,
    },
  },
};
