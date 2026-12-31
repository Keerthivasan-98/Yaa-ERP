# YAA ERP website

Public marketing site for YAA ERP. Next.js (App Router), TypeScript and Material UI. The full brief is `docs/website-build-brief.md` in the `yaa-crm-react` repository.

## Run it

```
npm install
npm run dev        # http://localhost:3100
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in the site address, app address, Google Analytics ID and the mail account that sends the forms. Restart (and rebuild for production) after changing it.

## How the code is arranged

| Folder | What goes in it |
|---|---|
| `app/` | One short file per page: its search title, and which sections it has in which order |
| `content/` | Every word and sample figure. No layout |
| `components/ui/` | Building blocks for any page: `Section`, `Heading`, `PageIntro`, `FaqList`, `CtaBand`, `Choice`, `Signs`, links and buttons |
| `components/layout/` | What stands around every page: header, menus, footer, cookie notice |
| `components/seo/` | Data for search engines, and the question each page answers |
| `components/motion/` | `Reveal` and `Num` |
| `components/illustrations/` | The sample screens, bills and charts |
| `components/chat/`, `home/`, `modules/`, `features/`, `pricing/`, `company/`, `resources/`, `tools/`, `invoice/`, `guides/`, `trades/`, `enquiry/`, `legal/`, `not-found/` | Sections that belong to one part of the site |
| `components/scenes/` | The two scroll scenes on the home page |
| `hooks/` | Behaviour that several components share |
| `lib/` | Sums, dates, text, site settings, colours. No components |

Rules that keep it tidy:

- One component per file, with the same name. Its stylesheet stands beside it (`Tally.tsx`, `Tally.module.css`) and nothing else uses it. The pictures of the trades share one more, `frame.module.css`.
- Import the file itself, for example `@/components/ui/Section`. There are no index files, because they can pull unused code into a page.
- Colours have names, in `lib/tokens.ts`: `COLOR.gold` in a component, `var(--mui-palette-brand-gold)` in a stylesheet.
- Before writing something new, look in `components/ui/` and `hooks/`. A row of choices is `Choice`, an arrow on a card is `GoArrow`, a list without bullets is `LIST` from `lib/styles.ts`, a date is `longDate`.
- Anything a visitor can play with reports itself once: `const [report] = useToolUse('name')`.
- `npm run format` lays the code out the same way everywhere, and `npm run check` finds type errors, unused code and files that are not formatted.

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
| Words of the two suite pages | `content/suites.ts` |
| Sample screens beside the headings, and in the days told in moments | `content/samples.ts` |
| Name, email, page title and description format | `lib/site.ts` |
| Colours | `lib/tokens.ts` |
| Type, corners | `lib/theme.ts` |
| How the sample screens are drawn | `components/illustrations/` |
| The chat in the corner: greeting, subjects and their questions, the question it offers on each page | `content/chat.ts` |
| The chat: which answers it knows, other words for a question | `lib/chatAnswers.ts` |
| Sitemap and llms.txt entries | `lib/routes.ts`; the date is `UPDATED` in `lib/site.ts` |
| "A working day" stories, suite questions | `content/pages.ts` |
| Before/after, examples and the other blocks of a module page | `components/modules/` |
| Blocks for Contact, About and Why | `components/company/` |
| Blocks for the Resources pages | `components/resources/` |

A new entry in `MODULES`, `INDUSTRIES` or `POSTS` creates its page and sitemap entry. So does one in `TOOLS`, but it also needs a form in `components/tools/`, listed under `FORMS` in `components/tools/forms.ts`. A new message or checklist only needs its entry. All sample figures belong to one made-up business and agree with each other: if you change one, search `content/` for the old figure. A new module under "platform" also needs its own folder in `app/`, copied from `app/ai-copilot`.

## Search and analytics

[docs/SEO.md](docs/SEO.md) has the search phrase and question for every page, and the steps for Search Console and Google Analytics.

- `/llms.txt` lists the pages; `/llms-full.txt` has the full text for AI answer engines. Both are made from `content/`.
- Set `GOOGLE_SITE_VERIFICATION` for Search Console, then submit `/sitemap.xml` there.
- The demo page (`/demo`) turns what a visitor ticks into a plan. The choices are `DEMO_TOPICS` in `content/pages.ts`, and are sent with the enquiry as `topics`.
- GA4 events: `cta_click`, `start_trial_click`, `book_demo_click`, `generate_lead` (with `form_id`), `module_view`, `faq_expand`, `quick_answer` (an answer shown while someone writes to us), `template_copy`, `checklist_print`, `section_view` (with `section`, the heading someone scrolled to), `chat_open`, `chat_answer` (with `found`: `yes`, `choice` or `no`, and our own `question` when it is `yes`), `chat_helpful` (`helped`, and the `question` that was answered) and `email_click`. Nothing a visitor types is sent. Mark `generate_lead` and `start_trial_click` as key events.
- `tool_use` is sent once per visit to a page, when someone starts to use something on it. Its `tool` is one of these:
  - The chat: `ask-yaa`
  - Look-up boxes: `find-an-answer`, `find-a-term`, `find-a-feature`, `page-not-found`
  - Free tools: `gst-calculator`, `gstin-checker`, `cash-counter`, `discount-calculator`, `reorder-level`, `late-payment-cost`, `invoice-rules`, `invoice-number`, `turnover-line`
  - Home, suites and modules: `see-it-work`, `ask-copilot`, `counter-screen`, `report-shelf`, `close-five-tools`, `open-a-door`, `floor-plan`, `month-bars`, `name-on-bill`, `suite-switch`
  - Trades: `shop-shelf`, `goods-out`, `strip-dates`, `client-year`
  - Features, pricing and company: `open-a-part`, `one-entry`, `price-request`, `trial-week`, `day-seven`, `check-our-count`, `compare`, `fit-check`
  - Resources: `glossary-cards`, `four-lines`
- `NEXT_PUBLIC_SITE_URL` must be the real address in production. Canonical links, the sitemap and structured data all use it.

## Before launch

Search for `TODO(client)`: prices, privacy policy, terms and the AI crawler decision are still open. The privacy policy and terms are in `content/legal.ts`. They are hidden from search engines until the blanks in `LEGAL` are filled in, a lawyer has read them and `approved` is `true`. The Tamil and Hindi messages need a native speaker’s check.

## Forms by email

The contact, demo, trial and price forms go through `app/api/enquiry/route.node.ts` to `lib/mail.ts`, which emails them to the address in `lib/site.ts`. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` in `.env.local`, and in the host’s environment variables for the live site. Then deploy again and send a test message.

