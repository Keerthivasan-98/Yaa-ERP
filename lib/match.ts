/** One thing the chat can answer. */
export interface ChatEntry {
  q: string;
  a: string;
  /** Other words people type for it. */ also?: string;
  /** Numbered steps under the answer. */ steps?: string[];
  /** The page that says more, and its name. */ href?: string;
  more?: string;
  /** Gives way when another answer fits about as well: a definition, or what a whole part does. */ general?: true;
}

/** Said in one way by us and in many ways by customers. All the words of a line count as the same word. */
const SAME = [
  'price cost pricing fee fees paisa daam kitna kitne costing expensive',
  'invoice bill billing invoicing',
  'stock inventory',
  'install download setup android iphone ios mobile phone playstore laptop desktop tablet',
  'offline internet network wifi',
  'staff employee user users salesman cashier worker team',
  'due dues overdue outstanding unpaid pending udhaar udhar owe owes',
  'estimate quotation quote',
  'purchase buy buying bought',
  'supplier vendor',
  'firm company companies',
  'branch branches outlet',
  'renewal renew renewals',
  'lead enquiry inquiry enquiries',
  'second another',
  'import upload bulk',
  'demo walkthrough demonstration',
  'support helpline helpdesk',
  'chemist pharmacy medical medicine pharma',
  'filing file filed',
  'reminder remind',
  'delete remove erase',
  'secure security safe safety',
  'expiry expire expired expiring',
  'wholesale wholesaler distributor distribution',
  'retail retailer kirana supermarket grocery',
  'agency agencies',
];

const TOGETHER: [RegExp, string][] = [
  [/what'?s ?app/g, 'whatsapp'],
  [/\be[ -]?way/g, 'eway'],
  [/\be[ -]?invoic(e|es|ing)\b/g, 'einvoice'],
  [/gstr[ -]?(\d)[ -]?(\w)?\b/g, 'gstr$1$2'],
  [/follow[ -]?ups?/g, 'followup'],
  [/how much (does|do|is|will|for|would)|how costly/g, 'price'],
  [/gst (number|no|num)\b/g, 'gstin'],
  [/point of sale/g, 'pos'],
  [/sign[ -]?up|want to buy|ready to buy/g, 'signup'],
  [/(sign|log)[ -]?in\b/g, 'login'],
  [/\bmobile app\b/g, 'install'],
];

/** Words that are in almost every question, so they say nothing about it. */
const COMMON = new Set(
  'a about am an and any are as at be by can could do does erp for from get give has have hello help hey hi how i if in into is it its just know like me my need of on one or our please possible provide should show so software system tell that the their them there these they this to understand us use using want was we what when where which who why will with without would yaa you your yours kya hai ka ki ke mein main aur sir madam'.split(
    ' ',
  ),
);

const stem = (w: string) =>
  w.length < 4
    ? w
    : w
        .replace(/ies$/, 'y')
        .replace(/(ss|us|is)$|s$/, '$1')
        .replace(/(..[a-z])(ing|ed)$/, '$1')
        .replace(/e$/, '');

const GROUP = new Map(SAME.flatMap((line) => line.split(' ').map((w, _, all) => [stem(w), stem(all[0])] as const)));

/** The words of a text that say something, each in its shortest form. */
export const wordsOf = (text: string) => {
  let t = text.toLowerCase().replace(/[’‘]/g, "'");
  for (const [from, to] of TOGETHER) t = t.replace(from, ` ${to} `);
  const words = t
    .replace(/'(s|re|ll|ve|t|d|m)\b/g, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !COMMON.has(w))
    .map(stem);
  return [...new Set(words.map((w) => GROUP.get(w) ?? w))];
};

/** A question without its capitals, signs and spaces, to see whether it was asked word for word. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

type Row = { entry: ChatEntry; title: string[]; best: Set<string>; rest: Set<string> };

export interface ChatIndex {
  rows: Row[];
  /** How much a word says: a word that is in few answers says more. */ weight: Map<string, number>;
}

export const makeIndex = (entries: ChatEntry[]): ChatIndex => {
  const rows = entries.map((entry) => {
    const title = wordsOf(entry.q);
    return {
      entry,
      title,
      best: new Set([...title, ...wordsOf(entry.also ?? '')]),
      rest: new Set(wordsOf(`${entry.a} ${entry.steps?.join(' ') ?? ''}`)),
    };
  });
  const seen = new Map<string, number>();
  for (const r of rows) for (const w of new Set([...r.best, ...r.rest])) seen.set(w, (seen.get(w) ?? 0) + 1);
  return { rows, weight: new Map([...seen].map(([w, n]) => [w, Math.log(1 + rows.length / n)])) };
};

/** Whether one letter was missed, added, changed or swapped with the next. */
const nearly = (a: string, b: string) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i) === b.slice(i + 1) ||
    a.slice(i + 1) === b.slice(i) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
};

