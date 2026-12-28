# YAA ERP website

Public marketing site for YAA ERP. Next.js (App Router), TypeScript and Material UI. The full brief is `docs/website-build-brief.md` in the `yaa-crm-react` repository.

## Run it

```
npm install
npm run dev        # http://localhost:3100
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in the site address, app address, Google Analytics ID and the address that receives form submissions. Restart (and rebuild for production) after changing it.

## Where things are

| To change | Edit |
|---|---|
| Module pages (text, questions, related pages) | `content/modules.ts` |
| Industries, comparison, glossary, guides, general questions, words that get mixed up, “One sale, five papers” | `content/pages.ts` |
| Menu | `content/nav.ts`. The groups under Resources (`RESOURCES`) also fill the footer, the `/resources` page and the sitemap |
| Free tools: words | `content/tools.ts` |
| Free tools: sums, GST state codes | `lib/calc.ts` |
| Free tools: forms | `components/tools/` |
| WhatsApp messages in English, Tamil and Hindi | `content/messages.ts` |
| Problem picker, checklists, invoice format, trial plan, questions to ask first | `content/resources.ts` |
| Name, email, page title and description format | `lib/site.ts` |
| Colours, type, corners | `lib/theme.ts` |
| Product illustrations | `components/visuals.tsx` |
| Sitemap and llms.txt entries | `lib/routes.ts`; the date is `UPDATED` in `lib/site.ts` |
| "A working day" stories, suite questions | `content/pages.ts` |
| Before/after, steps and examples layout | `components/story.tsx` |

A new entry in `MODULES`, `INDUSTRIES` or `POSTS` creates its page and sitemap entry. So does one in `TOOLS`, but it also needs a form in `components/tools/`, listed under `FORMS` in `app/tools/[tool]/page.tsx`. A new message or checklist only needs its entry. A new module under "platform" also needs its own folder in `app/`, like `app/ai-copilot`.

## Search and analytics

- `/llms.txt` lists the pages; `/llms-full.txt` has the full text for AI answer engines. Both are made from `content/`.
- Set `GOOGLE_SITE_VERIFICATION` for Search Console, then submit `/sitemap.xml` there.
- The demo page (`/demo`) turns what a visitor ticks into a plan. The choices are `DEMO_TOPICS` in `content/pages.ts`, and are sent with the enquiry as `topics`.
- GA4 events: `cta_click`, `start_trial_click`, `book_demo_click`, `pricing_plan_click`, `generate_lead`, `module_view`, `faq_expand`. The Resources pages and All features add `tool_use` (which tool; the look-up boxes report as `find-an-answer`, `find-a-term` and `find-a-feature`, and All features also reports `open-a-part` and `one-entry`), `template_copy` (which message, language, copied or opened in WhatsApp) and `checklist_print` (which list). Nothing a visitor types is sent. Mark `generate_lead` and `start_trial_click` as key events.
- `NEXT_PUBLIC_SITE_URL` must be the real address in production. Canonical links, the sitemap and structured data all use it.

## Before launch

Search for `TODO(client)`: prices, privacy policy, terms and the AI crawler decision are still open. The privacy policy and terms are in `content/legal.ts`. They are hidden from search engines until the blanks in `LEGAL` are filled in, a lawyer has read them and `approved` is `true`. The Tamil and Hindi messages need a native speaker’s check.

## When GST rules change

- Rates offered in the calculator: `components/tools/GstCalculator.tsx`. Rates in the ready reckoner: `TABLES` in `app/tools/[tool]/page.tsx`.
- Invoice rules: `INVOICE_PARTS` in `content/resources.ts` and `components/tools/InvoiceRules.tsx`. After checking them against the CGST Rules, change `INVOICE_CHECKED`, the date shown on the page.
- The guides and answers mention rates too. Search `content/` for the old figure.

## Look-up boxes

The boxes at the top of Common questions, GST and billing terms, and All features (`components/Finder.tsx`) search the answers already on the site. If people type a word that finds nothing useful, add it to `ALSO` in `app/faq/page.tsx`, or in `content/features.ts` for All features.

## All features

The fifteen tiles (`components/PartBook.tsx`) come from `content/modules.ts`, and the three marked for each business from `modules` in `INDUSTRIES`. The balances that move (`components/OneEntry.tsx`) are `BALANCES` and `ENTRIES` in `content/features.ts`. If you change a price there, change every amount that depends on it, and the note. When the app learns one of the jobs in `NOT_YET`, take it out.

## Ticks

Ticks on the checklists, the trial plan and the buying questions are kept in the visitor’s browser (`lib/ticks.ts`). The opening and closing lists start clean each day.

## Motion

`components/motion.tsx` holds both effects. Wrap a group of cards in `<Reveal>` and its children rise in as they are scrolled to. Wrap a figure in `<Num>` and it counts up once. The HTML from the server always has the final content, and visitors who ask their device for less motion see everything still.
# Yaa-ERP
