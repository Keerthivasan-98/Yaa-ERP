// The countdown page of the launch. scripts/cpanel.mjs puts it in front of the website, and scripts/launch-try.mjs shows it on this computer.
import { readFileSync } from 'node:fs';
import { LAUNCH_AT } from '../lib/launch.ts';
import { SITE } from '../lib/site.ts';

/** The font and the photos of the two guests are inside the page, so nothing of the launch has an address of its own. */
const inside = JSON.parse(readFileSync('hosting/launch/inside.json', 'utf8'));

/** The page, still with {{LEFT}} (seconds) and {{TEST}} (true or false) in it. */
export const launchPage = (url) => {
  const words = { NAME: SITE.name, DESCRIPTION: SITE.metaDescription, URL: url, ...inside };
  return Object.entries(words).reduce(
    (html, [name, value]) => html.replaceAll(`{{${name}}}`, value),
    readFileSync('hosting/launch/page.html', 'utf8'),
  );
};

/** The same page for `out` on this computer, where no PHP runs: it counts by the clock of the computer, and then opens the website. */
export const localPage = (url) =>
  launchPage(url)
    .replace(
      '<head>',
      () =>
        `<head><script>if (Date.now() >= ${LAUNCH_AT}) location.replace('../index.html'); window.fetch = async () => new Response('');</script>`,
    )
    .replace('{{LEFT}}', `(${LAUNCH_AT} - Date.now()) / 1000`)
    .replace('{{TEST}}', 'false')
    .replaceAll('/logo-full.png', `data:image/png;base64,${readFileSync('public/logo-full.png', 'base64')}`);

/** Sends a page of `out` to the countdown, on this computer or its own network only. Port 3200 is `npm run launch:try`, which has its own. */
export const localCheck = (depth) =>
  `<script>if (Date.now() < ${LAUNCH_AT} && location.port !== '3200' && /^(localhost|127\\.|10\\.|192\\.168\\.|$)/.test(location.hostname)) { document.documentElement.style.display = 'none'; location.replace(location.protocol === 'file:' ? '${'../'.repeat(depth)}launch/preview.html' : '/launch/preview.html'); }</script>`;
