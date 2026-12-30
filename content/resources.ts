import type { Faq } from './modules';

// ---------- /resources ----------
/** What a visitor might be annoyed about today, and what to do now, this week and for good. */
export const PROBLEMS: {
  id: string;
  say: string;
  steps: { when: string; text: string; name: string; href: string }[];
}[] = [
  {
    id: 'cash',
    say: 'The drawer is short again',
    steps: [
      {
        when: 'Now',
        text: 'Count it by note and coin, and see where the gap may have come from.',
        name: 'Cash counter',
        href: '/tools/cash-counter',
      },
      {
        when: 'This week',
        text: 'Close the shop in the same order every evening.',
        name: 'Closing checklist',
        href: '/checklists#closing',
      },
      {
        when: 'For good',
        text: 'Have every cash sale and expense add up to one balance you can check.',
        name: 'Cash and bank',
        href: '/sale-management/cash-and-bank',
      },
    ],
  },
  {
    id: 'dues',
    say: 'They keep saying ‘next week’',
    steps: [
      {
        when: 'Now',
        text: 'Send the reminder that fits how late they are.',
        name: 'Payment reminders',
        href: '/message-templates#getting-paid',
      },
      {
        when: 'This week',
        text: 'See what the wait is costing you, then decide who gets credit.',
        name: 'Late payment cost',
        href: '/tools/late-payment-cost',
      },
      {
        when: 'For good',
        text: 'Sort dues by age, and give every customer an owner.',
        name: 'Customers and collections',
        href: '/sale-management/customers-and-collections',
      },
    ],
  },
  {
    id: 'tax',
    say: 'Which GST goes on this bill?',
    steps: [
      {
        when: 'Now',
        text: 'Enter the price, the rate and the buyer’s state.',
        name: 'GST calculator',
        href: '/tools/gst-calculator',
      },
      {
        when: 'This week',
        text: 'Hold your own invoice next to a marked-up one.',
        name: 'GST invoice format',
        href: '/gst-invoice-format',
      },
      {
        when: 'For good',
        text: 'Let the tax lines fill in as you add items.',
        name: 'GST billing',
        href: '/sale-management/billing-and-invoicing',
      },
    ],
  },
  {
    id: 'discount',
    say: 'The customer wants 10% off',
    steps: [
      {
        when: 'Now',
        text: 'See what’s left of your profit before you answer.',
        name: 'Discount calculator',
        href: '/tools/discount-calculator',
      },
      {
        when: 'This week',
        text: 'Have a polite no ready, with something else to offer.',
        name: 'Order messages',
        href: '/message-templates#winning-the-order',
      },
      {
        when: 'For good',
        text: 'Know which items earn and which ones only sell.',
        name: 'Reports',
        href: '/sale-management/reports',
      },
    ],
  },
  {
    id: 'stock',
    say: 'We ran out of it again',
    steps: [
      {
        when: 'Now',
        text: 'Find the stock level at which to order that item.',
        name: 'Reorder calculator',
        href: '/tools/reorder-level',
      },
      {
        when: 'This week',
        text: 'Count one shelf, and trust the number again.',
        name: 'Stock count checklist',
        href: '/checklists#stock-count',
      },
      {
        when: 'For good',
        text: 'Get a low-stock list before a customer tells you.',
        name: 'Inventory',
        href: '/sale-management/inventory',
      },
    ],
  },
  {
    id: 'gstin',
    say: 'Is this GST number right?',
    steps: [
      {
        when: 'Now',
        text: 'Check the state, the PAN and the last character.',
        name: 'GSTIN checker',
        href: '/tools/gstin-checker',
      },
      {
        when: 'This week',
        text: 'Go through eight steps before you give anyone credit.',
        name: 'Credit checklist',
        href: '/checklists#credit',
      },
      {
        when: 'For good',
        text: 'Verify the number while you add the customer.',
        name: 'Customers and collections',
        href: '/sale-management/customers-and-collections',
      },
    ],
  },
];

// ---------- /checklists ----------
export interface Checklist {
  id: string;
  name: string;
  when: string;
  /** The same in two or three words, for the overview. */
  moment: string;
  /** Ticks clear themselves the next day. */
  daily?: boolean;
  steps: { do: string; why: string }[];
  /** How the same job goes in YAA ERP. */
  app: { text: string; name: string; href: string };
}

