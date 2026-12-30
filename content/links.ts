// What one part hands to the next. Shown under “Goes well with” on every module and industry page.
/** From the slug of a module or an industry, to three modules: what they get, or what they are for. */
export const LINKS: Record<string, [slug: string, why: string][]> = {
  'billing-and-invoicing': [
    ['sales-workflow', 'An estimate they said yes to becomes this bill, items and all.'],
    ['reports', 'Every bill you save is already in the sales report and the GST summary.'],
    ['whatsapp-integration', 'WhatsApp opens from the bill, with the total and balance typed.'],
  ],
  'sales-workflow': [
    ['billing-and-invoicing', 'The last step of every order is a GST bill with the items filled in.'],
    ['inventory', 'When the order becomes a bill, its items leave your stock.'],
    ['customers-and-collections', 'Whatever isn’t paid on the bill waits in the collections list.'],
  ],
  'customers-and-collections': [
    ['billing-and-invoicing', 'Each bill you sell on credit arrives here with its due date.'],
    ['cash-and-bank', 'Money you collect lands in the account or the drawer you choose.'],
    ['reports', 'Ageing, party statements and collections by rep come from these entries.'],
  ],
  inventory: [
    ['purchases', 'Goods you buy go on the shelf with their batch and expiry date.'],
    ['sales-workflow', 'Every order you bill takes its pieces off the shelf.'],
    ['reports', 'See stock value and low stock on one page, ready to print.'],
  ],
  purchases: [
    ['inventory', 'A purchase bill adds its items to your stock.'],
    ['cash-and-bank', 'Supplier payments and expenses come out of the account you choose.'],
    ['reports', 'What you bought gives the GST summary its input tax credit.'],
  ],
  'cash-and-bank': [
    ['customers-and-collections', 'When a customer pays, this balance goes up and their dues come down.'],
    ['purchases', 'Money going out leads back to the supplier bill or the expense.'],
    ['reports', 'The day book is these entries, one day to a page.'],
  ],
  reports: [
    ['billing-and-invoicing', 'Sales and GST figures come from the bills you’ve already made.'],
    ['customers-and-collections', 'Spot a late payer in a report, then open their account and collect.'],
    ['cash-and-bank', 'Check a report against the balances you can see and count.'],
  ],
  'multi-firm-and-branches': [
    ['security-and-roles', 'Give each branch its own admin and staff, with the access they need.'],
    ['billing-and-invoicing', 'Pick the firm on the bill. Its GSTIN, logo and numbers follow.'],
    ['reports', 'Compare the branches, or look at one firm on its own.'],
  ],
  'leads-and-clients': [
    ['quotes-and-invoices', 'When a lead says yes, their details are ready for the quotation.'],
    ['subscriptions-and-payments', 'A new client can go straight on a monthly or yearly plan.'],
    ['ai-copilot', 'Ask who needs a call today, and get the list.'],
  ],
  'quotes-and-invoices': [
    ['leads-and-clients', 'Pick the client, and their GSTIN and address come along.'],
    ['subscriptions-and-payments', 'When the project ends, keep the client on a plan.'],
    ['whatsapp-integration', 'Message them the amount while they’re still on the phone.'],
  ],
  'subscriptions-and-payments': [
    ['leads-and-clients', 'Open a client to see their plan, payments and end date together.'],
    ['quotes-and-invoices', 'Work outside the plan gets its own quotation.'],
    ['reports-and-dashboards', 'Every payment you record counts towards the collection rate.'],
  ],
  'reports-and-dashboards': [
    ['leads-and-clients', 'The funnel counts the leads your team updates each day.'],
    ['subscriptions-and-payments', 'Revenue by product starts with the plans your clients are on.'],
    ['ai-copilot', 'Ask for the same figures in one sentence.'],
  ],
  'ai-copilot': [
    ['reports', 'Check any answer against the full report.'],
    ['customers-and-collections', 'Ask who’s late, then open their account.'],
    ['security-and-roles', 'What a person can ask depends on what their role can see.'],
  ],
  'whatsapp-integration': [
    ['billing-and-invoicing', 'Send the bill’s details as soon as it’s saved.'],
    ['quotes-and-invoices', 'Message them about the quotation, then mark it accepted when they reply.'],
    ['customers-and-collections', 'Confirm the payment the moment a customer pays.'],
  ],
  'security-and-roles': [
    ['multi-firm-and-branches', 'Access follows the branch, so each one keeps to its own work.'],
    ['ai-copilot', 'Copilot follows the same roles. It won’t tell staff what their screens don’t.'],
    ['reports-and-dashboards', 'Each role opens its own dashboard.'],
  ],
  retail: [
    ['billing-and-invoicing', 'At the counter. Bill it, take cash or UPI, and print it.'],
    ['inventory', 'On the shelf. Every bill takes its items off the count.'],
    ['cash-and-bank', 'At closing time. Compare the drawer with the screen and lock up.'],
  ],
  'wholesale-distribution': [
    ['sales-workflow', 'In the office. Orders and challans become one bill.'],
    ['customers-and-collections', 'On the route. Reps know whose money is late.'],
    ['inventory', 'In the godown. See what’s free before you promise it.'],
  ],
  pharmacy: [
    ['inventory', 'On the rack. Every batch keeps its own expiry date.'],
    ['purchases', 'At the back door. Record what came in and what went back.'],
    ['billing-and-invoicing', 'At the counter. Choose the batch, show the MRP, print the bill.'],
  ],
  'agencies-services': [
    ['leads-and-clients', 'Before they sign. Every enquiry has a status and a next step.'],
    ['quotes-and-invoices', 'When they say yes. Quotation, proforma, then the invoice.'],
    ['subscriptions-and-payments', 'After they sign. Plans, renewals and receipts.'],
  ],
};
