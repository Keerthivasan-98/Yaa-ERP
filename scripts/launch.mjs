// The countdown page of the launch. scripts/cpanel.mjs puts it in front of the website, and scripts/launch-try.mjs shows it on this computer.
import { readdirSync, readFileSync } from 'node:fs';
import { SITE } from '../lib/site.ts';

export const LAUNCH_AT = Date.parse('2027-01-01T00:00:00+05:30');

/** The page, still with {{LEFT}} (seconds) and {{TEST}} (true or false) in it. The font comes from the build in `out`. */
export const launchPage = (url) => {
  const font = readdirSync('out/_next/static/media').find((name) => /-s\.p\..*woff2$/.test(name));
  if (!font) throw new Error('The font of the website was not found in out/_next/static/media.');
  const words = { NAME: SITE.name, DESCRIPTION: SITE.metaDescription, URL: url, FONT: `/_next/static/media/${font}` };
  return Object.entries(words).reduce(
    (html, [name, value]) => html.replaceAll(`{{${name}}}`, value),
    readFileSync('hosting/launch/page.html', 'utf8'),
  );
};
