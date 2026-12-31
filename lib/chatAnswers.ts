import { HINTED, POPULAR, TOPICS } from '@/content/chat';
import { PRICE_FAQS, QUICK_ANSWERS } from '@/content/company';
import { JOBS } from '@/content/features';
import { MESSAGE_FAQS } from '@/content/messages';
import { type Faq, modulePath, MODULES, SUITES } from '@/content/modules';
import { GENERAL_FAQS, GLOSSARY, INDUSTRIES, POSTS, SUITE_FAQS, termId } from '@/content/pages';
import { BUYING, BUYING_FAQS, CHECKLIST_FAQS, INVOICE_FAQS, TRIAL_FAQS } from '@/content/resources';
import { EXPLAINED, FEATURE_FAQS, GLOSSARY_FAQS, GUIDE_FAQS, TRADE_FAQS } from '@/content/search';
import { toolPath, TOOLS } from '@/content/tools';
import type { ChatEntry } from './match';
import { LOGIN_URL, SITE, TRIAL_URL } from './site';

/** Only for the chat: things people ask a chat and don’t look up on a page. */
const OWN: ChatEntry[] = [
  {
    q: 'How do I talk to a person?',
    a: `Email ${SITE.email}, or send a message from the Talk to us page. If you’d like to see the software first, book a demo and we’ll call to fix a time.`,
    also: 'contact call phone number email support human agent customer care whatsapp reach talk speak address office someone executive',
    href: '/contact',
    more: 'Talk to us',
  },
  {
    q: 'How do I book a demo?',
    a: 'Pick what you want to see on the demo page and leave your number. We’ll call to fix a time.',
    also: 'demo meeting video schedule call show',
    href: '/demo',
    more: 'Book a demo',
  },
  {
    q: 'How do I start the free trial?',
    a: 'You verify your mobile number, choose a plan and add your business details. The first 7 days are free. You can add your GSTIN and signature later.',
    also: 'sign signup register account begin try join create get started buy subscribe',
    href: TRIAL_URL,
    more: LOGIN_URL ? 'Start free trial' : 'Book a demo',
  },
  {
    q: 'Who makes YAA ERP?',
    a: `YAA ERP is made by our own team in Tamil Nadu, India. You can reach us at ${SITE.email}.`,
    also: 'company behind owner developer made built developed',
    href: '/about',
    more: 'About us',
  },
  {
    q: 'Is my data safe in YAA ERP?',
    a: 'The software is reached over an encrypted (HTTPS) connection. Access depends on role and branch, and important actions are logged. We don’t sell your data. No system is perfectly safe, so use strong passwords and don’t share logins.',
    also: 'privacy private protect encryption hack leak hosted server cloud stored where trust',
    href: '/privacy#safe',
    more: 'Privacy policy',
  },
  {
    q: 'What features does YAA ERP have?',
    a: 'It has two suites. Sale Management covers GST billing, stock, purchases, collections, cash and reports. Client Management covers leads, quotations, invoices, subscriptions and dashboards. AI Copilot, WhatsApp sharing and staff roles work with both.',
    also: 'feature module modules function functions list offer everything all',
    href: '/features',
    more: 'See all features',
  },
];

/** Words people type for a question that its own words don’t have. */
const ALSO: Record<string, string> = {
  'What does YAA ERP cost?':
    'price pricelist list send plan plans package charge charges money monthly yearly much payment discount per month year offer',
  'Is there a free trial?': 'try test days sample period trail',
  'How long is the free trial?': 'days duration',
  'What happens after seven days?': 'trial over ends finish expire stop paying after cancel',
  'Do I need to install anything?': 'windows mac browser run device software play',
  'Does YAA ERP work without internet?': 'line down connection',
  'Does YAA ERP file GST returns?': 'gstr1 gstr3b gstr9 submit portal',
  'Does YAA ERP generate e-way bills?': 'einvoice irn waybill transport',
  'Does YAA ERP connect to my bank?': 'link statement feed',
  'Can I bring my data in?': 'migrate move switch shift transfer old data existing import excel csv',
  'Can I take my data out again?': 'download leave quit backup',
  'Can I limit what staff can see?': 'permission access restrict role rights',
  'Can I manage more than one GSTIN?': 'multiple several two firm company business',
  'Can I send invoices on WhatsApp?': 'share send pdf message',
  'Does YAA ERP support batch and expiry tracking?': 'lot',
  'Can I see overdue payments by customer?': 'who money pay late khata',
  'What can I ask AI Copilot?': 'chatgpt assistant chatbot artificial intelligence',
  'Can I log in without a password?': 'login signin forgot reset otp problem trouble cannot',
};

/** Questions that need the page around them to be understood, in words that stand alone. */
const ALONE: Record<string, string> = {
  'Can I send them in Tamil or Hindi?': 'Are the message templates in Tamil and Hindi too?',
  'Do these messages go through you?': 'Do the message templates go through YAA ERP?',
  'Are these calculators free?': 'Are the calculators on this website free?',
  'Does billing software file these returns?': 'Does billing software file GSTR-1 and GSTR-3B?',
  'Can staff use it to see data they shouldn’t?': 'Can staff use AI Copilot to see data they shouldn’t?',
  'Can it chase money, or only record it?': 'Can YAA ERP chase money, or only record it?',
  'What will it cost in the second year?': 'What will YAA ERP cost in the second year?',
  'Should I enter prices with GST or without it?': 'In the GST calculator, do I enter prices with GST or without it?',
  'My old bill says 12% or 28%. Can I still work it out?': 'Can the GST calculator work out an old bill at 12% or 28%?',
  'Does the checker find every typing mistake?': 'Does the GSTIN checker find every typing mistake?',
  'What’s the quickest way to bring it down?': 'What’s the quickest way to bring late payments down?',
};

