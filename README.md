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
| Pricing, Contact, About and Why YAA ERP | `content/company.ts` |
| All features: search words, balances, jobs it leaves to you | `content/features.ts` |
| The sample screens beside every point, and their figures | `content/proofs.ts` |
| What AI Copilot answers, and the two month-by-month charts | `content/answers.ts` |
| The shop floor plan on Sale Management | `content/floor.ts` |
| Pictures on the guides | `content/guides.ts` |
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
| Blocks for Pricing, Contact, About and Why | `components/company.tsx` |
| Blocks for the Resources pages | `components/resources.tsx`, `components/desk.tsx` |

A new entry in `MODULES`, `INDUSTRIES` or `POSTS` creates its page and sitemap entry. So does one in `TOOLS`, but it also needs a form in `components/tools/`, listed under `FORMS` in `app/tools/[tool]/page.tsx`. A new message or checklist only needs its entry. All sample figures belong to one made-up business and agree with each other: if you change one, search `content/` for the old figure. A new module under "platform" also needs its own folder in `app/`, like `app/ai-copilot`.

## Search and analytics

- `/llms.txt` lists the pages; `/llms-full.txt` has the full text for AI answer engines. Both are made from `content/`.
- Set `GOOGLE_SITE_VERIFICATION` for Search Console, then submit `/sitemap.xml` there.
- The demo page (`/demo`) turns what a visitor ticks into a plan. The choices are `DEMO_TOPICS` in `content/pages.ts`, and are sent with the enquiry as `topics`.
- GA4 events: `cta_click`, `start_trial_click`, `book_demo_click`, `generate_lead` (with `form_id`), `module_view`, `faq_expand`, `quick_answer` (an answer shown while someone writes to us), `template_copy` and `checklist_print`. Nothing a visitor types is sent. Mark `generate_lead` and `start_trial_click` as key events.
- `tool_use` is sent once per visit to a page, when someone starts to use something on it. Its `tool` is one of these:
  - Look-up boxes: `find-an-answer`, `find-a-term`, `find-a-feature`, `page-not-found`
  - Free tools: `gst-calculator`, `gstin-checker`, `cash-counter`, `discount-calculator`, `reorder-level`, `late-payment-cost`, `invoice-rules`, `invoice-number`, `turnover-line`
  - Home, suites and modules: `see-it-work`, `ask-copilot`, `counter-screen`, `report-shelf`, `close-five-tools`, `open-a-door`, `floor-plan`, `month-bars`, `name-on-bill`, `suite-switch`
  - Trades: `shop-shelf`, `goods-out`, `strip-dates`, `client-year`
  - Features, pricing and company: `open-a-part`, `one-entry`, `price-request`, `trial-week`, `day-seven`, `check-our-count`, `compare`, `fit-check`
  - Resources: `glossary-cards`, `four-lines`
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

Ticks on the checklists, the trial plan and the buying questions are kept in the visitor’s browser (`lib/ticks.ts`). The opening and closing lists start clean each day. “Start again” turns into “Undo” until something else is ticked.

## Text sizes and screens

- Everything is in `rem`, and one line at the top of `app/globals.css` scales the root: 16px up to 1280px wide, 18px at 1920, 20px at 2560, 24px at 3840. Heading sizes are in `lib/theme.ts`.
- No text is smaller than 0.875rem (14px), also inside pictures.
- A block that can stand in a wide or a narrow column follows its own width, not the screen’s (`container-type: inline-size` with `@container`): the sample bill, the numbered steps, the floor plan, the app window.
- A heading beside a picture or a form uses `H1_BESIDE` from `components/ui.tsx`. Text that contains “e-way” or “GSTR-1” goes through `whole()`, and questions and headings through `title()`, both in `lib/text.ts`, so nothing breaks at the hyphen or ends a line with “a”.
- `Archivo Fallback` in `app/globals.css` is what bold text looks like until the font arrives. If you change the font, measure and change its `size-adjust` too, or headings will jump while the page loads.

## Motion

The HTML from the server always has the final content, and visitors who ask their device for less motion see everything still.

- `components/motion.tsx`: wrap a group of cards in `<Reveal>` and its children rise in as they are scrolled to. Wrap a figure in `<Num>` and it counts up once.
- `components/scenes/`: the shop day and the flying bird on the home page follow the scroll bar. `useScene.ts` fetches GSAP only when a visitor comes near a scene. On low or narrow windows, and with less motion, they are plain cards. The conditions in `SCENE` and in the CSS must match.
- `components/trades/`: the pictures at the top of the four industry pages play by themselves until someone touches them (`usePlay.ts`).
- `components/PageTurn.tsx`: pages slide in under the header, drawn by the browser.
- Rows of buttons are real radio buttons with the class `pick`. The gold marker that glides to the choice is in `app/globals.css`.
- Installed but not used yet: `motion`, `lottie-react`, `recharts`, `react-countup`, `sonner`, `class-variance-authority`, `tailwind-merge`. They add nothing to the pages until something imports them.

# Yaa-ERP
