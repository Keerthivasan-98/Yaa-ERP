import { SITE } from '@/lib/site';

/**
 * TODO(client): fill in the blanks and have a lawyer read both texts, then set `approved` to true.
 * Until then the pages are open to visitors but hidden from search engines. An empty value leaves its line out.
 */
export const LEGAL = {
  approved: false,
  updated: '2026-12-31',
  /** Registered name of the business behind the software. While it is empty, both texts say “YAA ERP”. */
  company: '',
  /** Full postal address. */
  address: '',
  /** Name of the grievance officer. Indian law asks for a named person. */
  officer: '',
  phone: '',
};

const company = LEGAL.company || SITE.name;

const mail = `[${SITE.email}](mailto:${SITE.email})`;

/** `short` is the section in one line. In `body` a string is a paragraph and an array is a list. Links are written [words](address). */
export interface Clause {
  id: string;
  title: string;
  short: string;
  body: (string | string[])[];
  table?: { head: string[]; rows: string[][] };
}

const contact = [
  `${company}, ${LEGAL.address || 'Rasipuram, Tamil Nadu, India'}`,
  `Email: ${mail}`,
  ...(LEGAL.phone ? [`Phone: ${LEGAL.phone}`] : []),
];

export const PRIVACY_SHORT = [
  'We don’t sell your data, and we show no advertising.',
  'Analytics cookies wait until you press Allow.',
  'Your bills, stock and customers belong to your business.',
  'Ask to see, correct or delete your details, and we’ll answer within 30 days.',
];

