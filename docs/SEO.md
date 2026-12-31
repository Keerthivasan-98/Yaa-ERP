# Search, answers and analytics

For whoever looks after the YAA ERP website and its Google accounts.

The site is written for three kinds of reader: Google Search, the answer boxes and voice assistants that quote one paragraph, and AI assistants such as ChatGPT, Gemini and Perplexity. All three want the same thing: a page that answers a real question early, in plain words, with facts that are true.

## Do these first

Nothing is measured or listed until these are done.

1. Set `NEXT_PUBLIC_SITE_URL` to the real address, then build and publish the site. Every canonical link and the sitemap use it.
2. In [Search Console](https://search.google.com/search-console), add the site and choose the “HTML tag” method. Put the content value in `GOOGLE_SITE_VERIFICATION`, publish again and press Verify.
3. In Search Console, open Sitemaps and submit `sitemap.xml`.
4. In [Google Analytics](https://analytics.google.com), make a GA4 property with a web stream. Put its ID (`G-…`) in `NEXT_PUBLIC_GA_ID` and publish again. The cookie notice then appears, and only visitors who press Allow are counted.
5. In Bing Webmaster Tools, import the site from Search Console, or set `BING_SITE_VERIFICATION`.

## Set up Google Analytics

1. **Key events.** Mark `generate_lead` (a form was sent) and `start_trial_click` as key events. They appear in the list after they’ve happened once.
2. **Custom dimensions.** Add these with event scope: `section`, `tool`, `module`, `suite` and `form_id`. Without this step, reports show the event but not which one it was.
3. **Search Console.** Link it under Product links, then publish its report collection in the Library.
4. **AI visitors.** GA4 has an “AI Assistant” channel for some assistants. To count the others too, make a custom channel group with a channel called “AI tools”, placed above Referral, where the source matches this:

   ```
   chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com
   ```

| Question | Where to look |
|---|---|
| Which pages bring enquiries? | Landing page report, key event `generate_lead` |
| How far do people read? | `section_view`, by `section` and page |
| Which module interests people? | `module_view`, by `module` |
| Are the free tools used? | `tool_use`, by `tool` |
| Which questions do people open? | `faq_expand` |
| What do people search before they arrive? | Search Console, Performance, Queries |

The README lists every event. Nothing that a visitor types is sent.

## What each page is for

One page, one main phrase. Before you write a new page, check that no page here already answers the question. The phrases come from the subject of each page, **not from search-volume data**. After about eight weeks, compare them with the real queries in Search Console and change what doesn’t fit.

### Product

| Page | Main phrase | Question it answers |
|---|---|---|
| `/` | GST billing and ERP software for small business | What does YAA ERP do? |
| `/features` | ERP features for small business | What does ERP software do for a small business? |
| `/sale-management` | billing and inventory software | What is billing and inventory software? |
| `/client-management` | ERP with client management | What is an ERP with client management? |
| `/why-yaa-erp` | ERP or billing software | Which type of software suits my business? |
| `/pricing` | billing software price | What does it cost, and how do I ask? |
| `/demo` | GST billing software demo | How do I see it with my own bill? |
| `/sale-management/billing-and-invoicing` | GST billing software | What is GST billing software? |
| `/sale-management/sales-workflow` | estimate, proforma, challan and invoice | What order do they come in? |
| `/sale-management/customers-and-collections` | customer dues software | How do you keep track of customer dues? |
| `/sale-management/inventory` | inventory management software | What is inventory management software? |
| `/sale-management/purchases` | purchase management software | What is purchase management? |
| `/sale-management/cash-and-bank` | cash and bank book | How do you match balances every day? |
| `/sale-management/reports` | business and GST reports | Which reports does a small business need? |
| `/sale-management/multi-firm-and-branches` | billing software for multiple firms | Can one software handle two GST numbers? |
| `/client-management/leads-and-clients` | lead management software | What is lead management? |
| `/client-management/quotes-and-invoices` | quotation software | What should a quotation include? |
| `/client-management/subscriptions-and-payments` | subscription management software | What is subscription management software? |
| `/client-management/reports-and-dashboards` | service business dashboard | What should a service business measure? |
| `/ai-copilot` | AI assistant for business software | What can an AI assistant do? |
| `/whatsapp-integration` | send GST bill on WhatsApp | How do you send a GST bill on WhatsApp? |
| `/security-and-roles` | role-based access in billing software | What is role-based access? |

### Trades

| Page | Main phrase | Question it answers |
|---|---|---|
| `/industries/retail` | billing software for retail shop | Which billing software is best for a small shop? |
| `/industries/wholesale-distribution` | distribution billing software | What does distribution billing software need? |
| `/industries/pharmacy` | pharmacy billing software | What should pharmacy billing software do? |
| `/industries/agencies-services` | ERP for small agency | Do small agencies need an ERP? |

### Guides, tools and answers

These bring in people who aren’t looking for software yet.

| Page | Main phrase |
|---|---|
| `/gst-invoice-format` | GST invoice format |
| `/glossary` | GST terms and full forms |
| `/faq` | GST billing software questions |
| `/resources` | free GST and billing resources |
| `/tools` | free GST and shop calculators |
| `/blog` | GST and billing guides |
| `/trial-plan` | how to try billing software |
| `/buying-guide` | how to choose billing software |
| `/checklists` | shop opening, closing and month-end checklist |
| `/message-templates` | payment reminder message |
| `/tools/gst-calculator` | GST calculator |
| `/tools/gstin-checker` | GSTIN format check |
| `/tools/cash-counter` | cash counter, notes and coins |
| `/tools/discount-calculator` | discount and profit calculator |
| `/tools/reorder-level` | reorder level calculator |
| `/tools/late-payment-cost` | late payment cost |
| `/blog/estimate-vs-proforma-vs-tax-invoice` | proforma invoice vs tax invoice |
| `/blog/cgst-sgst-or-igst` | CGST and SGST or IGST |
| `/blog/get-paid-on-time` | how to get invoices paid on time |
| `/blog/gstr-1-vs-gstr-3b` | GSTR-1 vs GSTR-3B |
| `/blog/gstin-format-explained` | GSTIN format |
| `/blog/delivery-challan-explained` | delivery challan |
| `/blog/batch-and-expiry-tracking` | FEFO, batch and expiry tracking |

`/about` and `/contact` are for people who already know the name: “About YAA ERP” and “YAA ERP contact”.

## Write so that it can be quoted

- Put the question in the heading, in the words people use, and answer it in the first sentence.
- Keep the answer to 40 to 60 words, and make it true when read alone. Name the thing, not “it”.
- Say what YAA ERP doesn’t do. It stops wrong enquiries, and it’s what a careful buyer asks an AI assistant.
- Use only facts someone can check. No invented customers, ratings or numbers.
- GST text needs an accountant’s check before launch, and again when rules change.

The questions are in `content/search.ts`. When you change content, set `UPDATED` in `lib/site.ts` to that day. Don’t change the date when the content hasn’t changed.

## Good to know

- Google says that AI Overviews and AI Mode need no special file or markup. `llms.txt` is there for other assistants, and no one promises to read it.
- Google stopped showing FAQ results in May 2026. The question data stays on the pages because it’s valid and does no harm, but it won’t change how a result looks.
- No one can promise a position on Google. Links from real places help most: your Google Business Profile, partners, trade associations and customers’ websites.

## Once a month

1. Search Console, Performance: find queries in positions 5 to 20. Improve the page that already ranks before you write a new one.
2. Search Console, Pages: check that no page you want listed is missing.
3. Ask ChatGPT, Gemini and Perplexity “What is YAA ERP?” and two questions from the tables. If an answer is wrong, make the right fact clearer on the page.
4. Note questions that customers ask on the phone. If one comes up twice, add it to the site.