export const CHECKLISTS: Checklist[] = [
  {
    id: 'opening',
    name: 'Opening the shop',
    when: 'Every morning, before the first customer',
    moment: 'Every morning',
    daily: true,
    steps: [
      { do: 'Count the opening cash', why: 'If you don’t know where you started, you can’t tell what went missing.' },
      { do: 'Check the change: ₹10, ₹20, ₹50 and coins', why: '“No change” loses small sales all morning.' },
      { do: 'Print a test bill and open your UPI app', why: 'Find the problem now, not with six people waiting.' },
      { do: 'Look at what’s running low', why: 'Order it before a customer asks for it.' },
      {
        do: 'Read the list of dues for today',
        why: 'A call before lunch gets a date. A call at closing time gets “tomorrow”.',
      },
      { do: 'Move short-dated packs to the front', why: 'The pack that expires first should be sold first.' },
      {
        do: 'Check what you promised for today',
        why: 'Deliveries and call-backs are easy to forget once the shop fills up.',
      },
      { do: 'Say who’s on the drawer', why: 'One name now means one person to ask tonight.' },
    ],
    app: {
      text: 'Collections marks every bill as upcoming, due today or overdue, so the morning’s calls are already sorted.',
      name: 'See customers and collections',
      href: '/sale-management/customers-and-collections',
    },
  },
  {
    id: 'closing',
    name: 'Closing the shop',
    when: 'Every evening, before the lights go off',
    moment: 'Every evening',
    daily: true,
    steps: [
      { do: 'Bill every sale that’s still on paper', why: 'By tomorrow nobody will remember the price.' },
      {
        do: 'Count the cash before you look at the screen',
        why: 'If you know the answer, you’ll count until you reach it.',
      },
      { do: 'Match UPI and card payments separately', why: 'A UPI sale marked as cash makes the drawer look short.' },
      { do: 'Write down what was taken from the drawer', why: 'Tea, an auto, a courier. All forgotten by morning.' },
      { do: 'Note the gap, even if it’s ₹10', why: 'Small gaps show a pattern only when they’re written down.' },
      { do: 'Send the bills that haven’t gone out', why: 'The customer’s clock starts when the bill arrives.' },
      {
        do: 'Set aside change and put the rest away',
        why: 'Less cash in the shop overnight, and no hunt for coins in the morning.',
      },
      { do: 'Check the fridge, the lights and the lock', why: 'So you don’t drive back to look.' },
    ],
    app: {
      text: 'Cash In-Hand shows the balance your drawer should match, and keeps any adjustment with its note.',
      name: 'See cash and bank',
      href: '/sale-management/cash-and-bank',
    },
  },
  {
    id: 'month-end',
    name: 'Closing the month',
    when: 'In the first days of the new month',
    moment: 'New month',
    steps: [
      {
        do: 'Look for gaps in the invoice numbers',
        why: 'GSTR-1 asks for the first number, the last one and how many were cancelled.',
      },
      {
        do: 'Check the GSTIN on bills to registered buyers',
        why: 'One wrong character, and your buyer’s tax credit goes missing.',
      },
      {
        do: 'Enter every purchase bill and compare with GSTR-2B',
        why: 'You can claim credit only for bills your suppliers have reported.',
      },
      {
        do: 'Match your bank balance with the statement',
        why: 'A payment you missed is a customer you’ll wrongly remind.',
      },
      { do: 'Sort unpaid bills by age', why: 'Ten days late is a phone call. Ninety days late is a problem.' },
      { do: 'List what hasn’t sold in 90 days', why: 'It’s money sitting on a shelf. Decide what to do with it.' },
      { do: 'Look at profit, not only at sales', why: 'A busy month can still lose money.' },
      {
        do: 'Send the summaries to your accountant early',
        why: 'Questions take days, and the due date won’t wait for the answers.',
      },
    ],
    app: {
      text: 'The Tax and GST reports hold GSTR-1, GSTR-3B and HSN summaries to check, export and send.',
      name: 'See reports',
      href: '/sale-management/reports',
    },
  },
  {
    id: 'stock-count',
    name: 'Counting stock',
    when: 'One shelf a week, not the whole shop once a year',
    moment: 'Once a week',
    steps: [
      { do: 'Pick one shelf or one category', why: 'A small count that’s finished beats a big one that’s abandoned.' },
      {
        do: 'Count before opening, or stop selling from it',
        why: 'A sale in the middle of the count spoils the number.',
      },
      { do: 'Count first, then look at the book figure', why: 'People count towards a number they’ve already seen.' },
      { do: 'Let one person count and another write', why: 'Swap places for anything that needs a second look.' },
      { do: 'Check batch and expiry with the box in your hand', why: 'You won’t pick it up again for months.' },
      {
        do: 'Look in the wrong places before you write it off',
        why: 'The next shelf, the back room and the display hide the most stock.',
      },
      {
        do: 'Record the difference with a reason',
        why: 'Damaged, used in the shop, wrong entry or missing. The reason is worth more than the number.',
      },
      { do: 'Write down where you stopped', why: 'Next week’s count starts there.' },
    ],
    app: {
      text: 'Record the difference as a stock adjustment, with a reason such as a physical count or damaged goods.',
      name: 'See inventory',
      href: '/sale-management/inventory',
    },
  },
  {
    id: 'credit',
    name: 'Before you give credit',
    when: 'Before a new customer’s first bill on credit',
    moment: 'New credit customer',
    steps: [
      { do: 'Check the GSTIN and the name on it', why: 'The legal name should match the business that’s asking.' },
      { do: 'Ask two shops that already supply them', why: 'They’ll tell you how long payment really takes.' },
      {
        do: 'Set a limit you could afford to lose',
        why: 'If it never came back, could you still pay your own supplier?',
      },
      { do: 'Agree on a date, not on “next month”', why: '“By the 15th” can be late. “Next month” never is.' },
      { do: 'Start with a small order or an advance', why: 'You learn how they pay while it’s still cheap.' },
      { do: 'Get a signature when the goods arrive', why: 'It ends “we never got it” before it starts.' },
      {
        do: 'Say what happens when a bill is late',
        why: '“New goods wait” is easy to say today and hard to say later.',
      },
      { do: 'Decide who will follow them up', why: 'A customer without an owner doesn’t get a call.' },
    ],
    app: {
      text: 'Each customer can have a credit limit, payment terms and a sales representative of their own.',
      name: 'See customers and collections',
      href: '/sale-management/customers-and-collections',
    },
  },
  {
    id: 'new-software',
    name: 'Moving to new software',
    when: 'Two weeks before you switch',
    moment: 'New software',
    steps: [
      { do: 'Start on the first day of a month', why: 'One month, one system. Nobody has to add up two halves.' },
      { do: 'List your products and remove the duplicates', why: 'Old mistakes move house with you.' },
      { do: 'List what each customer owes', why: 'These are the balances you’ll be asked about in the first week.' },
      { do: 'Count stock and cash on the last evening', why: 'The new books need a true starting point.' },
      {
        do: 'Decide the next invoice number',
        why: 'Numbers can’t repeat within a financial year. A new prefix keeps the two sets apart.',
      },
      { do: 'Make your ten most common bills in it', why: 'If those ten are quick, the rest will be too.' },
      { do: 'Give each person only the screens they need', why: 'Fewer buttons, fewer mistakes, shorter training.' },
      {
        do: 'Keep the old records where you can open them',
        why: 'GST records must be kept for 72 months after that year’s annual return was due.',
      },
    ],
    app: {
      text: 'Products come in from an Excel template and customers from a CSV file. The trial plan takes you through it.',
      name: 'See the seven-day trial plan',
      href: '/trial-plan',
    },
  },
];

