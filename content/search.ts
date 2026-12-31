// Answers to what people type into Google or ask an AI assistant, for the pages that sell something and for the guides.
// Each answer must make sense when it is quoted alone. Only describe what the app does today.
import type { Faq } from './modules';

export interface Explained {
  /** The question, in the words people search with. */
  q: string;
  /** A direct answer of 40 to 60 words. */
  a: string;
  /** Signs that you need it. */
  need: string;
  /** What to do first. */
  first: string;
  /** Where YAA ERP stops, or what to watch for. */
  limit: string;
  /** Where to read on: [name, address]. */
  read: [string, string];
}

/** By the slug of a module or a trade, or the path of a suite. */
export const EXPLAINED: Record<string, Explained> = {
  'sale-management': {
    q: 'What is billing and inventory software?',
    a: 'Billing and inventory software makes the bill and changes the stock in one step. When you sell, the quantity goes down. When you buy, it goes up. Because both use the same records, it can also show who owes you, what to reorder and what you earned, without a second notebook.',
    need: 'You find out something is sold out when a customer asks for it.',
    first: 'Add your twenty fastest items, then bill one real day with them.',
    limit: 'It isn’t a tax filing service. GST returns are filed on the GST portal.',
    read: ['Questions to ask before you buy', '/buying-guide'],
  },
  'client-management': {
    q: 'What is an ERP with client management?',
    a: 'It’s an ERP that keeps every enquiry, follow-up and client in one place. It also makes the quotation, the GST invoice and the renewal for that client. You see the whole story on one record: how they found you, what they bought, what they paid and when their plan ends.',
    need: 'Your leads are in one app, your bills in another, and renewals in your memory.',
    first: 'Add this week’s open enquiries, and give each one a next step and a date.',
    limit: 'Payments are recorded when they reach you. Clients aren’t charged automatically.',
    read: ['The seven-day plan for service firms', '/trial-plan'],
  },
  'billing-and-invoicing': {
    q: 'What is GST billing software?',
    a: 'GST billing software makes tax invoices and works out the GST on each one. You pick the customer and the items. It adds CGST and SGST for a sale within your state, or IGST for a sale to another state, numbers the bill in order and keeps a copy for your returns.',
    need: 'You work out tax on a calculator, or your bill numbers have gaps.',
    first: 'Add your GSTIN, logo and signature, then make one real bill.',
    limit: 'E-way bills and e-invoices are made on the government portals, not in YAA ERP.',
    read: ['See a GST invoice, part by part', '/gst-invoice-format'],
  },
  'sales-workflow': {
    q: 'What is the order of estimate, proforma, challan and invoice?',
    a: 'The usual order is estimate, proforma invoice, sales order, delivery challan, tax invoice and receipt. The estimate gives a price, the proforma asks for approval or an advance, the challan travels with the goods, and the tax invoice records the sale. Most small sales need only one or two of them.',
    need: 'You type the same items again for the quote, the challan and the bill.',
    first: 'Choose the two or three papers your customers really ask for.',
    limit: 'Only the tax invoice goes in your GST return as a sale.',
    read: ['Which paper to send, and when', '/blog/estimate-vs-proforma-vs-tax-invoice'],
  },
  'customers-and-collections': {
    q: 'How do you keep track of customer dues?',
    a: 'To keep track of customer dues, record every payment against its bill, give each bill a due date, and sort what’s unpaid by age once a week. Call about the oldest first. Software does the sorting for you: each customer has a running balance, and overdue bills move to the top of the list.',
    need: 'You learn that a customer is late only when you need the money.',
    first: 'Enter what each customer owes today, then look at the list every Monday.',
    limit: 'YAA ERP shows who is late. A person still has to make the call.',
    read: ['Five habits that get invoices paid sooner', '/blog/get-paid-on-time'],
  },
  inventory: {
    q: 'What is inventory management software?',
    a: 'Inventory management software keeps count of what you have, where it came from and when to buy more. Purchases add to the count, sales take away from it, and corrections are recorded with a reason. For medicine, food and cosmetics it should also track the batch number and expiry date of each delivery.',
    need: 'Your shelf and your register never show the same number.',
    first: 'Upload your items from Excel, then count one shelf and correct it.',
    limit: 'Software can’t see damage or theft, so keep counting a shelf now and then.',
    read: ['Work out when to reorder', '/tools/reorder-level'],
  },
  purchases: {
    q: 'What is purchase management for a small business?',
    a: 'Purchase management means knowing what you ordered, what arrived, what it cost and what you still owe the supplier. A simple version has four steps: request, approval, bill and payment. Returns come off the supplier’s balance. With expenses recorded beside it, you can see real profit and not only sales.',
    need: 'A supplier asks for money, and you can’t tell whether you’ve paid.',
    first: 'Record this month’s supplier bills, and mark which ones are paid.',
    limit: 'Your purchase records don’t replace GSTR-2B. Compare the two before you claim credit.',
    read: ['The month-end checklist', '/checklists#month-end'],
  },
  'cash-and-bank': {
    q: 'How do you match cash and bank balances every day?',
    a: 'Start with yesterday’s closing cash, add what came in, take away what went out, and count the drawer. The two should agree. Do the same for each bank and UPI account against its statement. Finding a difference on the same day takes minutes. Finding it a month later can take hours.',
    need: 'The drawer is short, and nobody knows since when.',
    first: 'Count your cash tonight, and set that as the opening balance.',
    limit: 'YAA ERP doesn’t connect to your bank. Balances come from what you record.',
    read: ['Count notes and coins', '/tools/cash-counter'],
  },
  reports: {
    q: 'Which reports does a small business need?',
    a: 'Most small businesses need five: daily sales, unpaid bills by age, stock that’s running low, profit and loss for the month, and the GST summary. Look at the first three every week and the last two every month. Other reports help with a particular question, such as which item earns the most.',
    need: 'You know what you sold, but not what you earned.',
    first: 'Open profit and loss for last month, and check that expenses are in it.',
    limit: 'A report is only as good as the entries. It won’t show a sale nobody recorded.',
    read: ['GSTR-1 and GSTR-3B, explained', '/blog/gstr-1-vs-gstr-3b'],
  },
  'multi-firm-and-branches': {
    q: 'Can one software handle two or more GST numbers?',
    a: 'Yes, if it supports several firms. Each firm needs its own GSTIN, address, bill numbers and records, because GST is registered state by state. In YAA ERP, you add each firm under one login and choose the firm when you make a bill. Branch staff see only their own branch.',
    need: 'You log out of one firm to make a bill in another.',
    first: 'Set up the second firm, and check that its bill numbers start correctly.',
    limit: 'Bills made for the wrong firm can’t simply be moved. Choose the firm first.',
    read: ['How to read a GSTIN', '/blog/gstin-format-explained'],
  },
  'leads-and-clients': {
    q: 'What is lead management?',
    a: 'Lead management means writing down every enquiry, giving it to one person and deciding the next step, until the lead buys or says no. It has four parts: where the lead came from, who owns it, what stage it’s at and when to call next. Most lost leads weren’t refused. They were forgotten.',
    need: 'You find an old enquiry in your chats and wonder whether anyone replied.',
    first: 'List every open enquiry, and give each one a date for the next call.',
    limit: 'YAA ERP doesn’t bring in leads by itself. You or your staff add them.',
    read: ['Messages for quotes and follow-ups', '/message-templates'],
  },
  'quotes-and-invoices': {
    q: 'What should a quotation include?',
    a: 'A quotation should include your name and contact details, the client’s name, a number and date, what you’ll do or supply, the quantity and price, GST, the total, what isn’t included, payment terms and a “valid until” date. Clear limits on the work prevent most arguments later.',
    need: 'You rewrite the same proposal in a document every week.',
    first: 'Make one good quotation for your most common job, and duplicate it from then on.',
    limit: 'A quotation isn’t a tax invoice. Send the invoice when the sale happens.',
    read: ['Estimate, proforma or tax invoice', '/blog/estimate-vs-proforma-vs-tax-invoice'],
  },
  'subscriptions-and-payments': {
    q: 'What is subscription management software?',
    a: 'Subscription management software keeps the plan, price, billing cycle and end date of every client who pays you regularly. It tells you which plans end soon, so you can call before they lapse. It’s useful for maintenance contracts, hosting, coaching, memberships and any monthly or yearly service.',
    need: 'A client’s plan ended last month, and you noticed today.',
    first: 'Enter every running plan with its end date, and sort by the nearest.',
    limit: 'YAA ERP doesn’t take payments from clients automatically. You record them.',
    read: ['Messages for renewals', '/message-templates'],
  },
  'reports-and-dashboards': {
    q: 'What should a service business measure?',
    a: 'Five numbers tell a service business most of what it needs: revenue this month, how much of it has been collected, how many leads became clients, which clients bring the most work, and which plans end soon. Compare each one with the last period. The direction matters more than the exact figure.',
    need: 'You feel busy, but can’t say whether this quarter is better than the last.',
    first: 'Write down this month’s revenue and what has been collected, then compare again next month.',
    limit: 'The dashboards compare 30 days, 90 days or one year, not custom periods.',
    read: ['Plan a seven-day trial', '/trial-plan'],
  },
  'ai-copilot': {
    q: 'What can an AI assistant do in business software?',
    a: 'An AI assistant in business software lets you ask for a figure in plain words and not search through menus. Ask who hasn’t paid or what’s running low, and it looks in your own records. Some assistants can also prepare an email or an entry. A careful one shows it to you before anything changes.',
    need: 'You ask your staff for figures that are already in the system.',
    first: 'Ask it something you already know, and see whether the answer is right.',
    limit: 'AI can make mistakes. Check important figures against the report.',
    read: ['What to ask any software company', '/buying-guide'],
  },
  'whatsapp-integration': {
    q: 'How do you send a GST bill on WhatsApp?',
    a: 'Make the invoice, save it as a PDF and send the PDF to the customer’s WhatsApp number. A PDF is better than a photo: it’s easy to read, it prints clearly, and it keeps your GSTIN and signature in place. YAA ERP can also open WhatsApp with the bill’s number, total and balance typed.',
    need: 'You photograph paper bills and send the picture.',
    first: 'Send yourself one invoice, and open it on your phone.',
    limit: 'You attach the PDF and press send. YAA ERP doesn’t message your customers by itself.',
    read: ['Twelve messages to copy', '/message-templates'],
  },
  'security-and-roles': {
    q: 'What is role-based access in billing software?',
    a: 'Role-based access means each person sees only what their job needs. You create a role, such as billing or stock, choose what it can open, and give it to staff. When someone changes jobs, you change the role and not a long list of settings. An activity log shows who did what.',
    need: 'Everyone in the shop uses the same password.',
    first: 'Give each person their own login before you decide on roles.',
    limit: 'Roles don’t help if people share logins. The log then shows the wrong name.',
    read: ['Checklist for changing software', '/checklists'],
  },
  retail: {
    q: 'Which billing software is best for a small shop?',
    a: 'The best billing software for a small shop is the one your counter staff can use when there’s a queue. Look for GST bills, MRP and discounts, cash and UPI on one bill, live stock, low-stock warnings and a cash check at closing. Try it with one real day’s sales before you pay.',
    need: 'You guess what’s in stock, and count the drawer twice.',
    first: 'Bill twenty real items during a free trial, and time yourself.',
    limit: 'YAA ERP needs internet. If your line drops every day, choose software that works offline.',
    read: ['Twelve questions to ask first', '/buying-guide'],
  },
  'wholesale-distribution': {
    q: 'What does distribution billing software need?',
    a: 'Distribution billing software needs four things a shop’s billing app may not have: a price for each customer, delivery challans that turn into one bill, credit balances sorted by age, and collections by sales rep. Stock and GST bills are the starting point. Credit is where distributors lose money.',
    need: 'Your reps know what customers owe, but you don’t.',
    first: 'Enter the rates and dues of your ten biggest customers.',
    limit: 'E-way bills have to be made on the government portal.',
    read: ['Delivery challans, explained', '/blog/delivery-challan-explained'],
  },
  pharmacy: {
    q: 'What should pharmacy billing software do?',
    a: 'Pharmacy billing software should record the batch number and expiry date of every delivery, let you choose the batch when you bill, keep MRP beside the selling price, make GST bills and record returns to suppliers. Batch tracking matters most, because two boxes of the same medicine can expire months apart.',
    need: 'You find expired strips at the back of the shelf.',
    first: 'Enter batch and expiry for your next delivery, not for the whole shop at once.',
    limit: 'YAA ERP doesn’t check prescriptions or keep drug licence registers.',
    read: ['Batch and expiry tracking', '/blog/batch-and-expiry-tracking'],
  },
  'agencies-services': {
    q: 'Do small agencies need an ERP?',
    a: 'A small agency needs an ERP when enquiries, quotations and renewals no longer fit in one person’s head. That often happens with a second salesperson or around twenty regular clients. Before that, a spreadsheet can do. Choose an ERP that also makes GST invoices, so client details aren’t typed twice.',
    need: 'Two people called the same lead, or nobody did.',
    first: 'Put every open lead in one list, with an owner and a next date.',
    limit: 'YAA ERP follows leads, bills and renewals. It isn’t a project or timesheet tool.',
    read: ['Compare types of software', '/why-yaa-erp'],
  },
};