/** Answers that point at the page they are on, in words for the chat. */
const RETOLD: Record<string, string> = {
  'What does YAA ERP cost?':
    'The first 7 days are free. After that, the price depends on the plan: the suites you use, and how many firms, shops and people there are. Tell us those on the pricing page, and we’ll send you the current plans and prices.',
  'How do I know if a GSTIN is genuine?':
    'Check the format with our free GSTIN checker first. Then open Search Taxpayer on the GST portal and enter the number. It shows the legal name and whether the registration is active.',
};

/** Left out: second answers to the same question, where the fuller one stays, and questions about one box on a page. */
const SKIP = new Set([
  'What does it cost?',
  'Can someone show it to me?',
  'Does it work without internet?',
  'Does it work when the internet doesn’t?',
  'Does it file GST returns?',
  'Does it file my GST returns?',
  'Does YAA ERP file my GST returns?',
  'Does it make e-invoices or e-way bills?',
  'Does it make e-invoices and e-way bills?',
  'Does YAA ERP make e-way bills for deliveries?',
  'Does it read my bank account?',
  'Can YAA ERP make this invoice?',
  'Can I use it with Sale Management?',
  'Can I add this amount to the customer’s bill?',
  'Does it track batch and expiry?',
  'Are my ticks saved?',
  'Is my count saved?',
  'What does it mean if the gap divides by 9?',
]);

const from = (items: Faq[], href: string, more: string): ChatEntry[] => items.map(({ q, a }) => ({ q, a, href, more }));

/** Every answer on the site, once. The first one wins, so what people ask most comes first. */
export const chatAnswers = (): ChatEntry[] => {
  const all = [
    ...OWN,
    ...from(PRICE_FAQS, '/pricing', 'Prices and the trial'),
    ...from(GENERAL_FAQS, '/features', 'See all features'),
    ...QUICK_ANSWERS.map(({ q, a, href, more, words }) => ({ q, a, href, more, also: words.join(' ') })),
    ...MODULES.flatMap((m) => {
      const link = { href: modulePath(m), more: m.name };
      const said = JOBS.find((j) => j.name === m.name && j.href === link.href);
      return [
        { q: `Tell me about ${m.name}`, a: m.answer, also: said?.also, general: true as const, ...link },
        { q: m.howTo.q, a: 'Here are the steps.', steps: m.howTo.steps, ...link },
        ...from(m.faqs, link.href, m.name),
      ];
    }),
    ...from(SUITE_FAQS.sale, SUITES['sale-management'].path, 'Sale Management'),
    ...from(SUITE_FAQS.client, SUITES['client-management'].path, 'Client Management'),
    ...INDUSTRIES.flatMap((i) => [
      {
        q: `Is YAA ERP right for ${i.name.toLowerCase()}?`,
        a: i.answer,
        also: 'business shop good suitable',
        href: `/industries/${i.slug}`,
        more: i.name,
      },
      ...from([...i.faqs, ...TRADE_FAQS[i.slug]], `/industries/${i.slug}`, i.name),
    ]),
    ...from(TRIAL_FAQS, '/trial-plan', 'Seven-day trial plan'),
    ...BUYING.map((b) => ({
      q: b.q,
      a: b.answer,
      also: b.name,
      href: '/buying-guide',
      more: 'Questions to ask first',
    })),
    ...from(BUYING_FAQS, '/buying-guide', 'Questions to ask first'),
    ...from(FEATURE_FAQS, '/features', 'See all features'),
    ...TOOLS.flatMap((t) => [
      {
        q: `Free tool: ${t.name}`,
        a: t.answer,
        also: 'free tool calculate',
        href: toolPath(t.slug),
        more: `Open the ${t.name}`,
      },
      ...from(t.faqs, toolPath(t.slug), t.name),
    ]),
    ...POSTS.flatMap((p) => from(GUIDE_FAQS[p.slug], `/blog/${p.slug}`, 'Read the guide')),
    ...from(INVOICE_FAQS, '/gst-invoice-format', 'GST invoice format'),
    ...from(MESSAGE_FAQS, '/message-templates', 'Message templates'),
    ...from(CHECKLIST_FAQS, '/checklists', 'Checklists'),
    ...from(GLOSSARY_FAQS, '/glossary', 'GST and billing terms'),
    ...GLOSSARY.map(([term, text]) => ({
      q: `What does “${term}” mean?`,
      a: text,
      also: 'meaning mean define',
      href: `/glossary#${termId(term)}`,
      more: 'GST and billing terms',
      general: true as const,
    })),
    ...Object.values(EXPLAINED).map((x) => ({
      q: x.q,
      a: x.a,
      href: x.read[1],
      more: x.read[0],
      general: true as const,
    })),
  ];
  const once: ChatEntry[] = [
    ...new Map(
      all.reverse().map((e) => [ALONE[e.q] ?? e.q, { ...e, q: ALONE[e.q] ?? e.q, a: RETOLD[e.q] ?? e.a }]),
    ).values(),
  ].reverse();
  const found = once
    .filter((e) => !SKIP.has(e.q))
    .map((e) => ({ ...e, also: `${e.also ?? ''} ${ALSO[e.q] ?? ''}`.trim() || undefined }));
  const known = new Set(found.map((e) => e.q));
  for (const q of [...HINTED, ...POPULAR, ...TOPICS.flatMap((t) => t.asks), ...Object.keys(ALSO)])
    if (!known.has(q)) throw new Error(`The chat has no answer to “${q}”`);
  return found;
};