export const CHECKLIST_FAQS: Faq[] = [
  {
    q: 'Are my ticks saved?',
    a: 'Yes, in this browser on this device. The opening and closing lists clear themselves the next day. Nothing is sent to us.',
  },
  {
    q: 'Can I print a checklist?',
    a: 'Yes. Open a list and choose Print. You get that list on its own, with a box beside each step.',
  },
  {
    q: 'How often should a small shop count its stock?',
    a: 'Count one shelf or one category every week instead of everything once a year. Each count is small enough to finish before you open, and over the months you get round the whole shop.',
  },
  {
    q: 'How long do I have to keep GST records?',
    a: 'For 72 months from the due date of the annual return for that year. If there’s an appeal or an investigation, keep those records until a year after it ends, if that’s later.',
  },
];

// ---------- /gst-invoice-format ----------
/** The day the rules on this page were last compared with the official text. */
export const INVOICE_CHECKED = '2026-12-24';

/** The parts of a tax invoice under Rule 46 of the CGST Rules, numbered as on the sample bill. */
export const INVOICE_PARTS: { title: string; text: string }[] = [
  {
    title: 'Seller’s name, address and GSTIN',
    text: 'As on your registration certificate. If you’re registered in several states, use the one you’re selling from.',
  },
  {
    title: 'Invoice number',
    text: 'Up to 16 characters: letters, numbers, hyphens and slashes. It can’t repeat within a financial year.',
  },
  { title: 'Date', text: 'The day you issue the bill.' },
  {
    title: 'Buyer’s name, address and GSTIN',
    text: 'The GSTIN is needed when the buyer is registered. A buyer without one must be named, with an address and state, once the taxable value reaches ₹50,000, or below that if they ask.',
  },
  {
    title: 'Place of supply',
    text: 'Write the state on every sale to another state. It’s the reason the bill carries IGST.',
  },
  { title: 'Delivery address', text: 'Needed when the goods go somewhere other than the place of supply.' },
  { title: 'Description', text: 'A stranger should be able to tell what was sold. “Goods as per order” doesn’t say.' },
  {
    title: 'HSN code',
    text: 'Four digits if last year’s turnover was up to ₹5 crore, and six above that. Codes for services start with 99.',
  },
  { title: 'Quantity and unit', text: 'Pieces, kilograms, metres, boxes. Services don’t need it.' },
  { title: 'Total value', text: 'The value before any discount.' },
  { title: 'Taxable value', text: 'What’s left after the discount. GST is charged on this figure.' },
  { title: 'Rate of tax', text: 'CGST and SGST for a sale within the state. IGST for a sale to another state.' },
  { title: 'Amount of tax', text: 'In rupees, for each kind of tax.' },
  {
    title: 'Reverse charge',
    text: 'Say whether the buyer pays the GST instead of you. On most bills the answer is “No”.',
  },
  {
    title: 'Signature',
    text: 'Yours or an authorised person’s, by hand or digital. An electronic invoice issued under the Information Technology Act doesn’t need one.',
  },
  {
    title: 'QR code with IRN',
    text: 'Only if e-invoicing applies to you. The government’s e-invoice system gives you both.',
  },
];