/** The word that was probably meant by one that is in no answer. Its first letter must be right. */
const meant = (typed: string, weight: ChatIndex['weight']) => {
  const near = (w: string) => w.length > 3 && w[0] === typed[0] && nearly(w, typed);
  const same = [...GROUP.keys()].find(near);
  return (same && GROUP.get(same)) ?? [...weight.keys()].find(near) ?? typed;
};

/**
 * The answers that fit a question, best first, each with 0 to 1 for how well it fits.
 * A word that is in no answer counts against all of them, so “Does it work with Tally?” is not answered with something else.
 */
export const search = ({ rows, weight }: ChatIndex, typed: string) => {
  const words = wordsOf(typed).map((w) => (weight.has(w) || w.length < 4 ? w : meant(w, weight)));
  const unknown = Math.log(1 + rows.length);
  const heavy = (list: string[]) => list.reduce((sum, w) => sum + (weight.get(w) ?? unknown), 0);
  const all = heavy(words);
  const exact = plain(typed);
  return rows
    .map(({ entry, title, best, rest }) => {
      const inBest = words.filter((w) => best.has(w));
      const inRest = words.filter((w) => !best.has(w) && rest.has(w));
      const covered = (heavy(inBest) + heavy(inRest) * 0.5) / all;
      const titled = heavy(title.filter((w) => words.includes(w))) / (heavy(title) || 1);
      if (plain(entry.q) === exact) return { entry, fit: 2 };
      if (!all) return { entry, fit: 0 };
      const fit = inBest.length ? covered * 0.8 + titled * 0.2 : covered * 0.5;
      return { entry, fit: entry.general ? fit * 0.85 : fit };
    })
    .filter((r) => r.fit > 0.2)
    .sort((a, b) => b.fit - a.fit);
};

/** From here on the best answer is given straight away. */
const SURE = 0.62;

/** From here on an answer is worth offering as “did you mean”. */
const MAYBE = 0.42;

export type Found = { sure: true; entry: ChatEntry; others: string[] } | { sure: false; others: string[] };

/** Up to three questions to offer while someone is still typing. The last word may be half finished. */
export const suggest = (index: ChatIndex, typed: string) => {
  const text = typed.trim().toLowerCase();
  if (text.length < 3) return [];
  const half = /[a-z0-9]{2,}$/.exec(text)?.[0];
  const known = !half || COMMON.has(half) || wordsOf(half).some((w) => index.weight.has(w));
  const full = known ? undefined : [...GROUP.keys(), ...index.weight.keys()].find((w) => w.startsWith(half));
  return search(index, full ? text.slice(0, -half!.length) + full : text)
    .filter((h) => h.fit >= MAYBE && h.fit < 2)
    .slice(0, 3)
    .map((h) => h.entry.q);
};

/** What to say to a question: one answer with two that are close to it, a choice of up to three, or nothing. */
export const findAnswer = (index: ChatIndex, typed: string): Found => {
  const hits = search(index, typed);
  // “What is this software?” has no word that says anything, but it is a question about the whole.
  const top =
    hits[0] ??
    (/\b(yaa|erp|software|system|website)\b/i.test(typed) && !wordsOf(typed).length
      ? { entry: index.rows.find((r) => r.entry.q === 'What is YAA ERP?')!.entry, fit: 1 }
      : undefined);
  const near = hits.filter((h) => h !== top && h.fit >= MAYBE).map((h) => h.entry.q);
  // One word such as “invoice” fits many questions equally well. Then the visitor chooses.
  const vague = !!top && top.fit < 2 && wordsOf(typed).length === 1 && !!hits[2] && hits[2].fit > top.fit - 0.06;
  if (top && top.fit >= SURE && !vague) return { sure: true, entry: top.entry, others: near.slice(0, 2) };
  return { sure: false, others: top && top.fit >= MAYBE ? [top.entry.q, ...near].slice(0, 3) : [] };
};