/** More questions for each trade, after the ones in INDUSTRIES. */
export const TRADE_FAQS: Record<string, Faq[]> = {
  retail: [
    {
      q: 'Can I start with only my fast-selling items?',
      a: 'Yes. Add the items you sell most, start billing, and add the others as you sell them. You can also upload a longer list from Excel.',
    },
    {
      q: 'Can I use YAA ERP on the computer I already have?',
      a: 'Yes, if it has a modern web browser and an internet connection. There is nothing to install.',
    },
  ],
  'wholesale-distribution': [
    {
      q: 'Can I see which customers are over 60 days late?',
      a: 'Yes. The customer ageing report groups unpaid bills by how long they have been outstanding.',
    },
    {
      q: 'Does YAA ERP make e-way bills for deliveries?',
      a: 'No. You can make the delivery challan and the invoice in YAA ERP, and then make the e-way bill on the government portal.',
    },
  ],
  pharmacy: [
    {
      q: 'Can I choose which batch to sell?',
      a: 'Yes. Choose the batch when you make the bill, so the one that expires first can go first.',
    },
    {
      q: 'Can YAA ERP stop a sale when stock is zero?',
      a: 'Yes. A setting stops sales that would take an item’s stock below zero.',
    },
  ],
  'agencies-services': [
    {
      q: 'Can a freelancer use YAA ERP?',
      a: 'Yes. One person can use Client Management for enquiries, quotations, invoices and renewals, and add staff later.',
    },
    {
      q: 'Does YAA ERP track projects or working hours?',
      a: 'No. It follows leads, quotations, invoices, payments and subscriptions. Use a separate tool for project plans and timesheets.',
    },
  ],
};

