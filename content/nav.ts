export interface NavLink {
  name: string;
  href: string;
  /** One line for the Resources page, the sitemap list and llms.txt. */ note?: string;
}

/** The Resources menu, in the groups shown in the header, the footer and on /resources. */
export const RESOURCES: { name: string; items: Required<NavLink>[] }[] = [
  {
    name: 'Use it now',
    items: [
      {
        name: 'Free tools',
        href: '/tools',
        note: 'Six calculators for GST, GST numbers, cash, discounts, stock and late payments',
      },
      {
        name: 'Message templates',
        href: '/message-templates',
        note: 'Twelve WhatsApp messages in English, Tamil and Hindi, ready to fill in and send',
      },
      {
        name: 'Checklists',
        href: '/checklists',
        note: 'Opening, closing, month-end, stock count, giving credit and changing software',
      },
      {
        name: 'GST invoice format',
        href: '/gst-invoice-format',
        note: 'Every part of a tax invoice, marked on a sample bill and explained',
      },
    ],
  },
  {
    name: 'Read',
    items: [
      { name: 'Guides', href: '/blog', note: 'Short practical guides that start with the answer' },
      {
        name: 'GST and billing terms',
        href: '/glossary',
        note: 'Look up a word from your bill, and see the six pairs people mix up',
      },
      { name: 'Common questions', href: '/faq', note: 'Look up what YAA ERP does, and what it doesn’t' },
    ],
  },
  {
    name: 'Before you decide',
    items: [
      {
        name: 'Seven-day trial plan',
        href: '/trial-plan',
        note: 'One small job a day, and a test to pass or fail it by',
      },
      {
        name: 'Questions to ask first',
        href: '/buying-guide',
        note: 'Twelve questions for any software company, with our own answers, including the noes',
      },
      { name: 'About', href: '/about', note: 'A fact sheet, with the limits' },
      { name: 'Contact', href: '/contact', note: 'Send us a question' },
    ],
  },
];

export const NAV: { name: string; href?: string; items?: NavLink[]; groups?: typeof RESOURCES }[] = [
  {
    name: 'Product',
    items: [
      { name: 'All features', href: '/features' },
      { name: 'Sale Management', href: '/sale-management' },
      { name: 'Client Management', href: '/client-management' },
      { name: 'AI Copilot', href: '/ai-copilot' },
      { name: 'WhatsApp sharing', href: '/whatsapp-integration' },
      { name: 'Roles and activity', href: '/security-and-roles' },
    ],
  },
  {
    name: 'Industries',
    items: [
      { name: 'Retail shops', href: '/industries/retail' },
      { name: 'Wholesale and distribution', href: '/industries/wholesale-distribution' },
      { name: 'Pharmacy and medical supply', href: '/industries/pharmacy' },
      { name: 'Agencies and services', href: '/industries/agencies-services' },
    ],
  },
  { name: 'Why YAA ERP', href: '/why-yaa-erp' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Resources', href: '/resources', groups: RESOURCES },
];