export const NUMBER_SAMPLES: { no: string; why: string; ok: boolean }[] = [
  { no: 'INV-0042', why: 'Short and clear. Fine for one shop.', ok: true },
  { no: 'SLM/26-27/0042', why: 'Branch, year and number. It still fits.', ok: true },
  { no: 'SALEM/2026-27/0042', why: 'The same idea, two characters too long.', ok: false },
  { no: 'INV#0042', why: 'The # sign isn’t allowed. Use a hyphen or a slash.', ok: false },
];

export const INVOICE_FAQS: Faq[] = [
  {
    q: 'How long can a GST invoice number be?',
    a: 'Up to 16 characters, using letters, numbers, hyphens and slashes. You can run more than one series, but a number can’t repeat within the same financial year.',
  },
  {
    q: 'How many HSN digits do I need on a bill?',
    a: 'Four if your turnover in the previous financial year was up to ₹5 crore, and six if it was more. With turnover up to ₹5 crore, you may leave the code off bills to unregistered buyers.',
  },
  {
    q: 'Do I need the buyer’s name on a cash bill?',
    a: 'For an unregistered buyer, you need the name, address and state when the taxable value is ₹50,000 or more, or when the buyer asks for it. For a registered buyer you always need the name, address and GSTIN.',
  },
  {
    q: 'How many copies of a GST invoice should I make?',
    a: 'Three for goods: the original for the buyer, a duplicate for the transporter and a triplicate for you. Two for services: the original for the buyer and a duplicate for you. E-invoices don’t need marked copies.',
  },
  {
    q: 'Can YAA ERP make this invoice?',
    a: 'It makes GST tax invoices with your firm’s details, numbering, HSN codes, tax lines and signature. It doesn’t create e-invoices with an IRN, or e-way bills. During the trial, print one and hold it next to this list.',
  },
];