export const FEATURE_FAQS: Faq[] = [
  {
    q: 'What does ERP software do for a small business?',
    a: 'ERP software keeps billing, stock, purchases, money and customers in one set of records. You enter a sale once, and the stock, the customer’s balance and the reports change with it. For a small business, that mainly means less typing and fewer figures that disagree.',
  },
  {
    q: 'What is the difference between ERP and billing software?',
    a: 'Billing software makes invoices and often tracks stock. ERP software also covers purchases, expenses, collections, staff access and reports, and may include leads and clients. If your only problem is making a GST bill, billing software may be enough.',
  },
  {
    q: 'Which features should I start with?',
    a: 'Start with the three that cause the most trouble today. For a shop, that’s often billing, stock and cash. For a distributor, it’s orders, collections and stock. For an agency, it’s leads, quotations and subscriptions. Add the others when those work.',
  },
  {
    q: 'Do I pay for features I don’t use?',
    a: 'The price depends on the plan you choose, and you can use Sale Management, Client Management or both. Tell us what you need, and we’ll send you the current plans and prices.',
  },
];

export const GLOSSARY_FAQS: Faq[] = [
  {
    q: 'Is a GST number the same as a GSTIN?',
    a: 'Yes. People say “GST number”, and the official name is GSTIN: Goods and Services Tax Identification Number. It has 15 characters.',
  },
  {
    q: 'What is the full form of CGST, SGST and IGST?',
    a: 'CGST is Central Goods and Services Tax, SGST is State Goods and Services Tax, and IGST is Integrated Goods and Services Tax. CGST and SGST go together on a sale within a state. IGST is for a sale to another state.',
  },
  {
    q: 'What is the full form of HSN and SAC?',
    a: 'HSN is Harmonized System of Nomenclature, a code for goods. SAC is Services Accounting Code, a code for services.',
  },
  {
    q: 'What does input tax credit mean in simple words?',
    a: 'It means that the GST you paid on purchases is taken off the GST you collected on sales. If you collected ₹10,000 and paid ₹6,000 on eligible purchases, you pay ₹4,000.',
  },
];