- “Reply” in the mailbox writes to the visitor. Every form needs an email address.
- Whoever asks for a demo or a free trial also gets a confirmation. Its words are in `CONFIRM` in `content/mail.ts`, and the look of every email, with the logo, is in `lib/mailLayout.ts`. An address gets at most one an hour.
- “Start free trial” opens the demo page with its form set to the trial, until `NEXT_PUBLIC_APP_URL` is set.
- If the mail server refuses a message, the visitor is told that it was not sent, and the reason is in the server log.

## Putting it on cPanel

`npm run build:cpanel https://your-domain` makes the website as plain files in `out`, and packs them as `yaa-erp-cpanel.zip`. Plain `npm run build` is for Vercel and any host with Node.js, and makes no `out`.

1. In cPanel, open File Manager and the folder of the domain. Upload the zip there and extract it. The files must lie in that folder itself, not in a folder called `out`. Turn on “Show hidden files”, because `.htaccess` is needed.
2. The mailbox in `lib/site.ts` must exist on the same host. The forms are sent by `hosting/cpanel/api/enquiry.php` through the host’s own mail program, so there is no password to set. It needs PHP 7.4 or newer.
3. `.htaccess` sends everyone to https, so the SSL certificate must work. If it doesn’t yet, put a `#` before the four redirect lines in `hosting/cpanel/.htaccess` and build again.
4. Share a link in a chat to check its picture. A build for `http://localhost:3000` is only a preview, gets no zip, and must not be uploaded.

- The address is needed for the search links, the sitemap, the emails and the redirect. Instead of typing it each time, you can set `NEXT_PUBLIC_SITE_URL` in `.env.local`. Without an address the build stops. For another domain, build again.
- The words of the emails are in `content/mail.ts` for both kinds of host. Their look is in `lib/mailLayout.ts` and again in `enquiry.php`, so change both.
- Server routes in `*.node.ts` files are left out of the plain files.
- `.htaccess` also protects the site: it hides backups, logs and hidden files, lets only the form script run as PHP, and tells the browser to load scripts only from this site and Google Analytics. When you add an outside service, such as a video or a map, add its address to `Content-Security-Policy` there, or the browser blocks it.

## The launch at New Year

Until 1 January 2027, 12:00 am India time (`LAUNCH_AT` in `lib/launch.ts`), a countdown stands in front of the website everywhere: on Vercel’s live address and in `npm run dev` (`proxy.node.ts`), on cPanel (`hosting/launch/gate.php`), and in `out` on this computer (`localPage` in `scripts/launch.mjs`). Vercel’s preview deployments show the website.

- `npm run launch:try` shows it on this computer with 10 seconds, at `http://localhost:3200`. `/again` starts it again, `/again/60` with 60 seconds.
- `npm run build:cpanel https://your-domain` puts the countdown in by itself until the launch. It prints two private links: one opens the website early for the team, the other shows a rehearsal. The key in them is new in every build and is not in Git.
- The clock of the server decides (`hosting/launch/gate.php`). After the launch the countdown never comes back, also if the clock is wrong later. Visitors can’t open anything in the folder `launch`, and the photos are inside the countdown page.
- After the launch, build again, upload that zip, and delete the folder `launch` on the host. For Vercel, delete `proxy.node.ts`.

## When GST rules change