export const INVOICE_SOURCES: { name: string; href: string }[] = [
  {
    name: 'Rule 46, CGST Rules: what a tax invoice must contain',
    href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html',
  },
  {
    name: 'Rule 48, CGST Rules: copies and e-invoices',
    href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html',
  },
  {
    name: 'Notification 78/2020: number of HSN digits (PDF)',
    href: 'https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf',
  },
];

// ---------- /trial-plan ----------
export interface TrialDay {
  title: string;
  jobs: string[];
  /** The test for the day. */ pass: string;
  name: string;
  href: string;
}

export const TRIAL: { id: 'goods' | 'clients'; name: string; days: TrialDay[] }[] = [
  {
    id: 'goods',
    name: 'I sell goods',
    days: [
      {
        title: 'Put your name on a bill',
        jobs: [
          'Verify your mobile number and fill in the business details. GST, PAN and signature can wait.',
          'Add your logo.',
          'Bill one sale you really made today.',
        ],
        pass: 'The bill looks like yours, and you’d hand it to a customer.',
        name: 'GST billing',
        href: '/sale-management/billing-and-invoicing',
      },
      {
        title: 'Load your best sellers',
        jobs: [
          'Download the Excel template from Products.',
          'Fill in your thirty best sellers, with price, GST rate and minimum stock.',
          'Upload it, and fix any row it lists as failed.',
        ],
        pass: 'Add one of them to a bill, and the price and GST rate fill in.',
        name: 'Inventory',
        href: '/sale-management/inventory',
      },
      {
        title: 'Chase one payment',
        jobs: [
          'Add your five biggest credit customers, with what each one owes today.',
          'Set a credit limit and payment terms for each.',
          'Open one of them and choose Send Reminder.',
        ],
        pass: 'You can tell who owes what without opening a notebook.',
        name: 'Customers and collections',
        href: '/sale-management/customers-and-collections',
      },
      {
        title: 'Buy something',
        jobs: [
          'Add a supplier.',
          'Enter a real purchase bill, with batch and expiry if the goods have them.',
          'Look at the stock before and after.',
        ],
        pass: 'The stock went up by itself, and it matches the shelf.',
        name: 'Purchases',
        href: '/sale-management/purchases',
      },
      {
        title: 'Follow one order to the end',
        jobs: [
          'Make an estimate for a customer who’s waiting for one.',
          'Convert it to an invoice when they agree.',
          'Message the customer about it on WhatsApp.',
        ],
        pass: 'You didn’t type anything twice.',
        name: 'Sales workflow',
        href: '/sale-management/sales-workflow',
      },
      {
        title: 'Bring someone else in',
        jobs: [
          'Add a role with only the modules they need.',
          'Add the staff member and give them that role.',
          'Ask them to make a bill without your help.',
        ],
        pass: 'They managed alone, and they couldn’t open your settings.',
        name: 'Roles and activity',
        href: '/security-and-roles',
      },
      {
        title: 'Ask the hard questions',
        jobs: [
          'Open the GSTR-1 summary, export it and send it to your accountant.',
          'Look at the profit on each bill this week.',
          'Ask AI Copilot, “Who hasn’t paid this month?”',
        ],
        pass: 'Your accountant can use the file, and the answers match what you know.',
        name: 'Reports',
        href: '/sale-management/reports',
      },
    ],
  },
  {
    id: 'clients',
    name: 'I serve clients',
    days: [
      {
        title: 'Send one real quotation',
        jobs: [
          'Verify your mobile number and fill in the business details. GST, PAN and signature can wait.',
          'Add a client who’s waiting for a price.',
          'Create the quotation, download the PDF and send it on WhatsApp.',
        ],
        pass: 'It looks like something you’d be glad to receive.',
        name: 'Quotes and invoices',
        href: '/client-management/quotes-and-invoices',
      },
      {
        title: 'Empty the notebook',
        jobs: [
          'Add every open enquiry as a lead, with its source.',
          'Set each one to open, contacted or qualified.',
          'Set the next follow-up.',
        ],
        pass: 'You know who to call tomorrow morning.',
        name: 'Leads and clients',
        href: '/client-management/leads-and-clients',
      },
      {
        title: 'Turn a yes into a client',
        jobs: ['Pick a lead that has agreed.', 'Convert it to a client.', 'Raise the proforma for the advance.'],
        pass: 'Their details came across, and you didn’t retype them.',
        name: 'Leads and clients',
        href: '/client-management/leads-and-clients',
      },
      {
        title: 'Put one client on a plan',
        jobs: [
          'Create a plan with a price and a billing cycle.',
          'Add a subscription for one client.',
          'Look at its renewal date.',
        ],
        pass: 'You can see which plan ends next.',
        name: 'Subscriptions and payments',
        href: '/client-management/subscriptions-and-payments',
      },
      {
        title: 'Record a payment',
        jobs: [
          'Raise an invoice for work you’ve finished.',
          'Record the payment when it comes in.',
          'Download the receipt and send it.',
        ],
        pass: 'The invoice, the payment and the receipt agree.',
        name: 'Subscriptions and payments',
        href: '/client-management/subscriptions-and-payments',
      },
      {
        title: 'Bring someone else in',
        jobs: [
          'Add a role with only the modules they need.',
          'Add the team member and give them that role.',
          'Ask them to add three leads and follow them up.',
        ],
        pass: 'They worked on their own leads, and saw no more than they should.',
        name: 'Roles and activity',
        href: '/security-and-roles',
      },
      {
        title: 'Look back at the week',
        jobs: [
          'Open Reports & Analytics and check the collection rate.',
          'Find the stage where you lose the most leads.',
          'Ask AI Copilot, “Which leads need a follow-up today?”',
        ],
        pass: 'You learned something you didn’t know on day one.',
        name: 'Reports and dashboards',
        href: '/client-management/reports-and-dashboards',
      },
    ],
  },
];

