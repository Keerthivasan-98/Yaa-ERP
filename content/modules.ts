import { REPORT_COUNT } from './reports';

export type Suite = 'sale-management' | 'client-management' | 'platform';

export type Visual =
  | 'bill'
  | 'flow'
  | 'dues'
  | 'stock'
  | 'purchase'
  | 'cash'
  | 'reports'
  | 'revenue'
  | 'levels'
  | 'leads'
  | 'renewals'
  | 'copilot'
  | 'whatsapp';

export interface Faq {
  q: string;
  a: string;
}

export interface ModuleContent {
  suite: Suite;
  slug: string;
  name: string;
  /** Page heading; the part in `marked` sits on the gold block. */
  heading: string;
  marked: string;
  /** Search title, up to about 48 characters (" | YAA ERP" is added). */
  metaTitle: string;
  /** Search description, 120-160 characters. */
  metaDescription: string;
  summary: string;
  /** 40-60 word direct answer shown under the heading. */
  answer: string;
  visual: Visual;
  /** Heading above the four points. */
  benefit: string;
  points: { title: string; text: string }[];
  /** The same job before and after: [without YAA ERP, with YAA ERP]. */
  swaps: [string, string][];
  /** A question people search for, answered in numbered steps. */
  howTo: { q: string; steps: string[] };
  /** Worked example with made-up figures. The last row is highlighted. */
  example: { title: string; rows: [string, string][]; note: string };
  /** Questions to try in AI Copilot. */
  ask?: string[];
  faqs: Faq[];
  related: string[];
}

// Only describe what the app does today. See section 3 of the website brief before adding a claim.
export const SUITES = {
  'sale-management': { name: 'Sale Management', path: '/sale-management', for: 'Traders, retailers and distributors' },
  'client-management': {
    name: 'Client Management',
    path: '/client-management',
    for: 'Agencies, service and subscription businesses',
  },
  platform: { name: 'Both suites', path: '/features', for: 'Every YAA ERP account' },
} as const;