export const PRIVACY: Clause[] = [
  {
    id: 'who',
    title: 'Who we are and what this covers',
    short: `${SITE.name} is made in Tamil Nadu, India.`,
    body: [
      `“We” means ${company}. This policy covers this website and the ${SITE.name} software.`,
      `For the details you give us about yourself, we decide how they’re used, and this policy explains it. For the records you keep in ${SITE.name}, such as your customers, staff and suppliers, your business decides. We handle those records only to run the service for you.`,
    ],
  },
  {
    id: 'website',
    title: 'What we collect on this website',
    short: 'Only what you type into a form, and visit statistics if you allow them.',
    body: [
      'You can read every page and use every free tool without giving your name. What you type into the calculators, the look-up boxes, the chat, the message templates and the sample bills stays in your browser and isn’t sent to us.',
    ],
    table: {
      head: ['What', 'Why', 'When'],
      rows: [
        [
          'Name, phone number, email, business name, message, and what you picked above the form',
          'To call or write back to you, and to confirm by email that a demo or trial request arrived',
          'You send the demo, price or contact form',
        ],
        [
          'Pages visited, the parts you reach, what you open or press, device type and rough location, through Google Analytics',
          'To see which pages are useful',
          'You press Allow on the cookie notice',
        ],
        [
          'Ticks on the checklists, the trial plan and the buying guide, and your cookie choice',
          'So they’re still there next time',
          'You use them. They stay in your browser',
        ],
        ['Internet (IP) address', 'To stop repeated or automated sending', 'You send a form'],
      ],
    },
  },
  {
    id: 'software',
    title: 'What we collect in the software',
    short: 'Your sign-up details, and the records you choose to keep.',
    body: [
      [
        '**Sign-up details:** business name, contact person, mobile number, email and address. You can add your GSTIN, PAN, logo and signature.',
        '**Your records:** products, bills, purchases, customers, suppliers, payments, leads, staff and files that you or your team enter.',
        '**Login and activity:** who signed in and what they changed, so you can check it later.',
        '**Plan details:** the plan you chose, its dates and what you paid.',
      ],
      'When you fill in some fields, we look the details up elsewhere. A GSTIN is checked against GST records, and an IFSC code is sent to a public bank-code service to find the branch.',
    ],
  },
  {
    id: 'use',
    title: 'How we use it',
    short: 'To run the service, answer you and meet the law. Nothing else.',
    body: [
      [
        `To set up your account and run ${SITE.name}.`,
        'To answer your questions, and fix problems you report.',
        'To send messages you need, such as login codes, plan reminders and important changes.',
        'To keep accounts secure and prevent misuse.',
        'To keep the records that tax and other laws require.',
      ],
      'We use your details with your consent, to give you what you asked for, or where the law requires it. You can take back your consent at any time. That doesn’t change what was done before.',
    ],
  },
  {
    id: 'copilot',
    title: 'AI Copilot',
    short: 'If you ask Copilot a question, an AI company helps to answer it.',
    body: [
      `AI Copilot works only when you use it. To answer, it sends your question and the business data needed for the answer to our AI provider, which is OpenAI at present. Its servers may be outside India.`,
      'Copilot sees only what your own role can see. It shows you a preview before it changes or sends anything, and waits for you to confirm. Don’t type passwords, card numbers or other secrets into it.',
    ],
  },
  {
    id: 'share',
    title: 'Who else sees it',
    short: 'The companies that help us run the service, and nobody who wants to advertise to you.',
    body: [
      'We don’t sell or rent personal data. We share it only with:',
      [
        '**Service providers** that host the software, deliver messages and forms, answer Copilot questions or measure visits. They may use it only for that work.',
        '**Your own team,** within the roles and branches you set.',
        '**Authorities,** when the law requires it.',
        '**A new owner,** if the business is sold or merged. We’d tell you first.',
      ],
      'When you share a bill on WhatsApp or by email, it goes to that service, and its own privacy policy applies. Some providers may handle data outside India, as Indian law allows.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    short: 'One set for visit statistics, and only if you say yes.',
    body: [
      'On this website, Google Analytics cookies are set only after you press Allow. The site works the same if you say no. There are no advertising cookies.',
      'The software uses a cookie to keep you signed in, and stores choices such as your selected branch in your browser. It can’t work without them.',
    ],
  },
  {
    id: 'keep',
    title: 'How long we keep it',
    short: 'As long as we need it, or as long as the law says.',
    body: [
      [
        '**Enquiries:** until your question is settled and any follow-up is over, or sooner if you ask us to delete them.',
        '**Your account and records:** while your account is open. When a plan ends you can still view your data, but not change it.',
        '**Our bills to you:** for the period tax law sets. GST records must be kept for 72 months from the due date of the annual return.',
      ],
      'Your own business has the same duty to keep GST records, so download what you need before you ask us to delete an account.',
    ],
  },
  {
    id: 'safe',
    title: 'How we protect it',
    short: 'Private connections, limited access, and a record of who did what.',
    body: [
      'The software is reached over an encrypted (HTTPS) connection. Access depends on role and branch, and important actions are logged. Our own staff may open your data only when it’s needed to support you or run the service.',
      'No system is perfectly safe. Use strong passwords, don’t share logins, and remove staff who leave. If a data breach affects you, we’ll tell you and the authorities as the law requires.',
    ],
  },
  {
    id: 'rights',
    title: 'Your rights',
    short: 'It’s your data. Ask, and we’ll answer within 30 days.',
    body: [
      'You can ask us to:',
      [
        'tell you what personal data we hold about you',
        'correct or update it',
        'delete it, unless the law says we must keep it',
        'stop using it where you had given consent',
        'record someone who may act for you if you die or can’t act yourself',
      ],
      `Write to ${mail} from the email or number you gave us, so we know it’s you. If you’re a customer or an employee of a business that uses ${SITE.name}, ask that business first, because it controls those records.`,
    ],
  },
  {
    id: 'children',
    title: 'Children',
    short: `${SITE.name} is for businesses, not for children.`,
    body: [
      'You must be 18 or older to open an account or send us a form. If a child has sent us details, tell us and we’ll delete them.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    short: 'The date at the top always shows the latest version.',
    body: [
      'If we make a change that matters to you, we’ll tell account holders by email or in the software before it starts.',
    ],
  },
  {
    id: 'contact',
    title: 'Questions and complaints',
    short: 'Write to us first. A person will read it.',
    body: [
      ...(LEGAL.officer ? [`Our grievance officer is ${LEGAL.officer}.`] : []),
      contact,
      'Write “Privacy” in the subject. We’ll answer within 30 days. If you’re not satisfied, you may be able to complain to the Data Protection Board of India.',
    ],
  },
];

export const TERMS_SHORT = [
  'Your trial is free for 7 days.',
  'You see the price in writing before you pay.',
  'The data you enter is yours.',
  'You check the figures and file the GST return. The software doesn’t file it for you.',
];

export const TERMS: Clause[] = [
  {
    id: 'agreement',
    title: 'The agreement',
    short: `Using ${SITE.name} means you accept these terms.`,
    body: [
      `These terms are between you and ${company} (“we”). They cover this website and the ${SITE.name} software. If you accept them for a business, you confirm that you’re allowed to do so.`,
      'If we’ve signed a separate agreement or order with you, that document comes first wherever the two differ. Our [privacy policy](/privacy) explains how we handle personal data.',
    ],
  },
  {
    id: 'account',
    title: 'Your account',
    short: 'You look after the logins, and what your team does with them.',
    body: [
      [
        'You must be 18 or older, and give correct business and contact details.',
        'Give each person their own login, and don’t share passwords or login codes.',
        'You choose what each role can see and do. You’re responsible for what your users do in the software.',
        'Tell us quickly if you think someone else has got into your account.',
      ],
    ],
  },
  {
    id: 'trial',
    title: 'The free trial',
    short: 'Seven days free, then you choose.',
    body: [
      'The trial starts when you create your account and lasts 7 days. When it ends without a plan, you can still view your data, but you can’t add or change anything until a plan is active.',
    ],
  },
  {
    id: 'payment',
    title: 'Plans, payment and refunds',
    short: 'You see everything that costs money before you pay it.',
    body: [
      'Before you pay, we’ll give you the price, the GST, the billing period, and the renewal and refund terms in writing. Those details are part of this agreement.',
      [
        'Paid features start once the plan is active.',
        'If a payment is late, the account can become view-only until it’s paid.',
        'If we change a price, the new price applies from your next billing period, and we’ll tell you before it starts.',
      ],
    ],
  },
  {
    id: 'data',
    title: 'Your data',
    short: 'You own it. We use it only to run the service.',
    body: [
      'Everything you enter stays yours. You allow us to store, copy and process it as far as needed to provide and support the service.',
      'You’re responsible for having the right to enter it, including the details of your customers, staff and suppliers, and for telling them where the law requires it. Download the reports and lists you need regularly, because there’s no single button that exports everything.',
    ],
  },
  {
    id: 'gst',
    title: 'GST, tax and your bills',
    short: 'We do the arithmetic. You and your accountant check it.',
    body: [
      `${SITE.name} calculates from what you enter: the GST rate, the HSN code, the customer’s state and the amounts. Check that they’re right before you give a bill to a customer or file a return.`,
      `${SITE.name} prepares GST summaries but doesn’t file returns. It doesn’t make e-invoices or e-way bills. If the law requires those from you, you need another tool for them. Nothing in the software or on this website is tax, legal or accounting advice.`,
    ],
  },
  {
    id: 'copilot',
    title: 'AI Copilot',
    short: 'It can be wrong, so read before you confirm.',
    body: [
      'Copilot’s answers and suggestions are made by an AI system and can contain mistakes. Check important figures against your reports. An action you confirm counts as your own action. Daily limits may apply.',
    ],
  },
  {
    id: 'fair',
    title: 'Fair use',
    short: 'Use it for your business, and don’t harm anyone with it.',
    body: [
      'You may not:',
      [
        'use the service for anything unlawful, including false bills',
        'send spam, or messages to people who haven’t agreed to get them',
        'try to break into, overload or copy the software, or get at another customer’s data',
        'resell the service or give others access to it without our written permission',
      ],
    ],
  },
  {
    id: 'others',
    title: 'Services from other companies',
    short: 'WhatsApp, email and payment services have their own rules.',
    body: [
      'Some features work with services we don’t run, such as WhatsApp and email. Their terms apply when you use them. We can’t promise that they’ll always be available or stay the same.',
    ],
  },
  {
    id: 'uptime',
    title: 'Availability and changes',
    short: 'We work to keep it running, but we can’t promise it never stops.',
    body: [
      `${SITE.name} runs in a web browser and needs an internet connection. It can be unavailable during maintenance or because of a fault, and we’ll give notice of planned work where we can. We may improve, change or remove features. If we remove something important that you’ve paid for, we’ll tell you first.`,
    ],
  },
  {
    id: 'website',
    title: 'This website and its free tools',
    short: 'Helpful, but not a substitute for your accountant.',
    body: [
      'The calculators, checklists, message templates and guides give general help. GST rules and rates change, so check them before you rely on a result. You may use the templates and checklists in your business. The examples and pictures use made-up data.',
    ],
  },
  {
    id: 'ownership',
    title: 'Who owns the software',
    short: 'You get to use it. It stays ours.',
    body: [
      `The software, its design, the ${SITE.name} name and the logo belong to ${company} or its licensors. While your account is active, you may use the software for your own business. If you send us an idea, we may use it without paying for it.`,
    ],
  },
  {
    id: 'ending',
    title: 'Ending the agreement',
    short: 'Leave when you like. Take your data first.',
    body: [
      `You can stop using the service at any time, and ask us to close your account by writing to ${mail}. The refund terms you received before paying apply.`,
      'We may suspend or close an account that breaks these terms, isn’t paid for, or puts others at risk. Except in urgent cases, we’ll tell you first and give you time to put it right.',
    ],
  },
  {
    id: 'liability',
    title: 'Limits on our responsibility',
    short: 'We’re responsible for our service, within limits.',
    body: [
      'As far as the law allows, we provide the service without a guarantee that it will be free of errors or suit every purpose. We aren’t responsible for lost profit, lost business, or tax, interest or penalties that result from wrong entries or late filing.',
      'If we’re liable to you, the total is limited to the fees you paid us in the three months before the claim. Nothing in these terms limits a responsibility that the law doesn’t allow us to limit.',
    ],
  },
  {
    id: 'law',
    title: 'Law and disputes',
    short: 'Talk first. Then Indian law, in Tamil Nadu.',
    body: [
      'Indian law applies. If something goes wrong, write to us and we’ll try to settle it together within 30 days. After that, the courts in Tamil Nadu, India decide.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    short: 'The date at the top always shows the latest version.',
    body: [
      'We’ll tell account holders by email or in the software before an important change starts. If you go on using the service after that date, the new terms apply. If you don’t agree, you can close your account.',
    ],
  },
  { id: 'contact', title: 'Contact', short: 'Ask before you agree, if anything isn’t clear.', body: [contact] },
];