/** What to have ready before day one. */
export const TRIAL_KIT: [string, string][] = [
  ['Your mobile phone', 'For the one-time code'],
  ['Your logo', 'As an image file'],
  ['Best sellers or services', 'With prices and GST rates'],
  ['Five customers', 'With phone numbers'],
  ['One real sale', 'From today'],
];

export const TRIAL_FAQS: Faq[] = [
  {
    q: 'Do I need my GST number to start the trial?',
    a: 'No. You can add GST, PAN and signature later. You verify your mobile number and give basic business details first.',
  },
  {
    q: 'What happens after seven days?',
    a: 'Without a plan, you can still view your data, but you can’t add or change anything until a paid plan is active.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. YAA ERP runs in your web browser, so you need an internet connection.',
  },
  {
    q: 'Should I use real data or sample data?',
    a: 'Use real data, but not all of it. Thirty products, five customers and one day’s sales will tell you more than any sample.',
  },
];

// ---------- /buying-guide ----------
export interface BuyingQuestion {
  id: string;
  /** Short name for the must-have summary. */ name: string;
  q: string;
  why: string;
  good: string;
  ours: 'yes' | 'part' | 'no';
  answer: string;
}

export const BUYING: BuyingQuestion[] = [
  {
    id: 'trial',
    name: 'a trial with your own data',
    q: 'Can I try it with my own data before I pay?',
    why: 'A demo shows the software on its best day. Yours will be a normal Tuesday.',
    good: 'A free period with your own products and customers, not only a guided tour.',
    ours: 'yes',
    answer: 'Seven days free. Bring products in from Excel and customers from CSV, and bill real sales.',
  },
  {
    id: 'price',
    name: 'prices in writing',
    q: 'What will it cost in the second year?',
    why: 'The first year is often discounted. The renewal is the real price.',
    good: 'Both prices in writing, with GST and a list of what costs extra.',
    ours: 'part',
    answer: 'Our prices aren’t on this site yet. Ask for the first-year and renewal price in the same message.',
  },
  {
    id: 'export',
    name: 'data you can take with you',
    q: 'Can I take my data out again?',
    why: 'The day you want to leave is the wrong day to find out.',
    good: 'Lists and reports you can download yourself, as Excel or CSV, without asking anyone.',
    ours: 'part',
    answer:
      'Reports download as Excel, CSV or PDF, and lists such as products, customers, suppliers and purchases as Excel. There’s no single button that exports everything.',
  },
  {
    id: 'after',
    name: 'access after a plan ends',
    q: 'What can I still open if I stop paying?',
    why: 'GST records have to be kept for years, and one day someone will ask for an old bill.',
    good: 'You can still open and download old records, for a period they put in writing.',
    ours: 'part',
    answer:
      'Without an active plan, you can view your data but not add or change it. Ask us how long that lasts, and get the answer in writing.',
  },
  {
    id: 'returns',
    name: 'GST return filing',
    q: 'Does it file my GST returns?',
    why: 'Some do. Some only prepare the figures. The advertisement rarely says which.',
    good: 'A straight yes or no, with the list of returns it covers.',
    ours: 'no',
    answer: 'It prepares GSTR-1, GSTR-3B and GSTR-9 summaries. You or your accountant file on the GST portal.',
  },
  {
    id: 'einvoice',
    name: 'e-invoices and e-way bills',
    q: 'Does it make e-invoices and e-way bills?',
    why: 'If your turnover has crossed ₹5 crore in any year since 2017-18, bills to registered buyers need an IRN to count as invoices.',
    good: 'It gets the IRN and QR code by itself, without a second website.',
    ours: 'no',
    answer: 'If e-invoicing applies to you, or you need e-way bills every day, choose software that makes them.',
  },
  {
    id: 'offline',
    name: 'working offline',
    q: 'Does it work when the internet doesn’t?',
    why: 'If the software is in the browser, billing stops when the network does.',
    good: 'A clear list of what works offline and what has to wait.',
    ours: 'no',
    answer: 'It runs in the browser and needs a connection. Keep a phone hotspot as your backup.',
  },
  {
    id: 'roles',
    name: 'separate access for staff',
    q: 'Can each person see only their own work?',
    why: 'The counter needs the billing screen. It doesn’t need your profit.',
    good: 'Access set by module, and logins tied to a branch.',
    ours: 'yes',
    answer: 'You choose the modules for each role, and a branch login works inside that branch.',
  },
  {
    id: 'growth',
    name: 'more than one firm or branch',
    q: 'Will it still fit when I open a second shop?',
    why: 'Moving software is harder than opening a branch.',
    good: 'A separate GSTIN, logo and number series for each firm, in one login.',
    ours: 'yes',
    answer: 'Run several firms from one login, each with its own GSTIN, logo and numbering, and add branches.',
  },
  {
    id: 'batch',
    name: 'batch and expiry tracking',
    q: 'Does it track batch and expiry?',
    why: 'With medicine, food and cosmetics, the total quantity hides the problem.',
    good: 'Batch and expiry on the purchase, on the stock and on the sale.',
    ours: 'yes',
    answer: 'Each batch keeps its own quantity, manufacturing date and expiry date.',
  },
  {
    id: 'dues',
    name: 'help with collecting dues',
    q: 'Can it chase money, or only record it?',
    why: 'A bill nobody follows up is a gift.',
    good: 'Dues sorted by age, an owner for each customer, and reminders.',
    ours: 'yes',
    answer:
      'Overdue and ageing lists, customers assigned to reps, and a reminder that opens in WhatsApp with the balance filled in.',
  },
  {
    id: 'ai',
    name: 'an assistant that asks first',
    q: 'What will the AI do without asking me?',
    why: 'An assistant that acts alone can send the wrong message to the right customer.',
    good: 'Nothing. It shows you the action, and you approve it.',
    ours: 'yes',
    answer: 'AI Copilot answers from your own data. Every action waits as a preview until you confirm.',
  },
];

export const BUYING_FAQS: Faq[] = [
  {
    q: 'What should I check first when choosing billing software?',
    a: 'Start with what would stop your business: e-invoices if they apply to you, working offline if your network drops, and getting your data out again. Compare features and price after that.',
  },
  {
    q: 'Is cheaper billing software good enough for a small shop?',
    a: 'Often, yes. If you only need bills and a stock count, a basic app may do. Pay more when you give credit, run branches, or need several people to work without seeing everything.',
  },
  {
    q: 'When is YAA ERP the wrong choice?',
    a: 'When you need GST filing, e-invoices or e-way bills in the same software, or when you often work without internet. It doesn’t do those today.',
  },
];