- Rates offered in the calculator: `components/tools/GstCalculator.tsx`. Rates in the ready reckoner: `TABLES` in `components/tools/tables.tsx`.
- Invoice rules: `INVOICE_PARTS` in `content/resources.ts` and `components/invoice/InvoiceRules.tsx`. After checking them against the CGST Rules, change `INVOICE_CHECKED`, the date shown on the page.
- The guides and answers mention rates too. Search `content/` for the old figure.

## Look-up boxes

The boxes at the top of Common questions, GST and billing terms, and All features (`components/ui/Finder.tsx`) search the answers already on the site. If people type a word that finds nothing useful, add it to `ALSO` in `app/faq/page.tsx`, or in `content/features.ts` for All features.

## The chat

“YAA Assistant” (`components/chat/`) looks like the assistant in the app, but it is not an AI: it finds answers that are already on the site. A question or answer you add to `content/` is in the chat after the next build.

- `lib/chatAnswers.ts` collects the answers into `/chat-answers.json`, which is fetched when someone opens the chat. `lib/match.ts` finds the one that fits, in the visitor’s browser. Nothing a visitor types is sent or kept.
- When it isn’t sure, it offers up to three questions. When it finds nothing, it says so and opens an email with the question in it.
- If customers use a word it doesn’t know, add it to `ALSO` in `lib/chatAnswers.ts` for one question, or to `SAME` in `lib/match.ts` when it always means the same as another word.
- An answer that says “on this page” needs other words in the chat: put them in `RETOLD`. A question that needs its page to make sense goes in `ALONE`.
- The build stops if a question in `content/chat.ts` has no answer.
- The bird’s pictures are smaller copies of `public/yaa-assistant` in the app.

## All features

The fifteen tiles (`components/features/PartBook.tsx`) come from `content/modules.ts`, and the three marked for each business from `modules` in `INDUSTRIES`. The balances that move (`components/features/OneEntry.tsx`) are `BALANCES` and `ENTRIES` in `content/features.ts`. If you change a price there, change every amount that depends on it, and the note. When the app learns one of the jobs in `NOT_YET`, take it out. Each job there says how far the app goes (`ours`) and what the visitor does next (`yours`).

## Ticks

Ticks on the checklists, the trial plan and the buying questions are kept in the visitor’s browser (`hooks/useTicks.ts`). The opening and closing lists start clean each day. “Start again” turns into “Undo” until something else is ticked.

## Text sizes and screens

- Everything is in `rem`, and one line at the top of `app/globals.css` scales the root: 16px up to 1280px wide, 18px at 1920, 20px at 2560, 24px at 3840. Heading sizes are in `lib/theme.ts`.
- No text is smaller than 0.875rem (14px), also inside pictures.
- A block that can stand in a wide or a narrow column follows its own width, not the screen’s (`container-type: inline-size` with `@container`): the sample bill, the numbered steps, the floor plan, the app window.
- A heading beside a picture or a form uses `H1_BESIDE` from `components/ui/Headline.tsx`. Text that contains “e-way” or “GSTR-1” goes through `whole()`, and questions and headings through `title()`, both in `lib/text.ts`, so nothing breaks at the hyphen or ends a line with “a”.
- `Archivo Fallback` in `app/globals.css` is what bold text looks like until the font arrives. If you change the font, measure and change its `size-adjust` too, or headings will jump while the page loads.

## Speed

- On a first visit, sections below the screen (`.later` in `app/globals.css`) are not laid out until the visitor comes near or the browser is idle (`components/layout/Wake.tsx`). Don’t measure something inside them while the page starts, for example with `getBoundingClientRect`: that lays them all out at once.
- The scroll scenes fetch GSAP at the first sign of the visitor, and the phone menu (`components/layout/MobileMenu.tsx`) is fetched when someone reaches for its button.
- Don’t format dates or numbers with `toLocaleString` at the top of a file that the browser loads. Starting the formatter is slow on phones.

## Motion

The HTML from the server always has the final content, and visitors who ask their device for less motion see everything still.

- `components/motion/`: wrap a group of cards in `<Reveal>` and its children rise in as they are scrolled to. Wrap a figure in `<Num>` and it counts up once.
- `components/scenes/`: the shop day and the flying bird on the home page follow the scroll bar. `hooks/useScene.ts` fetches GSAP only when a visitor comes near a scene. On low or narrow windows, and with less motion, they are plain cards. The conditions in `SCENE` and in the CSS must match.
- `components/trades/`: the pictures at the top of the four industry pages play by themselves until someone touches them (`hooks/usePlay.ts`).
- `components/layout/PageTurn.tsx`: pages slide in under the header, drawn by the browser.
- Rows of buttons are real radio buttons (`components/ui/Choice.tsx`). The gold marker that glides to the choice is in `app/globals.css`.
- Installed but not used yet: `motion`, `lottie-react`, `recharts`, `react-countup`, `sonner`, `class-variance-authority`, `tailwind-merge`. They add nothing to the pages until something imports them.

# Yaa-ERP