/** The questions people ask after reading a guide. By slug. */
export const GUIDE_FAQS: Record<string, Faq[]> = {
  'estimate-vs-proforma-vs-tax-invoice': [
    {
      q: 'Can my customer claim input tax credit on a proforma invoice?',
      a: 'No. A buyer needs a tax invoice, or another document that the GST rules accept, to claim input tax credit. A proforma invoice isn’t one.',
    },
    {
      q: 'Do I pay GST on an advance?',
      a: 'For goods, most regular taxpayers don’t pay GST on the advance. The tax falls due with the invoice. For services, GST is due when the advance arrives, and you give the customer a receipt voucher.',
    },
    {
      q: 'Is a quotation the same as an estimate?',
      a: 'In daily use, often yes. Strictly, a quotation is a price you’ll stand by until its last date, while an estimate is your best guess and can change.',
    },
  ],
  'cgst-sgst-or-igst': [
    {
      q: 'Can one invoice have both CGST/SGST and IGST?',
      a: 'Not for the same supply. A sale is either within a state, with CGST and SGST, or between states, with IGST.',
    },
    {
      q: 'What if I charged CGST and SGST when it should have been IGST?',
      a: 'The law lets you pay the correct tax and claim a refund of the wrong one, and there are time limits. Talk to your accountant before you correct it, because the right steps depend on what has been filed.',
    },
    {
      q: 'Is IGST higher than CGST plus SGST?',
      a: 'No. IGST is the same as the two added together. At an 18% rate, it’s 18% IGST, or 9% CGST plus 9% SGST.',
    },
  ],
  'get-paid-on-time': [
    {
      q: 'How often should I remind a customer about a payment?',
      a: 'A good pattern is one message two days before the due date, one on the day, and then one a week. After the second reminder, call. A call gets an answer, and a message can be left unread.',
    },
    {
      q: 'Can I charge interest on a late payment?',
      a: 'You can if the customer agreed to it, so put it in your terms and on the invoice. Registered micro and small enterprises also have a legal right to interest on late payments under the MSMED Act. Ask your accountant whether it covers you.',
    },
    {
      q: 'What is a normal credit period?',
      a: 'It depends on the trade, and 15 to 45 days is common. When a buyer owes a registered micro or small enterprise, the MSMED Act limits an agreed period to 45 days.',
    },
  ],
  'gstr-1-vs-gstr-3b': [
    {
      q: 'Which is filed first, GSTR-1 or GSTR-3B?',
      a: 'GSTR-1 comes first. It lists your sales, and GSTR-3B then summarises the tax for the same period.',
    },
    {
      q: 'Do I file a return if I had no sales?',
      a: 'Yes, as a regular taxpayer you file a nil return even when there were no sales. Late fees can apply if you don’t.',
    },
    {
      q: 'Does billing software file these returns?',
      a: 'Some does. YAA ERP doesn’t: it prepares the GSTR-1 and GSTR-3B summaries, and you or your accountant file them on the GST portal.',
    },
  ],
  'gstin-format-explained': [
    {
      q: 'Can I find a PAN from a GSTIN?',
      a: 'Yes. The third to the twelfth characters of a GSTIN are the PAN of the business.',
    },
    {
      q: 'How do I check whether a GSTIN is active?',
      a: 'Search for it on the GST portal, under Search Taxpayer. It shows the legal name and the status of the registration. A checker that only reads the format can’t tell you this.',
    },
    {
      q: 'Can two businesses have the same GSTIN?',
      a: 'No. Each GSTIN belongs to one registration. A business with registrations in several states has a different GSTIN in each.',
    },
  ],
  'delivery-challan-explained': [
    {
      q: 'Is a delivery challan proof of sale?',
      a: 'No. It shows that goods were sent. The tax invoice records the sale.',
    },
    {
      q: 'Does a delivery challan need its own number?',
      a: 'Yes. Challans are numbered in order, in one or more series, just as invoices are.',
    },
    {
      q: 'What is the difference between a delivery challan and an invoice?',
      a: 'A challan says what is being moved. An invoice says what was sold and how much is to be paid, and it goes in your GST return.',
    },
  ],
  'batch-and-expiry-tracking': [
    {
      q: 'What is the difference between FIFO and FEFO?',
      a: 'FIFO sells the stock that arrived first. FEFO sells the stock that expires first. For medicine, food and cosmetics, use FEFO.',
    },
    {
      q: 'Which businesses need batch tracking?',
      a: 'Any that sell goods with an expiry date or goods that may be recalled: pharmacies, medical suppliers, food and dairy sellers, cosmetics shops and dealers in farm chemicals.',
    },
    {
      q: 'What do I do with expired stock?',
      a: 'Take it off the shelf, record it as a stock adjustment, and ask the supplier whether it can be returned. GST credit on goods you write off has its own rules, so ask your accountant.',
    },
  ],
};
