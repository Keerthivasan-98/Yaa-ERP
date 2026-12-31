import { NextResponse } from 'next/server';
import inside from './hosting/launch/inside.json';
import template from './hosting/launch/page.html' with { type: 'text' };
import { LAUNCH_AT } from './lib/launch';
import { SITE } from './lib/site';

/** The countdown page, with everything of the launch inside it, so nothing of it has an address of its own. */
const page = Object.entries({
  NAME: SITE.name,
  DESCRIPTION: SITE.metaDescription,
  URL: SITE.url,
  ...inside,
  TEST: 'false',
}).reduce((html, [name, value]) => html.replaceAll(`{{${name}}}`, () => value), template as string);

/** On Vercel’s live address and in `npm run dev`, every page is the countdown until the launch. Vercel’s preview deployments show the website. The clock of the server decides. After it, this does nothing. On cPanel, hosting/launch/gate.php does the same. */
export function proxy() {
  const left = LAUNCH_AT - Date.now();
  if (left <= 0 || process.env.VERCEL_ENV === 'preview') return NextResponse.next();
  return new NextResponse(
    page.replace('{{LEFT}}', () => (left / 1000).toFixed(2)),
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Launch': 'waiting' } },
  );
}

/** Pages only: no forms, files, or the picture for shared links. */
export const config = { matcher: ['/((?!api/|_next/|opengraph-image$|.*\\.).*)'] };
