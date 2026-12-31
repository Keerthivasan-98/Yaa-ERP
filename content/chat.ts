// What the chat in the corner says, apart from its answers. The answers are the ones on the pages, collected in lib/chatAnswers.ts.
// This file is part of every page, so keep it short and import no other content here.
import { SITE } from '@/lib/site';

/** What the bird is doing. Each one but `idle` has its own picture in public/yaa-assistant. */
export type Mood = 'idle' | 'hello' | 'listening' | 'thinking' | 'done' | 'alert';

/** The line under the name, which is also what a screen reader hears. */
export const MOOD_LABEL: Record<Mood, string> = {
  idle: 'Ask me about YAA ERP',
  hello: 'Hello! Ask me about YAA ERP',
  listening: 'Listening…',
  thinking: 'Looking it up…',
  done: 'Here’s your answer',
  alert: 'Let’s find the right answer',
};

/** The question the badge offers, by address. The first match wins, so the narrower address comes first. Each one must have an answer. */
const HINTS: [prefix: string, ask: string][] = [
  ['/sale-management/billing-and-invoicing', 'How do I create a GST invoice in YAA ERP?'],
  ['/sale-management/sales-workflow', 'How do I convert an estimate to an invoice?'],
  ['/sale-management/customers-and-collections', 'What is customer ageing?'],
  ['/sale-management/inventory', 'How do I add my products in bulk?'],
  ['/sale-management/purchases', 'Can I record a purchase return?'],
  ['/sale-management/cash-and-bank', 'Does YAA ERP connect to my bank?'],
  ['/sale-management/reports', 'Which GST reports are included?'],
  ['/sale-management/multi-firm-and-branches', 'How do I add a second firm?'],
  ['/sale-management', 'Who is Sale Management for?'],
  ['/client-management/leads-and-clients', 'How do I turn a lead into a client?'],
  ['/client-management/quotes-and-invoices', 'How do I send a quotation to a client?'],
  ['/client-management/subscriptions-and-payments', 'Which billing cycles are supported?'],
  ['/client-management', 'Who is Client Management for?'],
  ['/ai-copilot', 'What can I ask AI Copilot?'],
  ['/whatsapp-integration', 'How do I send an invoice on WhatsApp?'],
  ['/security-and-roles', 'How do I limit what a staff member can see?'],
  ['/industries/retail', 'Can a retail shop take cash and UPI on the same bill?'],
  ['/industries/wholesale-distribution', 'Can I set different prices for different customers?'],
  ['/industries/pharmacy', 'Does YAA ERP track medicine batches and expiry dates?'],
  ['/industries/agencies-services', 'Can an agency manage leads and invoices in one place?'],
  ['/pricing', 'What happens after seven days?'],
  ['/trial-plan', 'What do I need to start?'],
  ['/demo', 'What do I need to start?'],
  ['/why-yaa-erp', 'When is YAA ERP the wrong choice?'],
  ['/buying-guide', 'When is YAA ERP the wrong choice?'],
  ['/gst-invoice-format', 'How long can a GST invoice number be?'],
  ['/tools', 'Which GST rates are in use now?'],
  ['/glossary', 'What is the full form of HSN and SAC?'],
  ['/blog', 'When do I charge CGST and SGST, and when IGST?'],
];

export const hintFor = (path: string) => HINTS.find(([prefix]) => path.startsWith(prefix))?.[1] ?? 'What is YAA ERP?';

/** Every question that is offered somewhere, so the build can check that each has an answer. */
export const HINTED = ['What is YAA ERP?', ...HINTS.map(([, ask]) => ask)];

/** The tiles on the welcome screen, each with the questions it opens. A tile with one question answers it at once. `icon` picks the picture in Welcome.tsx. */
export const TOPICS = [
  {
    icon: 'price',
    name: 'Prices',
    about: 'prices',
    asks: [
      'What does YAA ERP cost?',
      'What happens after seven days?',
      'Can I use both suites?',
      'Do I pay for features I don’t use?',
    ],
  },
  {
    icon: 'trial',
    name: 'Free trial',
    about: 'the free trial',
    asks: [
      'Is there a free trial?',
      'How do I start the free trial?',
      'Do I need my GST number to start the trial?',
      'Can I try it with my own data before I pay?',
    ],
  },
  {
    icon: 'bill',
    name: 'GST bills',
    about: 'GST bills',
    asks: [
      'How do I create a GST invoice in YAA ERP?',
      'Does YAA ERP support both CGST/SGST and IGST?',
      'Does the PDF show my logo and GSTIN?',
      'Does YAA ERP file GST returns?',
    ],
  },
  {
    icon: 'stock',
    name: 'Stock',
    about: 'stock',
    asks: [
      'How do I add my products in bulk?',
      'Does YAA ERP support batch and expiry tracking?',
      'Can I stop staff from selling items that are out of stock?',
      'Can I record damaged stock?',
    ],
  },
  {
    icon: 'whatsapp',
    name: 'WhatsApp',
    about: 'WhatsApp',
    asks: [
      'How do I send an invoice on WhatsApp?',
      'Does my customer need YAA ERP to open the bill?',
      'Which documents can I share?',
      'Can YAA ERP send reminders for me?',
    ],
  },
  { icon: 'person', name: 'Talk to us', about: 'us', asks: ['How do I talk to a person?'] },
] as const;

/** The answer to this one comes with the buttons that reach the team. */
export const PERSON = 'How do I talk to a person?';

export const findTopic = (text: string) => TOPICS.find((t) => t.name.toLowerCase() === text.trim().toLowerCase());

/** Offered on every page, after the ones that belong to it. */
export const POPULAR = [
  'Do I need to install anything?',
  'Does YAA ERP file GST returns?',
  'Can I manage more than one GSTIN?',
  'Can I bring my data in?',
];

/** Small talk. It is only looked at when the whole message is short. */
const TALK: [RegExp, string][] = [
  [
    /^(hi+|hey+|hello+|hai|namaste|namaskaram|vanakkam|good (morning|afternoon|evening))\b/,
    'Hello! What would you like to know about YAA ERP?',
  ],
  [
    /^(thanks?|thank you|thx|tq|nandri|dhanyavaad|great|super|nice|ok(ay)?|got it)\b/,
    'Glad to help. Ask me anything else.',
  ],
  [/^(bye|goodbye|see you|good night)\b/, 'Goodbye! I’ll be here in the corner if you need me.'],
  [
    /^((who|what) are you|are you (a |an )?(human|real|robot|bot|ai|person)|how are you|your name)\b/,
    'I’m YAA Assistant, the bird from the logo. I’m not a person: I find answers that are written on this website. For anything else, I’ll point you to our team.',
  ],
];

export const smallTalk = (text: string) => {
  const t = text.toLowerCase().trim();
  return t.split(/\s+/).length <= 6 ? TALK.find(([is]) => is.test(t))?.[1] : undefined;
};

export const SAYS = {
  topics: 'Pick a subject, or type your question below.',
  helped: 'Good to hear! Is there anything else you’d like to know?',
  notHelped: 'Sorry about that. Our team can answer it properly. Send them your question here.',
  unsure: 'I’m not sure which one you mean. Is it one of these?',
  unknown: 'I don’t have an answer to that on this website, and I don’t want to guess. Our team can tell you.',
  letters: 'I can only read questions in English so far. Please try it in English, or email us.',
  failed: 'I couldn’t load my answers. Check your connection and try again, or email us.',
};

/** An email to the team with the question already in it. */
export const mailFor = (question: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent('Question about YAA ERP')}&body=${encodeURIComponent(question)}`;
