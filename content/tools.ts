import type { Faq } from './modules';

/** A free calculator and the page around it. The sums are in lib/calc.ts, the forms in components/tools/. */
export interface Tool {
  slug:
    'gst-calculator' | 'gstin-checker' | 'cash-counter' | 'discount-calculator' | 'reorder-level' | 'late-payment-cost';
  name: string;
  heading: string;
  marked: string;
  /** Search title, up to about 48 characters (" | YAA ERP" is added). */
  metaTitle: string;
  /** Search description, 120-160 characters. */
  metaDescription: string;
  summary: string;
  /** Shown on the tool’s card: [what goes in, what comes out]. */
  sample: [string, string];
  /** 40-60 word direct answer shown under the heading. */
  answer: string;
  /** The rule behind the tool: [name, sum]. */
  rule: { title: string; lines: [string, string][] };
  /** Worked example with made-up figures. The last row is highlighted. */
  example: { title: string; rows: [string, string][]; note: string };
  /** The mistake people make, and what is right. */
  /** Two boxes: the wrong way and the right way. With `fact` they are what it feels like and what it is, without a cross and a tick. */
  trap: { title: string; text: string; wrong: [string, string]; right: [string, string]; fact?: true };
  tips: { title: string; items: { title: string; text: string }[] };
  faqs: Faq[];
  /** A guide in content/pages.ts, a module in content/modules.ts and the next tool to try. */
  guide: string;
  module: string;
  next: Tool['slug'];
}