export const MODULES: ModuleContent[] = [
  {
    suite: 'sale-management',
    slug: 'billing-and-invoicing',
    name: 'GST billing',
    visual: 'bill',
    heading: 'You make the sale.',
    marked: 'The GST adds itself up.',
    metaTitle: 'GST Billing Software for Indian Businesses',
    metaDescription:
      'Create GST invoices with CGST, SGST or IGST worked out for you. Split payments, add your logo and signature, then print the bill or save it as a PDF.',
    summary: 'Tax invoices with the right GST split, your logo and your signature.',
    answer:
      'YAA ERP is GST billing software that runs in your browser. It creates tax invoices with CGST and SGST for sales within a state and IGST for sales to another state. Add discounts, shipping and split payments, then print the bill, save it as a PDF, or send its details on WhatsApp.',
    benefit: 'From sale to signed bill, without a calculator',
    points: [
      {
        title: 'The right split, every time',
        text: 'Same state: CGST and SGST. Another state: IGST. Each item keeps its own GST rate, so a mixed bill still adds up.',
      },
      {
        title: 'One bill, many ways to pay',
        text: 'Take part in cash, part on UPI and leave the rest on credit. The unpaid amount goes to the customer’s balance.',
      },
      {
        title: 'A bill that looks like yours',
        text: 'Pick one of ten layouts and eight colours. Your firm’s name, GSTIN, logo and signature print on it.',
      },
      {
        title: 'Numbers in your own style',
        text: 'Set a prefix for each firm and each type of document, and the next number follows.',
      },
    ],
    swaps: [
      [
        'Check the customer’s state, then work out 9% + 9% or 18% on a calculator',
        'Choose intra-state or inter-state, and the tax lines fill in',
      ],
      [
        'Write “₹8,000 UPI, rest later” in the margin of the bill',
        'Record both parts on the invoice, with the balance on the customer’s account',
      ],
      ['Take a photo of the paper bill and send it', 'Download a clean PDF with your logo and signature'],
    ],
    howTo: {
      q: 'How do I create a GST invoice in YAA ERP?',
      steps: [
        'Open Sales Invoice and choose the customer.',
        'Add items. The rate, HSN code and GST rate come from the product.',
        'Check whether the sale is within the state or to another state, and add any discount or shipping.',
        'Enter how it was paid, in one part or several, and save.',
        'Print the invoice, download the PDF or send the details on WhatsApp.',
      ],
    },
    example: {
      title: 'How the tax adds up on a ₹12,980 bill',
      rows: [
        ['4 ceiling fans at ₹2,150', '₹8,600'],
        ['10 LED battens at ₹240', '₹2,400'],
        ['Taxable value', '₹11,000'],
        ['CGST 9% + SGST 9%', '₹990 + ₹990'],
        ['Invoice total', '₹12,980'],
      ],
      note: 'If the same goods went to another state, the bill would show IGST 18% of ₹1,980. The total stays ₹12,980.',
    },
    ask: ['What did we sell today?', 'Which invoices are still unpaid?', 'Show sales by month as a chart'],
    faqs: [
      {
        q: 'Does YAA ERP support both CGST/SGST and IGST?',
        a: 'Yes. Sales within the same state use CGST and SGST. Sales to another state use IGST.',
      },
      {
        q: 'Can one invoice have items with different GST rates?',
        a: 'Yes. Each item carries its own GST rate, and the invoice adds up the tax for each line.',
      },
      {
        q: 'Can a customer pay one invoice in more than one way?',
        a: 'Yes. Split a bill across cash, cheque, online payment and any bank or UPI account you’ve added. What’s left stays on the customer’s balance.',
      },
      {
        q: 'Can I change how my bill looks?',
        a: 'Yes. Under Print Templates in settings, choose a layout and a colour for each type of document. There are ten layouts, including one for A5 paper, and each firm can have its own.',
      },
      {
        q: 'Can I show the customer’s purchase order number on the bill?',
        a: 'Yes. Turn on customer P.O. details in settings to add the P.O. number and date to sales documents.',
      },
      {
        q: 'Does YAA ERP generate e-way bills?',
        a: 'Not today. You can create and print GST invoices, but e-way bills need to be generated on the government portal.',
      },
    ],
    related: ['sales-workflow', 'reports', 'whatsapp-integration'],
  },
  {
    suite: 'sale-management',
    slug: 'sales-workflow',
    name: 'Estimates to invoices',
    visual: 'flow',
    heading: 'Type the order once.',
    marked: 'It becomes the bill.',
    metaTitle: 'Estimate to Invoice and Delivery Challan Software',
    metaDescription:
      'Convert an estimate into a proforma, sales order, delivery challan or GST invoice without retyping. Trace any bill back to the first quote in YAA ERP.',
    summary: 'Turn an estimate into a proforma, order, challan or invoice without retyping.',
    answer:
      'In YAA ERP, an estimate can become a proforma invoice, sales order, delivery challan or tax invoice without entering the items again. You can skip the stages you don’t use. Each document shows which one it came from, so any bill can be traced back to the first quote.',
    benefit: 'Nobody retypes the order',
    points: [
      {
        title: 'Take the short road or the long one',
        text: 'Go straight from estimate to invoice, or stop at a proforma, an order and a challan on the way.',
      },
      {
        title: 'Every bill remembers its quote',
        text: 'When a customer says “that’s not the price you gave me”, open the invoice and see the estimate it came from.',
      },
      {
        title: 'Five deliveries, one bill',
        text: 'Send goods through the week on separate challans, then attach them all to one sale.',
      },
      {
        title: 'Only the documents you use',
        text: 'Never send a proforma? Switch it off in settings and it leaves the menu.',
      },
    ],
    swaps: [
      [
        'Copy twelve items from the estimate into the invoice, and miss one',
        'Choose Convert, and the customer and items come across',
      ],
      ['Search old messages for the price you quoted', 'Open the linked estimate from the invoice'],
      ['Add up a week of challan slips by hand', 'Attach the challans to a single sale'],
    ],
    howTo: {
      q: 'How do I convert an estimate to an invoice?',
      steps: [
        'Open the estimate in Sales Hub.',
        'Choose Convert, then Sale Invoice.',
        'Check the items, quantities and due date. Change anything that’s different.',
        'Save. The estimate is marked as converted and linked to the invoice.',
      ],
    },
    example: {
      title: 'One ₹12,980 order, followed from quote to cash',
      rows: [
        ['Estimate EST-0018', 'Customer asks for a price'],
        ['Sales order SO-0009', 'Customer says yes'],
        ['Delivery challan DC-0014', 'Goods leave the shop'],
        ['Tax invoice INV-0042', '₹12,980 billed'],
        ['Receipt REC-0031', '₹12,980 received'],
      ],
      note: 'The items were typed once, on the estimate.',
    },
    ask: [
      'Show me this month’s sales',
      'Which customers bought the most this month?',
      'How many invoices did we make this week?',
    ],
    faqs: [
      {
        q: 'How do I convert a quotation to an invoice?',
        a: 'Open the estimate, choose Convert, then pick Sale Invoice. The customer and items carry over, and you can edit them before saving.',
      },
      {
        q: 'What is the difference between a proforma invoice and a tax invoice?',
        a: 'A proforma invoice tells the buyer what a sale will cost before it happens. A tax invoice records the actual sale and is used for GST.',
      },
      {
        q: 'Can I bill several delivery challans on one invoice?',
        a: 'Yes. You can attach more than one delivery challan to a single sale.',
      },
      {
        q: 'Do I have to use every stage?',
        a: 'No. You can convert an estimate directly to an invoice and switch off the document types you don’t need.',
      },
    ],
    related: ['billing-and-invoicing', 'inventory', 'customers-and-collections'],
  },
  {
    suite: 'sale-management',
    slug: 'customers-and-collections',
    name: 'Collections',
    visual: 'dues',
    heading: 'A sale isn’t finished',
    marked: 'until it’s paid.',
    metaTitle: 'Payment Collection and Customer Dues Software',
    metaDescription:
      'See who owes you, how much and how late. Track overdue invoices, customer balances, ageing and rep-wise collections alongside your GST billing.',
    summary: 'Customer balances, overdue bills and rep-wise collections in one list.',
    answer:
      'YAA ERP keeps a running balance for every customer and shows which invoices are due today, upcoming or overdue. Record payments against invoices, assign customers to sales representatives, and see how much each one has collected, without keeping a separate spreadsheet.',
    benefit: 'Less chasing, more collecting',
    points: [
      {
        title: 'Start the day with a call list',
        text: 'Filter by due today, overdue or upcoming, and you know who to ring first.',
      },
      {
        title: 'Every rupee has a history',
        text: 'Each customer’s statement shows bills, payments and returns in order, so there’s little left to argue about.',
      },
      {
        title: 'Every due has an owner',
        text: 'Assign customers and invoices to a sales representative, and see what each one brings in.',
      },
      {
        title: 'Part payments keep their place',
        text: 'Record what came in against its bill. It shows as partly paid, and the balance waits for the next receipt.',
      },
    ],
    swaps: [
      ['Ask “has Kumar paid?” across the shop', 'Open the customer and see the balance and payment history'],
      ['Find out a bill is 90 days late when cash runs short', 'Filter by Overdue and catch it in the first week'],
      ['Call reps one by one for the day’s collection', 'Open the rep-wise collection report'],
    ],
    howTo: {
      q: 'How do I follow up overdue payments?',
      steps: [
        'Open Collections and set the due date filter to Overdue.',
        'Pick a customer to see their unpaid invoices and past payments.',
        'Assign the invoice to a sales representative if nobody owns it yet.',
        'When money comes in, choose Collect Payment and enter the amount, method and reference.',
      ],
    },
    example: {
      title: 'What ₹95,000 of dues looks like by age',
      rows: [
        ['Not due yet', '₹40,000'],
        ['1 to 30 days late', '₹32,000'],
        ['31 to 60 days late', '₹15,500'],
        ['More than 60 days late', '₹7,500'],
        ['Call these customers first', '₹55,000 overdue'],
      ],
      note: '“₹95,000 outstanding” tells you little. Sorted by age, it tells you who to call.',
    },
    ask: ['Which customers owe us the most?', 'Who hasn’t paid this month?', 'List invoices more than 30 days overdue'],
    faqs: [
      {
        q: 'Can I see overdue payments by customer?',
        a: 'Yes. Collections shows pending and overdue invoices, and the customer ageing report groups dues by how long they have been outstanding.',
      },
      {
        q: 'Can I track collections by sales representative?',
        a: 'Yes. Customers and invoices can be assigned to a representative, and a report shows what each one has collected.',
      },
      {
        q: 'Can I record a part payment?',
        a: 'Yes. Enter the amount received, and the invoice shows as partially paid with the balance still due.',
      },
      {
        q: 'What is customer ageing?',
        a: 'It is a report that groups unpaid invoices by how long they have been outstanding, so that you can chase the oldest dues first.',
      },
    ],
    related: ['billing-and-invoicing', 'cash-and-bank', 'reports'],
  },
  {
    suite: 'sale-management',
    slug: 'inventory',
    name: 'Inventory',
    visual: 'stock',
    heading: 'Your shelf, counted',
    marked: 'with every bill.',
    metaTitle: 'Inventory Software with Batch and Expiry',
    metaDescription:
      'Track stock by item, batch and expiry date. Get low-stock warnings, keep MRP and wholesale prices, and add your products from an Excel file.',
    summary: 'Stock levels, batches, expiry dates, and MRP and wholesale prices.',
    answer:
      'YAA ERP is inventory software that tracks stock by item and by batch, with manufacturing and expiry dates, MRP and wholesale prices. Purchases add stock and sales reduce it. It warns you when an item runs low, and can stop a sale that would take stock below zero.',
    benefit: 'Stock you can believe',
    points: [
      {
        title: 'Know which batch to sell first',
        text: 'Batch number, manufacturing date and expiry date stay with the stock. Switch them on for the items that need them.',
      },
      {
        title: 'Reorder before the shelf is bare',
        text: 'Set a reorder level for each item, and low stock gets its own list.',
      },
      {
        title: 'One item, several prices',
        text: 'Keep MRP, a wholesale price with its minimum quantity, and a special rate for a regular customer.',
      },
      {
        title: 'Take a photo and AI starts the form',
        text: 'AI suggests a name, description, category and unit from a product photo. You choose what to keep.',
      },
    ],
    swaps: [
      ['Promise 50 pieces, then find 30 in the store room', 'See the available quantity while you bill'],
      [
        'Find expired strips at the back of the shelf',
        'Check expiry dates batch by batch and sell the older batch first',
      ],
      ['Type 800 products one at a time', 'Fill in the Excel template and upload it'],
    ],
    howTo: {
      q: 'How do I add my products in bulk?',
      steps: [
        'Open Products and choose bulk upload.',
        'Download the sample Excel file.',
        'Fill in one row for each item and save it.',
        'Upload the file. YAA ERP shows how many items were created and lists the problem in any row that failed.',
      ],
    },
    example: {
      title: 'Same medicine, two batches',
      rows: [
        ['Batch P118, expires Aug 2027', '240 strips'],
        ['Batch P121, expires Feb 2027', '60 strips'],
        ['Total on the shelf', '300 strips'],
        ['Sell first', 'Batch P121'],
      ],
      note: 'A single “300 in stock” hides the 60 strips that expire six months sooner.',
    },
    ask: [
      'Which items are low on stock?',
      'What sold the most this month?',
      'How much stock do we have of ceiling fans?',
    ],
    faqs: [
      {
        q: 'Does YAA ERP support batch and expiry tracking?',
        a: 'Yes. Items can carry batch numbers, manufacturing dates and expiry dates.',
      },
      {
        q: 'Can I stop staff from selling items that are out of stock?',
        a: 'Yes. A setting stops sales that would take an item’s stock below zero.',
      },
      { q: 'Can I import my product list?', a: 'Yes. Upload products in bulk with an Excel (.xlsx) file.' },
      {
        q: 'Can I add my own fields, such as size or colour?',
        a: 'Yes. Create custom text, number or date fields for items, and choose which ones print on invoices.',
      },
      {
        q: 'Can I record damaged stock?',
        a: 'Yes. Make a stock adjustment with the reason, such as damaged or internal use, and it appears in the stock movement.',
      },
    ],
    related: ['purchases', 'sales-workflow', 'reports'],
  },
  {
    suite: 'sale-management',
    slug: 'purchases',
    name: 'Purchases and expenses',
    visual: 'purchase',
    heading: 'Profit begins',
    marked: 'when you buy.',
    metaTitle: 'Purchase and Expense Management Software',
    metaDescription:
      'Approve purchase requests, record supplier bills and returns, split supplier payments and track expenses by category, so you know what you really spend.',
    summary: 'Requests, bills, returns, supplier payments and expenses.',
    answer:
      'YAA ERP covers buying from start to finish: raise a purchase request, get it approved, record the supplier’s bill, handle returns and pay the supplier. Day-to-day expenses are recorded by category, so profit reports include what you spend as well as what you sell.',
    benefit: 'Every rupee going out, accounted for',
    points: [
      {
        title: 'Nothing is bought without a yes',
        text: 'A request carries its priority and required date, and is approved or rejected with a reason.',
      },
      {
        title: 'Know what you owe, supplier by supplier',
        text: 'Bills, returns and payments update each supplier’s balance.',
      },
      { title: 'Pay the way you really pay', text: 'Split one supplier payment across cash, bank and UPI.' },
      {
        title: 'Small costs stop hiding',
        text: 'Record rent, transport and tea with a photo of the receipt, and see each category’s total.',
      },
    ],
    swaps: [
      [
        'Someone orders by phone, and the bill is a surprise',
        'A request waits for approval before it becomes a purchase',
      ],
      [
        'The supplier says ₹60,000 and your notebook says ₹55,900',
        'Open the supplier statement and go through each entry',
      ],
      ['Expense receipts live in a drawer', 'Attach the receipt to the expense when you record it'],
    ],
    howTo: {
      q: 'How does purchase approval work?',
      steps: [
        'Raise a purchase request with the items, quantity, priority and required date.',
        'The approver opens it and approves it, or rejects it with a reason.',
        'Convert the approved request to a purchase.',
        'Record the payment to the supplier, in full or in parts.',
      ],
    },
    example: {
      title: 'What you owe one supplier',
      rows: [
        ['Copper wire bill, with ₹5,000 shipping', '₹1,59,500'],
        ['Less: 2 damaged rolls returned', '₹3,600'],
        ['Less: paid from bank and UPI', '₹1,00,000'],
        ['Balance to pay', '₹55,900'],
      ],
      note: 'The return reduces what you owe as soon as it’s recorded, so you don’t pay for damaged goods.',
    },
    ask: [
      'How much do we owe our suppliers?',
      'Which supplier did we buy from most?',
      'Show pending supplier payments',
    ],
    faqs: [
      {
        q: 'Can I record a purchase return?',
        a: 'Yes. A purchase return adjusts the supplier’s balance and appears in the purchase return report.',
      },
      {
        q: 'Can purchases go through approval?',
        a: 'Yes. Purchase requests can be approved before they become a purchase bill.',
      },
      {
        q: 'Can I attach a receipt to an expense?',
        a: 'Yes. Upload the bill or receipt with the expense and open it again later.',
      },
      {
        q: 'Are expenses included in profit and loss?',
        a: 'Yes. Expenses you record are part of the profit and loss report.',
      },
    ],
    related: ['inventory', 'cash-and-bank', 'reports'],
  },
  {
    suite: 'sale-management',
    slug: 'cash-and-bank',
    name: 'Cash and bank',
    visual: 'cash',
    heading: 'Know where the money is,',
    marked: 'not just how much.',
    metaTitle: 'Cash and Bank Management for Business',
    metaDescription:
      'Track each bank account, UPI account and your cash in hand. Record deposits, withdrawals and transfers, and see the sale or expense behind each entry.',
    summary: 'Balances and transactions for bank accounts, UPI and cash in hand.',
    answer:
      'YAA ERP keeps the balance of each bank account, UPI account and your cash in hand, and lists the transactions behind it. Payments you record on sales, purchases and expenses show which account they went to, so you can compare the app with your bank statement.',
    benefit: 'One look tells you what’s where',
    points: [
      {
        title: 'A balance for every pocket',
        text: 'Current account, savings, UPI and the shop drawer each have their own balance.',
      },
      {
        title: 'Close the drawer with confidence',
        text: 'Compare the cash in hand on screen with the notes in the drawer before you lock up.',
      },
      {
        title: 'Every entry explains itself',
        text: 'Open a transaction to see the invoice, purchase or expense it came from.',
      },
      {
        title: 'Moving money isn’t earning it',
        text: 'Record deposits, withdrawals and transfers between your own accounts as what they are.',
      },
    ],
    swaps: [
      ['Count the drawer and hope it matches', 'Compare it with a cash balance that updates with every entry'],
      ['See “UPI 4,500” on the bank statement and guess who it was', 'Open the transaction and see the invoice'],
      ['Overwrite a wrong cash entry', 'Reverse it with a reason, so the record stays clear'],
    ],
    howTo: {
      q: 'How do I match cash in hand at the end of the day?',
      steps: [
        'Open Cash In-Hand and note the balance.',
        'Count the drawer.',
        'If they differ, look through the day’s entries for a missing sale or expense.',
        'Add an adjustment with a note, or deposit the extra cash to your bank account.',
      ],
    },
    example: {
      title: 'One day in the cash drawer',
      rows: [
        ['Opening cash', '₹10,000'],
        ['Cash sales', '+ ₹14,200'],
        ['Transport and tea', '− ₹1,800'],
        ['Deposited in the bank', '− ₹15,000'],
        ['Cash that should be in the drawer', '₹7,400'],
      ],
      note: 'If you count ₹7,400, the day is closed. If you don’t, you have one day to check instead of a month.',
    },
    faqs: [
      {
        q: 'Does YAA ERP connect to my bank?',
        a: 'No. Balances come from the payments and adjustments you record in YAA ERP.',
      },
      {
        q: 'Can I track cash separately from bank money?',
        a: 'Yes. Cash in hand has its own balance, transactions and adjustments.',
      },
      {
        q: 'Can I record a transfer between two bank accounts?',
        a: 'Yes. You can record bank-to-bank transfers, cash deposits and withdrawals.',
      },
      { q: 'Can my bank details print on invoices?', a: 'Yes. Choose this when you add the bank account.' },
    ],
    related: ['customers-and-collections', 'purchases', 'reports'],
  },
  {
    suite: 'sale-management',
    slug: 'reports',
    name: 'Reports',
    visual: 'reports',
    heading: 'You already did the work.',
    marked: 'Here are the answers.',
    metaTitle: `${REPORT_COUNT} Business and GST Reports for India`,
    metaDescription: `Profit and loss, day book, stock value, customer ageing, and GSTR-1, GSTR-3B and GSTR-9 summaries. ${REPORT_COUNT} reports to print or export to Excel.`,
    summary: 'Profit, stock, dues, expenses and GST summaries you can export.',
    answer: `YAA ERP includes ${REPORT_COUNT} reports in eight groups: sales, purchases, stock, dues, finance, cash and bank, expenses, and GST. They cover estimated profit and loss, the day book, cash flow, ageing, and GSTR-1, GSTR-3B and GSTR-9 summaries. Download them as Excel, CSV or PDF, or print them.`,
    benefit: 'Figures you can act on',
    points: [
      {
        title: 'Find the bills that made money',
        text: 'See profit by bill, item or customer. The biggest sale isn’t always the best one.',
      },
      {
        title: 'GST month-end, already sorted',
        text: 'GSTR-1, GSTR-3B and GSTR-9 summaries, the GST on your purchases, and sales by HSN code and GST rate.',
      },
      {
        title: 'The whole day on one page',
        text: 'The day book lists the sales, purchases, payments and expenses you recorded that day.',
      },
      { title: 'Your accountant will thank you', text: 'Send an Excel file or a PDF instead of a folder of bills.' },
    ],
    swaps: [
      ['Spend the last weekend of the month adding up bills', 'Open the GST summary and check it'],
      ['Think the biggest customer is the best customer', 'Look at profit by customer'],
      ['Send your accountant 200 photos', 'Send one Excel file'],
    ],
    howTo: {
      q: 'How do I prepare GST figures for my accountant?',
      steps: [
        'Open Reports & Analytics and go to the tax and GST reports.',
        'Pick a report, such as the GSTR-1 or GSTR-3B summary.',
        'Set the month or period.',
        'Check the totals, then download it as Excel, CSV or PDF, or print it.',
        'You or your accountant file the return on the GST portal.',
      ],
    },
    example: {
      title: 'Which bill was better for you?',
      rows: [
        ['Bill A: sold for ₹50,000, cost ₹46,000', '₹4,000 profit'],
        ['Bill B: sold for ₹18,000, cost ₹12,600', '₹5,400 profit'],
        ['Margin on Bill A', '8%'],
        ['Margin on Bill B', '30%'],
        ['Better bill', 'Bill B'],
      ],
      note: 'Bill A looks better in the sales report. The profitability report shows the truth.',
    },
    ask: [
      'How does this month compare with last month?',
      'Show sales by month as a chart',
      'What were our best-selling items?',
    ],
    faqs: [
      {
        q: 'Which GST reports are included?',
        a: 'There are seven: GST by rate, GSTR-1, GSTR-3B and GSTR-9 summaries, the input tax credit on your purchases, an HSN and SAC summary, and the GST on each document.',
      },
      {
        q: 'Does YAA ERP file my GST returns?',
        a: 'No. It prepares the summaries that you or your accountant use to file returns on the GST portal.',
      },
      {
        q: 'Can I export reports to Excel?',
        a: 'Yes. Download a report as an Excel, CSV or PDF file, or print it.',
      },
      {
        q: 'Can I see profit for each bill?',
        a: 'Yes. The profitability report shows what each bill, item or customer earned. Like the profit and loss, it is an estimate based on the costs you record.',
      },
    ],
    related: ['billing-and-invoicing', 'customers-and-collections', 'cash-and-bank'],
  },
  {
    suite: 'sale-management',
    slug: 'multi-firm-and-branches',
    name: 'Firms and branches',
    visual: 'levels',
    heading: 'Add another firm.',
    marked: 'Keep one login.',
    metaTitle: 'Multi-Firm GST Billing and Branch Software',
    metaDescription:
      'Run several firms and branches from one login. Each firm keeps its own GSTIN, logo, signature and bill numbers, and staff see only their own branch.',
    summary: 'Separate GSTINs, logos and numbering, with branch-level access.',
    answer:
      'With YAA ERP you can run several firms from one account. Each has its own GSTIN, address, logo, signature and bill numbering. You can also set up sub-organizations and branches, and limit each user to the level they work in.',
    benefit: 'Separate where it matters, together where it helps',
    points: [
      {
        title: 'Type 15 characters and skip the form',
        text: 'Enter a GSTIN, and the business name, address, state and PIN code fill in from GST records.',
      },
      { title: 'Bills that never get mixed up', text: 'Each firm keeps its own logo, signature and number series.' },
      { title: 'Each branch sees its own day', text: 'Branch admins work within their branch. You see all of them.' },
      {
        title: 'Your main firm comes first',
        text: 'Set a default firm and it’s already selected when you start a bill.',
      },
    ],
    swaps: [
      ['Log out of one firm and into another', 'Pick the firm on the bill'],
      ['Type a new customer’s address from their GST certificate', 'Enter the GSTIN and check what fills in'],
      ['Phone each branch for the day’s figures', 'Open the organization dashboard'],
    ],
    howTo: {
      q: 'How do I add a second firm?',
      steps: [
        'Turn on Multi Firm in general settings.',
        'Open Firms and add a new one.',
        'Enter the GSTIN and verify it. The name, address, state and PIN code fill in.',
        'Upload the logo and signature.',
        'Set the number prefixes for that firm’s documents.',
      ],
    },
    example: {
      title: 'Two firms, one owner',
      rows: [
        ['Sample Traders, Tamil Nadu', 'GSTIN starts with 33'],
        ['Its invoice numbers', 'ST-0042, ST-0043'],
        ['Sample Agencies, Karnataka', 'GSTIN starts with 29'],
        ['Its invoice numbers', 'SA-0007, SA-0008'],
        ['Logins needed', '1'],
      ],
      note: 'The first two digits of a GSTIN are the state code, which makes a wrong state easy to spot.',
    },
    ask: ['Compare sales by branch', 'Which branch sold the most this month?', 'What is outstanding in each branch?'],
    faqs: [
      {
        q: 'Can I manage more than one GSTIN?',
        a: 'Yes. Add each firm with its own GSTIN and choose the firm when you create a document.',
      },
      {
        q: 'Can branch staff see other branches?',
        a: 'Access follows the user’s level. A branch login works within that branch.',
      },
      {
        q: 'What is the difference between a firm and a branch?',
        a: 'A firm is a business identity with its own name, GSTIN and bill numbers. A branch is a place or team within your organization, with its own users and data.',
      },
      {
        q: 'Does GSTIN lookup work for customers and suppliers too?',
        a: 'Yes. You can verify a GSTIN when you add a firm, a customer or a supplier.',
      },
    ],
    related: ['security-and-roles', 'billing-and-invoicing', 'reports'],
  },
  {
    suite: 'client-management',
    slug: 'leads-and-clients',
    name: 'Leads and clients',
    visual: 'leads',
    heading: 'The best lead is the one',
    marked: 'you call back.',
    metaTitle: 'Lead Management and CRM Software for India',
    metaDescription:
      'Keep every enquiry, follow-up and client in one place. Track leads from open to converted, and turn them into clients without typing details again.',
    summary: 'Track leads and follow-ups, then turn a lead into a client.',
    answer:
      'YAA ERP keeps your leads, follow-ups and clients in one place. Update a lead’s status as you talk to them, set the next follow-up, and convert them to a client when they say yes. Their GST details, bills and subscriptions then sit on the same record.',
    benefit: 'Every enquiry gets a next step',
    points: [
      {
        title: 'No enquiry left on read',
        text: 'Every lead has a status and a next follow-up, and staff see theirs on their own dashboard.',
      },
      {
        title: 'From “maybe” to client in one step',
        text: 'Convert the lead, and the details you already have become the client record.',
      },
      {
        title: 'The full story before you call',
        text: 'Contact, GST and PAN details, documents, subscriptions and billing sit together.',
      },
      {
        title: 'Know where enquiries come from',
        text: 'Record the source of each lead and the product they asked about.',
      },
    ],
    swaps: [
      ['Leads spread over notebooks, call logs and chats', 'One list with a status for each lead'],
      ['“I thought you were calling them”', 'Each lead shows whose it is'],
      ['Ask a new client for details they already gave you', 'Convert the lead and carry on'],
    ],
    howTo: {
      q: 'How do I turn a lead into a client?',
      steps: [
        'Add the lead with a name, phone number, source and what they’re interested in.',
        'Update the status as you talk: open, contacted, qualified.',
        'Set the next follow-up after each call.',
        'When they say yes, convert the lead. The client record is ready for a quotation or invoice.',
      ],
    },
    example: {
      title: 'Forty enquiries in a month',
      rows: [
        ['New leads', '40'],
        ['Contacted', '22'],
        ['Qualified', '12'],
        ['Became clients', '8'],
        ['Conversion rate', '20%'],
      ],
      note: 'Eighteen people were never contacted. That’s the first number to fix, before spending more on ads.',
    },
    ask: ['Which leads need a follow-up today?', 'How many leads became clients this month?', 'Show my open leads'],
    faqs: [
      {
        q: 'Who does a lead belong to?',
        a: 'The person who adds it. Staff see their own leads and follow-ups on their dashboard.',
      },
      {
        q: 'What happens when a lead becomes a client?',
        a: 'You convert the lead, and their details move to the client list, ready for quotations and invoices.',
      },
      {
        q: 'Which lead statuses can I use?',
        a: 'A lead moves through statuses such as open, contacted and qualified, and ends as converted to client or lost.',
      },
      {
        q: 'Can I keep documents with a client?',
        a: 'Yes. Attach files to the client record and open them when you need them.',
      },
    ],
    related: ['quotes-and-invoices', 'subscriptions-and-payments', 'ai-copilot'],
  },
  {
    suite: 'client-management',
    slug: 'quotes-and-invoices',
    name: 'Quotes and invoices',
    visual: 'flow',
    heading: 'Send the quote while',
    marked: 'they’re still interested.',
    metaTitle: 'Quotation and Invoice Software for Agencies',
    metaDescription:
      'Duplicate an old quote, change what’s different and send it on WhatsApp or Gmail. Then raise the proforma and GST invoice once the client approves.',
    summary: 'Quotations, proforma invoices and invoices for service work.',
    answer:
      'YAA ERP is quotation and invoice software for service businesses. Create a quotation or duplicate an old one, save it as a PDF, message the client on WhatsApp or Gmail, and move on to a proforma invoice and invoice when the client approves. Payments are recorded against the invoice, with a receipt to download.',
    benefit: 'From “send me a quote” to paid',
    points: [
      {
        title: 'Your last good quote is a template',
        text: 'Duplicate it, change the client and the scope, and send it before the call goes cold.',
      },
      {
        title: 'See where each quote stands',
        text: 'Draft, sent, accepted, declined or expired: you know which ones to chase.',
      },
      {
        title: 'Approval first, tax invoice after',
        text: 'Send a proforma for sign-off or an advance, then convert it to an invoice.',
      },
      {
        title: 'Write where they’ll reply',
        text: 'WhatsApp or Gmail opens with the quotation’s details already typed. Attach the PDF if they want the document.',
      },
    ],
    swaps: [
      [
        'Open last year’s Word file and forget to change the client’s name',
        'Duplicate the quotation and pick the new client',
      ],
      ['“Did they accept it or not?”', 'Check the status on the quotation'],
      ['Type the amount and the last date into every message', 'Open WhatsApp with both filled in'],
    ],
    howTo: {
      q: 'How do I send a quotation to a client?',
      steps: [
        'Create a quotation, or duplicate a similar one.',
        'Choose the client, then edit the items, prices, GST and expiry date.',
        'Download the PDF, or choose Share to open WhatsApp or Gmail with the details typed.',
        'Attach the PDF if they want the document, and send the message.',
        'Update the status when the client replies, then raise the proforma or invoice.',
      ],
    },
    example: {
      title: 'A website project, quoted and billed',
      rows: [
        ['Website design and build', '₹45,000'],
        ['GST at 18%', '₹8,100'],
        ['Quotation total', '₹53,100'],
        ['Advance received on the proforma', '₹20,000'],
        ['Balance due', '₹33,100'],
      ],
      note: 'Show GST on the quotation, and the invoice total won’t surprise anyone.',
    },
    ask: ['What is our revenue this month?', 'Which clients have pending payments?', 'Who are our top clients?'],
    faqs: [
      {
        q: 'Can I reuse an old quotation?',
        a: 'Yes. Duplicate it, change the client or items, and save it as a new quotation.',
      },
      {
        q: 'Can I email a quotation?',
        a: 'Yes. Gmail opens with the quotation’s details already typed. To send the document too, download the PDF and attach it.',
      },
      {
        q: 'Can a quotation have an expiry date?',
        a: 'Yes. Set one so that an old price doesn’t come back months later.',
      },
      {
        q: 'Can I convert a proforma invoice to an invoice?',
        a: 'Yes. Convert it once the client confirms, and the details carry over.',
      },
    ],
    related: ['leads-and-clients', 'subscriptions-and-payments', 'whatsapp-integration'],
  },
  {
    suite: 'client-management',
    slug: 'subscriptions-and-payments',
    name: 'Subscriptions',
    visual: 'renewals',
    heading: 'Winning them once is good.',
    marked: 'Renewing is better.',
    metaTitle: 'Subscription and Renewal Management Software',
    metaDescription:
      'Put clients on monthly, quarterly, half-yearly or yearly plans. Keep the agreed fee and renewal date for each one, and see who is due next.',
    summary: 'Plans, billing cycles, agreed fees, renewals and payments.',
    answer:
      'YAA ERP lets you create plans for your products or services and put clients on them. Choose a billing cycle and enter the fee you agreed. It works out the renewal date, marks subscriptions that are expiring soon, and keeps a list of payments, each with a receipt.',
    benefit: 'Renewals stop being a surprise',
    points: [
      {
        title: 'See the renewal before the client does',
        text: 'Subscriptions that are ending soon are marked, so you can call while there’s still time.',
      },
      {
        title: 'Four billing cycles',
        text: 'Monthly, quarterly, half-yearly or yearly. Set the price once and reuse the plan.',
      },
      {
        title: 'A price you agreed with one client',
        text: 'Keep the agreed fee and your notes on that client’s subscription. The plan stays the same for everyone else.',
      },
      {
        title: 'A receipt for every payment',
        text: 'Payments are listed in one place, each with a receipt to download.',
      },
    ],
    swaps: [
      ['Discover a plan ended last month', 'See “expiring soon” and call this week'],
      ['Count the months to a renewal on a calendar', 'Enter the start date and read the renewal date'],
      ['Keep one spreadsheet for each product', 'Filter subscriptions by product, plan or status'],
    ],
    howTo: {
      q: 'How do I put a client on a subscription?',
      steps: [
        'Create a plan with a price and a billing cycle.',
        'Add a subscription and choose the client and the plan.',
        'Enter the fee you agreed and the start date. The renewal date fills in.',
        'Raise the invoice, record the payment and download the receipt.',
        'When the renewal date comes near, choose Renew.',
      ],
    },
    example: {
      title: 'A yearly plan, with a price of its own',
      rows: [
        ['Yearly plan', '₹24,000'],
        ['Fee agreed with this client', '₹22,000'],
        ['Billing cycle', 'Yearly'],
        ['Starts', '1 January 2027'],
        ['Renews', '1 January 2028'],
      ],
      note: 'The renewal date comes from the start date and the billing cycle. You can change it if you agreed on another day.',
    },
    ask: ['Which subscriptions end this month?', 'Which clients have pending payments?', 'Show revenue by product'],
    faqs: [
      {
        q: 'Can one client pay a different price for the same plan?',
        a: 'Yes. Enter the fee you agreed on that client’s subscription. The plan’s own price doesn’t change.',
      },
      { q: 'Does YAA ERP charge clients automatically?', a: 'Not today. You record payments as you receive them.' },
      { q: 'Which billing cycles are supported?', a: 'Monthly, quarterly, half-yearly and yearly.' },
      {
        q: 'How do I know which clients are due for renewal?',
        a: 'The subscription list shows each renewal date and marks the ones that are expiring soon.',
      },
    ],
    related: ['leads-and-clients', 'quotes-and-invoices', 'reports-and-dashboards'],
  },
  {
    suite: 'client-management',
    slug: 'reports-and-dashboards',
    name: 'Dashboards',
    visual: 'revenue',
    heading: 'One business.',
    marked: 'A view for each job.',
    metaTitle: 'Client Revenue Dashboards and CRM Reports',
    metaDescription:
      'Give owners revenue trends, payment status and top clients, and give staff their own leads and follow-ups. Dashboards by role, with CSV export.',
    summary: 'Revenue, conversion and top clients, with a dashboard for each role.',
    answer:
      'YAA ERP gives each role its own dashboard. Admins see revenue, payment status and top clients. Staff see their own leads and the follow-ups due that day. The analytics page adds revenue trends, revenue by product and lead conversion for the last 30 days, 90 days or year.',
    benefit: 'The right screen for the right person',
    points: [
      {
        title: 'Everyone opens to what matters',
        text: 'An owner logs in to revenue, payment status and top clients. A staff member logs in to today’s calls. Nobody scrolls past someone else’s work.',
      },
      { title: 'Follow the drop-off', text: 'The conversion funnel shows the stage where leads stop moving.' },
      { title: 'Know who pays the bills', text: 'See your top clients and the products that bring in the revenue.' },
      {
        title: 'Change the window',
        text: 'A slow month looks alarming on its own. Switch between 30 days, 90 days and a year to tell a bad patch from a real trend.',
      },
    ],
    swaps: [
      ['Give everyone the same crowded dashboard', 'Each role gets its own'],
      ['“We’re busy” as the monthly report', 'Revenue, collection rate and conversion rate on one page'],
      ['Collect figures from three files for the review', 'Export one CSV'],
    ],
    howTo: {
      q: 'How do I review client revenue each month?',
      steps: [
        'Open Reports & Analytics and choose the last 30 days.',
        'Look at total revenue and the collection rate first.',
        'Check the conversion funnel for the stage that loses the most leads.',
        'Open top clients to see how much depends on one name.',
        'Export the CSV for your records.',
      ],
    },
    example: {
      title: 'Four numbers to look at each month',
      rows: [
        ['Revenue billed', '₹4,00,000'],
        ['Received so far', '₹3,20,000'],
        ['Collection rate', '80%'],
        ['Clients billed', '16'],
        ['Average per client', '₹25,000'],
      ],
      note: 'Revenue can rise while the collection rate falls. Read them together.',
    },
    ask: [
      'Who are our top five clients?',
      'How is revenue this month against last month?',
      'What is our lead conversion rate?',
    ],
    faqs: [
      { q: 'What do staff see when they log in?', a: 'Their own leads, and the follow-ups due that day.' },
      { q: 'Which periods can I compare?', a: 'The last 30 days, 90 days or one year.' },
      {
        q: 'Can staff see company revenue reports?',
        a: 'No. Reports & Analytics is for admins. Staff work from their own dashboard.',
      },
      {
        q: 'What is lead conversion rate?',
        a: 'It is the share of leads that become clients. Eight clients from forty leads is a conversion rate of 20%.',
      },
    ],
    related: ['leads-and-clients', 'subscriptions-and-payments', 'ai-copilot'],
  },
  {
    suite: 'platform',
    slug: 'ai-copilot',
    name: 'AI Copilot',
    visual: 'copilot',
    heading: 'Ask your business a question.',
    marked: 'It answers.',
    metaTitle: 'AI Assistant for Your Business Data',
    metaDescription:
      'Ask about sales, dues or stock in plain words and get answers from your own YAA ERP data. AI Copilot shows every action for approval before it runs.',
    summary: 'Ask about sales, dues or stock, and approve anything before it runs.',
    answer:
      'AI Copilot is the assistant inside YAA ERP. Ask about sales, payments, customers or stock in plain language and it answers from your own data. If you ask it to do something, such as send an email, it shows you the action first and waits for your approval.',
    benefit: 'Quick answers, careful actions',
    points: [
      {
        title: 'Skip the report hunt',
        text: 'Ask “Who hasn’t paid this month?” and get a table, a chart or a short answer.',
      },
      {
        title: 'You always have the last word',
        text: 'Actions and emails appear as a preview. Nothing happens until you confirm.',
      },
      { title: 'It keeps secrets', text: 'Staff only get answers from the data their role can see.' },
      {
        title: 'It picks up where you left off',
        text: 'Go back to earlier conversations and follow longer jobs as they run.',
      },
    ],
    swaps: [
      ['Open three reports to answer one question', 'Ask the question'],
      ['Write the same reminder email ten times', 'Ask for a draft, check the preview and confirm'],
      ['Wait for the one person who knows the system', 'Anyone can ask, within their own access'],
    ],
    howTo: {
      q: 'How do I use AI Copilot?',
      steps: [
        'Tap the bird, and type a question the way you’d ask a colleague.',
        'Read the answer, and check important figures against the report.',
        'Ask for an action, such as emailing a reminder.',
        'Review the preview, then confirm or cancel.',
      ],
    },
    example: {
      title: 'What it does, and where it stops',
      rows: [
        ['“Which items are low on stock?”', 'Answers from your data'],
        ['“Show sales by month”', 'Draws a chart'],
        ['“Email them a reminder”', 'Shows a preview and waits'],
        ['Data outside the user’s role', 'Not shown'],
        ['Who decides', 'You'],
      ],
      note: 'Like any AI, it can make mistakes. Check a figure before you act on it.',
    },
    ask: [
      'What needs my attention today?',
      'Which customers owe us the most?',
      'Which items are low on stock?',
      'How were sales last month?',
    ],
    faqs: [
      {
        q: 'Can AI Copilot change my data without asking?',
        a: 'No. It shows the action and waits for you to confirm.',
      },
      { q: 'Can staff use it to see data they shouldn’t?', a: 'Copilot works within the user’s own access level.' },
      {
        q: 'Can the AI be wrong?',
        a: 'Yes, like any AI assistant. Check important figures against the report before you act on them.',
      },
      {
        q: 'What can I ask AI Copilot?',
        a: 'Ask about sales, payments, dues, customers, suppliers, leads and stock. You can also ask it to prepare actions, such as an email, for your approval.',
      },
    ],
    related: ['reports', 'customers-and-collections', 'security-and-roles'],
  },
  {
    suite: 'platform',
    slug: 'whatsapp-integration',
    name: 'WhatsApp sharing',
    visual: 'whatsapp',
    heading: 'Your customer is on WhatsApp.',
    marked: 'Your message is typed.',
    metaTitle: 'Send Bill and Quote Details on WhatsApp',
    metaDescription:
      'Open WhatsApp from YAA ERP with the bill number, total and balance already typed. For quotations, invoices, receipts, returns and purchase bills.',
    summary: 'Send quotation, bill and payment details on WhatsApp, already typed.',
    answer:
      'YAA ERP opens WhatsApp with a message already typed: the bill number, date, total, amount paid and balance. It works for quotations, invoices, payment receipts, returns and purchase bills. You read it and press send. To send the document itself, download the PDF and attach it in the chat.',
    benefit: 'Nothing to type, nothing to look up',
    points: [
      {
        title: 'The figures are filled in',
        text: 'The bill number, total, amount paid and balance come from the bill. You read the message and press send.',
      },
      {
        title: 'A document, not a photo',
        text: 'Download a clean PDF with your logo, GSTIN and signature, and attach it in the chat.',
      },
      {
        title: 'From the first price to the last payment',
        text: 'Quotations, invoices, receipts and returns each have a message.',
      },
      { title: 'Suppliers too', text: 'Purchase bills, returns and the payments you make work the same way.' },
    ],
    swaps: [
      ['Type the bill number, total and balance by hand', 'Open WhatsApp with all three filled in'],
      ['“Please send that bill again”, three months later', 'Find the invoice and download the PDF again'],
      ['Search your phone for the customer’s number', 'WhatsApp opens on the number you saved with them'],
    ],
    howTo: {
      q: 'How do I send an invoice on WhatsApp?',
      steps: [
        'Open the invoice, or find it in the list.',
        'Choose Share, then WhatsApp. It opens with the bill number, total and balance typed.',
        'Read the message and press send.',
        'If they want the document too, download the PDF and attach it in the chat.',
      ],
    },
    example: {
      title: 'What to share, and when',
      rows: [
        ['They ask for a price', 'Quotation'],
        ['They need approval', 'Proforma invoice'],
        ['You bill the sale', 'Tax invoice'],
        ['Something comes back', 'Sales return'],
        ['They pay', 'Payment receipt'],
      ],
      note: 'By the end, the whole sale is in one chat, and both of you can scroll back to it.',
    },
    faqs: [
      {
        q: 'Can I send invoices on WhatsApp?',
        a: 'Yes. WhatsApp opens with the invoice’s number, total and balance already typed, and you press send. To send the document too, download the PDF and attach it.',
      },
      {
        q: 'Which documents can I share?',
        a: 'Quotations, proforma invoices, invoices, payment receipts, sales returns, purchase bills, purchase returns and payments to suppliers. Sales orders, delivery challans and purchase requests can be printed or saved as a PDF.',
      },
      {
        q: 'Does my customer need YAA ERP to open the bill?',
        a: 'No. They get a normal WhatsApp message, and a normal PDF if you attach one.',
      },
      {
        q: 'Does the PDF show my logo and GSTIN?',
        a: 'Yes. It carries the details saved for your firm, including the logo, GSTIN and signature.',
      },
    ],
    related: ['billing-and-invoicing', 'quotes-and-invoices', 'customers-and-collections'],
  },
  {
    suite: 'platform',
    slug: 'security-and-roles',
    name: 'Roles and activity',
    visual: 'levels',
    heading: 'Trust your team.',
    marked: 'Still lock the drawer.',
    metaTitle: 'User Roles, Permissions and Activity Logs',
    metaDescription:
      'Decide what each person can open in YAA ERP. Set permissions by role, limit access by branch, and check the activity log when something needs explaining.',
    summary: 'Permissions by role, access by branch, and a log of activity.',
    answer:
      'YAA ERP controls access in two ways: by role, which decides the modules a person can use, and by level, which limits them to an organization, sub-organization or branch. Activity logs record what was done, so admins can look back when something needs explaining.',
    benefit: 'Enough access to work, and no more',
    points: [
      { title: 'Give a job, not the keys', text: 'Create a role such as “billing” and choose the modules it can use.' },
      {
        title: 'Four levels, clear limits',
        text: 'Organization, sub-organization, branch and staff each see their own part.',
      },
      { title: 'Less “it wasn’t me”', text: 'Search the activity log by user, action or module.' },
      { title: 'Sign in with a code', text: 'Use email or phone with a password, or a one-time code on your mobile.' },
    ],
    swaps: [
      ['Share one password with the whole shop', 'Give each person a login and a role'],
      ['Hope nobody touches the settings', 'Settings, firms and branches open only for admins'],
      ['Ask around when an entry changes', 'Look it up in the activity log'],
    ],
    howTo: {
      q: 'How do I limit what a staff member can see?',
      steps: [
        'Open Settings, then Permission, and add a role.',
        'Tick what the role may do in each module: add, view, edit, delete or approve.',
        'Open Staff, add the person and give them the role.',
        'Assign them to a branch, so they work only with that branch’s data.',
      ],
    },
    example: {
      title: 'Who sees what',
      rows: [
        ['Owner', 'Every firm and branch'],
        ['Sub-organization admin', 'Their own branches'],
        ['Branch admin', 'Their branch'],
        ['Billing staff', 'The modules you allow'],
        ['Activity log', 'Admins'],
      ],
      note: 'Start with less access. It’s easier to add a permission than to explain why you’re removing one.',
    },
    faqs: [
      {
        q: 'Can I limit what staff can see?',
        a: 'Yes. Give each role access to specific modules and assign staff to a branch.',
      },
      { q: 'Can I see who made a change?', a: 'Activity logs show admins the actions taken in the account.' },
      {
        q: 'Can staff see reports and settings?',
        a: 'Settings, firms and branches are for admins only, and so are the client revenue reports. For the reports in Sale Management, set the permission in the person’s role.',
      },
      { q: 'Can I log in without a password?', a: 'Yes. You can sign in with your mobile number and a one-time code.' },
    ],
    related: ['multi-firm-and-branches', 'ai-copilot', 'reports-and-dashboards'],
  },
];

export const modulePath = (m: ModuleContent) => (m.suite === 'platform' ? `/${m.slug}` : `/${m.suite}/${m.slug}`);

export const findModule = (slug: string) => {
  const m = MODULES.find((x) => x.slug === slug);
  if (!m) throw new Error(`Unknown module: ${slug}`);
  return m;
};

export const modulesOf = (suite: Suite) => MODULES.filter((m) => m.suite === suite);
