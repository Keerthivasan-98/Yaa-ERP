// The countdown page of the launch. scripts/cpanel.mjs puts it in front of the website, and scripts/launch-try.mjs shows it on this computer.
import { readFileSync } from 'node:fs';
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