export const TOOLS: Tool[] = [
  {
    slug: 'gst-calculator',
    name: 'GST calculator',
    heading: 'Add GST.',
    marked: 'Or take it back out.',
    metaTitle: 'GST Calculator: Add or Remove GST',
    metaDescription:
      'Add GST to a price or take it out of an MRP. See the taxable value, CGST and SGST or IGST, and the total, at 5%, 18%, 40% or any other rate.',
    summary: 'Add GST to a price, or find the price hidden inside an MRP.',
    sample: ['MRP ₹1,180 at 18%', '₹1,000 + ₹180'],
    answer:
      'To add GST, multiply the price by the rate and divide by 100. To take GST out of a price that already includes it, multiply by 100 and divide by 100 plus the rate. The tax is shown as CGST and SGST for a sale within your state, and as IGST for a sale to another state.',
    rule: {
      title: 'The two sums',
      lines: [
        ['GST to add', 'price × rate ÷ 100'],
        ['Price before GST', 'full price × 100 ÷ (100 + rate)'],
      ],
    },
    example: {
      title: 'An MRP of ₹1,180 with 18% GST inside',
      rows: [
        ['MRP', '₹1,180'],
        ['CGST 9%', '₹90'],
        ['SGST 9%', '₹90'],
        ['Price before GST', '₹1,000'],
      ],
      note: '₹1,180 × 100 ÷ 118 = ₹1,000. The other ₹180 is the GST.',
    },
    trap: {
      title: 'Don’t take 18% off an MRP',
      text: 'The 18% was added to the smaller price. Take 18% off the bigger one and you remove too much: on every ₹1,180, your sales come out ₹32.40 too low.',
      wrong: ['₹1,180 less 18%', '₹967.60'],
      right: ['₹1,180 × 100 ÷ 118', '₹1,000.00'],
    },
    tips: {
      title: 'Three habits that keep bills clean',
      items: [
        {
          title: 'One bill, several rates',
          text: 'Two items on the same bill can carry different rates. Work out the tax line by line, then add it up. One rate on the total gives the wrong answer.',
        },
        {
          title: 'Round the bill, not the lines',
          text: 'Keep paise on every line and round only the final total. Small roundings on each line grow into a difference someone has to explain at month-end.',
        },
        {
          title: 'Packing and delivery count too',
          text: 'Charges you add to a sale, such as packing or delivery, usually become part of the value that’s taxed. Put them on the bill before you work out GST.',
        },
      ],
    },
    faqs: [
      {
        q: 'How do I remove GST from an MRP?',
        a: 'Multiply the MRP by 100 and divide by 100 plus the rate. For ₹1,180 at 18%, that’s 1,180 × 100 ÷ 118 = ₹1,000, so the GST inside is ₹180.',
      },
      {
        q: 'Which GST rates are in use now?',
        a: 'Since 22 September 2025 most goods and services are at 5% or 18%, and a short list is at 40%. Some items carry no GST, and gold, silver and jewellery are at 3%. Rates are set item by item and they change, so check yours before you bill.',
      },
      {
        q: 'My old bill says 12% or 28%. Can I still work it out?',
        a: 'Yes. Choose “Other” and type the rate. Those two rates were withdrawn for most items in September 2025, but older bills and returns still use them.',
      },
      {
        q: 'When do I charge CGST and SGST, and when IGST?',
        a: 'If you and the place of supply are in the same state, charge CGST and SGST, half each. If they are in different states, charge IGST. The total is the same either way.',
      },
      {
        q: 'Is GST worked out before or after a discount?',
        a: 'After, when the discount is given at the time of sale and shown on the invoice. A discount agreed later follows different rules, so ask your accountant.',
      },
    ],
    guide: 'cgst-sgst-or-igst',
    module: 'billing-and-invoicing',
    next: 'gstin-checker',
  },
  {
    slug: 'gstin-checker',
    name: 'GSTIN checker',
    heading: 'Is that GSTIN',
    marked: 'typed right?',
    metaTitle: 'GSTIN Checker: Format, State and PAN',
    metaDescription:
      'Check a GST number before you bill. See its state, the PAN inside it and whether the last character adds up, then confirm it on the GST portal.',
    summary: 'Read a GST number part by part, and catch a wrong character.',
    sample: ['33AAAPA0000A1ZE', 'Tamil Nadu'],
    answer:
      'Type or paste a GST number, and each part explains itself: the state, the PAN, the registration count and the check character. The last character is worked out from the other fourteen, so one mistyped character always shows. It checks the format only. Whether the number is active is a question for the GST portal.',
    rule: {
      title: 'Fifteen characters, five parts',
      lines: [
        ['1 and 2', 'state code'],
        ['3 to 12', 'PAN of the business'],
        ['13', 'registration count in that state'],
        ['14', 'Z on ordinary registrations'],
        ['15', 'check character'],
      ],
    },
    example: {
      title: 'Take 33AAAPA0000A1ZE apart',
      rows: [
        ['33', 'Tamil Nadu'],
        ['AAAPA0000A', 'PAN, held by an individual'],
        ['1', 'First registration'],
        ['Z', 'Default letter'],
        ['E', 'Agrees with the rest'],
      ],
      note: 'This number is made up. The digits in a real PAN start from 0001, so 0000 never appears.',
    },
    trap: {
      title: 'A tidy number isn’t a live one',
      text: 'A cancelled GSTIN passes every check on this page. So does one that belongs to a different business. Bill the wrong number and your buyer’s tax credit goes missing, and the phone call comes to you.',
      wrong: ['Typed right, but cancelled', 'Your buyer loses the credit'],
      right: ['Typed right, and active', 'Ready to bill'],
    },
    tips: {
      title: 'Before the first bill',
      items: [
        {
          title: 'Paste it, don’t type it',
          text: 'Ask for the number in a message or as a photo of the certificate. Over the phone, B, D, P and T all sound alike.',
        },
        {
          title: 'Match the legal name',
          text: 'The portal shows a legal name and a trade name. The legal name should match the business that’s ordering from you.',
        },
        {
          title: 'Look again once a year',
          text: 'Registrations get cancelled. Check your regular buyers again before the year ends, not after a return goes wrong.',
        },
      ],
    },
    faqs: [
      {
        q: 'How do I know if a GSTIN is genuine?',
        a: 'Check the format here first. Then open Search Taxpayer on the GST portal and enter the number. It shows the legal name and whether the registration is active.',
      },
      {
        q: 'What do the first two digits of a GSTIN mean?',
        a: 'They are the state code of the registration, such as 33 for Tamil Nadu, 29 for Karnataka and 27 for Maharashtra.',
      },
      {
        q: 'Can one business have more than one GSTIN?',
        a: 'Yes. A business registers separately in each state it supplies from, and it can hold more than one registration in the same state. The PAN inside stays the same, and the 13th character counts the registrations.',
      },
      {
        q: 'Does the checker find every typing mistake?',
        a: 'It finds any single wrong character. Two mistakes that cancel each other out can slip through, which is one more reason to look the number up on the portal.',
      },
      {
        q: 'Do you keep the numbers I type?',
        a: 'No. The check runs in your browser, and the number isn’t sent to us or saved.',
      },
    ],
    guide: 'gstin-format-explained',
    module: 'customers-and-collections',
    next: 'gst-calculator',
  },
  {
    slug: 'cash-counter',
    name: 'Cash counter',
    heading: 'Count the drawer',
    marked: 'once.',
    metaTitle: 'Cash Counter: Add Up Notes and Coins',
    metaDescription:
      'Count the drawer by note and coin, from ₹500 to ₹1. See the total in figures and words, and where to look first if you’re short or over.',
    summary: 'Add up notes and coins, and see where a gap may have come from.',
    sample: ['12 × ₹500, 8 × ₹200…', '₹18,350'],
    answer:
      'Enter how many notes and coins you have, from ₹500 down to ₹1, and the counter adds them up. Then type what your books say should be there. If the two differ, the size of the gap gives clues about the entry that caused it, and those are listed for you.',
    rule: {
      title: 'What should be in the drawer',
      lines: [
        ['Start with', 'opening cash'],
        ['Add', 'cash sales + old dues paid in cash'],
        ['Take away', 'cash expenses, refunds and money moved to the bank'],
      ],
    },
    example: {
      title: 'One evening at a small shop',
      rows: [
        ['Opening cash', '₹2,000'],
        ['Cash sales', '+ ₹17,400'],
        ['Old due collected', '+ ₹1,500'],
        ['Supplier paid in cash', '− ₹2,400'],
        ['Should be in the drawer', '₹18,500'],
      ],
      note: 'Count ₹18,350 and you’re ₹150 short. Start with a ₹150 expense nobody wrote down.',
    },
    trap: {
      title: 'Count first. Look at the screen after.',
      text: 'If you know the answer before you start, you’ll count until you reach it. Write down what’s in the drawer, then open the books. It finds mistakes on the same night, while people still remember.',
      wrong: ['Screen first', 'You count to match it'],
      right: ['Drawer first', 'You see the real gap'],
    },
    tips: {
      title: 'Fewer gaps tomorrow',
      items: [
        {
          title: 'One drawer, one name',
          text: 'When four people share a drawer, nobody can explain the gap. Give each shift one person who opens and closes it.',
        },
        {
          title: 'Write it before the note leaves',
          text: 'Tea, an auto, a courier. Put a slip in the drawer as you take the money out, not at closing time.',
        },
        {
          title: 'Keep the small gaps too',
          text: 'Write down ₹10 and ₹20 differences. One is loose change. Three in a week on the same shift is a pattern.',
        },
      ],
    },
    faqs: [
      {
        q: 'How do I work out how much cash should be in the drawer?',
        a: 'Start with the opening cash. Add cash sales and old dues collected in cash. Take away cash expenses, cash refunds and money moved to the bank.',
      },
      {
        q: 'What should I do if the cash is short?',
        a: 'Look for the entry first: a UPI sale marked as cash, or an expense nobody wrote down. If you can’t find it, record the difference with a note. Don’t top it up from your own pocket, because that hides the reason.',
      },
      {
        q: 'What does it mean if the gap divides by 9?',
        a: 'It often means two digits were swapped in one entry. Writing 540 as 450 leaves a gap of 90, and a swap like that always gives a number that divides by 9.',
      },
      {
        q: 'Why isn’t there a ₹2,000 note?',
        a: 'The Reserve Bank withdrew ₹2,000 notes from circulation in 2023, so shops no longer handle them day to day.',
      },
      {
        q: 'Is my count saved?',
        a: 'No. It stays on this page until you close it. Use the copy button if you want to keep it or send it to someone.',
      },
    ],
    guide: 'get-paid-on-time',
    module: 'cash-and-bank',
    next: 'late-payment-cost',
  },
  {
    slug: 'discount-calculator',
    name: 'Discount calculator',
    heading: '“Give me 10% off.”',
    marked: 'See what’s left.',
    metaTitle: 'Discount Calculator: Profit After a Discount',
    metaDescription:
      'A customer asks for 10% off. See the new price, the profit you have left, and how many more you must sell to earn the same. With margin and markup.',
    summary: 'See what a discount does to your profit before you say yes.',
    sample: ['10% off a 20% margin', 'Half the profit'],
    answer:
      'A discount comes out of your profit, not out of your cost. Buy at ₹80, sell at ₹100, and you make ₹20. Give 10% off and the price falls to ₹90, so half the profit is gone. You’d have to sell twice as many to end up with the same money.',
    rule: {
      title: 'Three small sums',
      lines: [
        ['New price', 'price × (100 − discount) ÷ 100'],
        ['Profit left', 'new price − cost'],
        ['Sell for each one sold today', 'old profit ÷ profit left'],
      ],
    },
    example: {
      title: 'Buy at ₹80, sell at ₹100, give 10% off',
      rows: [
        ['Profit before', '₹20'],
        ['Discount', '− ₹10'],
        ['Profit after', '₹10'],
        ['To earn the same', 'Sell twice as many'],
      ],
      note: 'The price fell by a tenth. The profit fell by half.',
    },
    trap: {
      title: '10% off isn’t 10% less profit',
      text: 'Your cost stays where it is, so the whole discount comes out of the margin. The thinner the margin, the harder it hits. At a 15% margin, 10% off takes two-thirds of the profit.',
      wrong: ['What it feels like', '10% less'],
      right: ['What it is at a 20% margin', '50% less profit'],
      fact: true,
    },
    tips: {
      title: 'Offer this instead',
      items: [
        {
          title: 'Something that costs you less than it’s worth',
          text: 'Free delivery, fitting or a first service can matter more to the customer than the discount, and cost you less.',
        },
        {
          title: 'A better price for paying today',
          text: 'Take 2% off for payment now. You give up a little margin, and you save the reminders.',
        },
        {
          title: 'A better price for more',
          text: 'Say “10% off if you take five”. The extra pieces help to pay for it.',
        },
        {
          title: 'A reason with an end date',
          text: 'If you must cut the price, say why: old stock, a first order, a dented box. Without a reason, the lower price becomes the price.',
        },
      ],
    },
    faqs: [
      {
        q: 'What’s the difference between margin and markup?',
        a: 'Margin is profit as a share of the selling price. Markup is profit as a share of the cost. Buy at ₹80 and sell at ₹100, and the margin is 20% while the markup is 25%.',
      },
      {
        q: 'Should I enter prices with GST or without it?',
        a: 'Use both without GST, because the tax you collect isn’t yours to keep. If you can’t claim input tax credit, enter the full cost you paid, GST included.',
      },
      {
        q: 'How much discount can I afford?',
        a: 'A discount equal to your margin brings the profit to zero. With a 20% margin, 20% off means you’ve sold it for what you paid, before rent, salaries and electricity.',
      },
      {
        q: 'Do I charge GST on the price before the discount?',
        a: 'No, not when the discount is given at the time of sale and shown on the invoice. GST is then charged on the reduced price.',
      },
    ],
    guide: 'estimate-vs-proforma-vs-tax-invoice',
    module: 'reports',
    next: 'reorder-level',
  },
  {
    slug: 'reorder-level',
    name: 'Reorder calculator',
    heading: 'Order before',
    marked: 'the shelf is empty.',
    metaTitle: 'Reorder Level Calculator for Stock',
    metaDescription:
      'Find the stock level at which to buy more: daily sales × (delivery days + spare days). See when you’ll run out and the last day to place the order.',
    summary: 'Find the stock level at which to order, and the last day to do it.',
    sample: ['8 a day, 5 days to arrive', 'Order at 64'],
    answer:
      'Your reorder level is what you’ll sell while you wait for new stock, plus a few spare days. Sell 8 a day, wait 5 days for delivery and keep 3 days spare, and the level is 8 × (5 + 3) = 64. When the stock falls to 64, place the order.',
    rule: {
      title: 'The sums behind the chart',
      lines: [
        ['Reorder level', 'daily sales × (delivery days + spare days)'],
        ['Days left', 'stock ÷ daily sales'],
        ['Days until you order', '(stock − reorder level) ÷ daily sales'],
      ],
    },
    example: {
      title: 'Hand sanitiser, 200 ml',
      rows: [
        ['Sold in a day', '8 bottles'],
        ['Delivery takes', '5 days'],
        ['Spare days', '3 days'],
        ['Order when stock falls to', '64 bottles'],
      ],
      note: '8 × (5 + 3) = 64. With 120 on the shelf, you have 7 days before you need to order.',
    },
    trap: {
      title: '“Order at 10” doesn’t suit the whole shop',
      text: 'Ten left is plenty for something you sell once a week. For something you sell ten of a day, it’s tonight’s problem. Set the level item by item, and start with your twenty best sellers.',
      wrong: ['One rule for everything', 'Order at 10'],
      right: ['Sells 10 a day, 5 days to arrive', 'Order at 50 or more'],
    },
    tips: {
      title: 'Get the numbers right',
      items: [
        {
          title: 'Use the supplier’s real days',
          text: 'Take the average of the last three deliveries, not the number on the price list.',
        },
        {
          title: 'Raise it before the season',
          text: 'If you’ll sell twice as much during a festival, double the level before it starts. During it is too late.',
        },
        {
          title: 'Keep fewer spare days for dated goods',
          text: 'Extra medicine or food can expire on the shelf. Order smaller amounts, more often.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is the reorder level formula?',
        a: 'Reorder level = daily sales × (delivery days + spare days). If you sell 8 a day, delivery takes 5 days and you keep 3 days spare, it’s 8 × 8 = 64.',
      },
      {
        q: 'How many spare days should I keep?',
        a: 'Start with three. Keep more if the supplier is often late, or if running out would send the customer elsewhere. Keep fewer for goods that expire.',
      },
      {
        q: 'How do I find my daily sales?',
        a: 'Take the quantity sold in the last 30 days and divide it by the number of days you were open. For a seasonal item, use the same month last year.',
      },
      {
        q: 'Is the reorder level the same as how much to order?',
        a: 'No. The level tells you when to order. How much depends on your budget, your shelf space and the supplier’s pack size.',
      },
    ],
    guide: 'batch-and-expiry-tracking',
    module: 'inventory',
    next: 'discount-calculator',
  },
  {
    slug: 'late-payment-cost',
    name: 'Late payment cost',
    heading: '“I’ll pay next week.”',
    marked: 'What that costs you.',
    metaTitle: 'Late Payment Cost Calculator for Shops',
    metaDescription:
      'A ₹95,000 bill paid 45 days late costs you about ₹1,640 at 14% interest. Work out yours, and how much you’d have to sell to earn it back.',
    summary: 'See what an overdue bill costs you, and what it takes to earn it back.',
    sample: ['₹95,000, 45 days late', '₹1,640'],
    answer:
      'Money that’s owed to you still costs you. If you borrow at 14% a year, a ₹95,000 bill paid 45 days late costs ₹1,640 in interest: 95,000 × 14% × 45 ÷ 365. With a 10% profit margin, you’d need about ₹16,400 of new sales just to earn that back.',
    rule: {
      title: 'What waiting costs',
      lines: [
        ['Cost of the delay', 'bill × yearly interest × days late ÷ 365'],
        ['Sales to earn it back', 'cost of the delay ÷ profit margin'],
      ],
    },
    example: {
      title: 'A ₹95,000 bill, 45 days late',
      rows: [
        ['Interest you pay in a year', '14%'],
        ['Cost of one day', '₹36.44'],
        ['Cost of 45 days', '₹1,639.73'],
        ['New sales to earn it back', '₹16,397'],
      ],
      note: 'At a 10% profit margin, and not counting the phone calls.',
    },
    trap: {
      title: 'The sale isn’t finished when the goods leave',
      text: 'Until the money arrives, you’re lending it for nothing. Add up every overdue bill, and the total is a loan you’ve given without an agreement, a date or interest.',
      wrong: ['“It’s only 45 days”', '₹0'],
      right: ['What it cost you', '₹1,639.73'],
      fact: true,
    },
    tips: {
      title: 'Shorten the wait',
      items: [
        {
          title: 'Ask for a date, not for money',
          text: '“Which day this week?” is easy to answer, and easy to follow up when the day comes.',
        },
        {
          title: 'Remind them before it’s late',
          text: 'A message two days before the due date isn’t a complaint. It’s the cheapest reminder you’ll ever send.',
        },
        {
          title: 'Take part of it today',
          text: 'Half now and a date for the rest beats a promise for all of it. Record the part payment the same day.',
        },
        {
          title: 'Agree the rule before the first credit sale',
          text: 'Tell them at the start that new goods wait while a bill is overdue. It’s much harder to say later.',
        },
      ],
    },
    faqs: [
      {
        q: 'Which interest rate should I use?',
        a: 'Use the rate you pay on your overdraft, cash credit or business loan. If you don’t borrow, use what the money would earn if you had it.',
      },
      {
        q: 'Can I add this amount to the customer’s bill?',
        a: 'This is your own cost, not a charge you can add by yourself. Whether you can charge interest depends on the terms you agreed and the law that applies to you, so ask your accountant.',
      },
      {
        q: 'Is a small delay worth chasing?',
        a: 'Look at them together. Ten bills of ₹20,000, each 30 days late, cost about ₹2,300 at 14% interest.',
      },
      {
        q: 'What’s the quickest way to bring it down?',
        a: 'Send the bill on the day of the sale, put a due date on it, and remind the customer two days before. Our payment reminder messages are ready to copy.',
      },
    ],
    guide: 'get-paid-on-time',
    module: 'customers-and-collections',
    next: 'cash-counter',
  },
];

export const toolPath = (slug: Tool['slug']) => `/tools/${slug}`;

export const findTool = (slug: string) => {
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
};
