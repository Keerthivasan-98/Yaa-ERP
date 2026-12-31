// npm run build:cpanel https://your-domain
// Makes the website as plain files in `out`, adds what an Apache host needs, and packs it for cPanel’s File Manager.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CHOSEN, CONFIRM, SUBJECT, TODO } from '../content/mail.ts';
import { DEMO_TOPICS } from '../content/demo.ts';
import { SITE } from '../lib/site.ts';
import { COLOR } from '../lib/tokens.ts';

// The address goes into the search links, the sitemap, the emails and .htaccess, so it is asked for and never guessed.
if (existsSync('.env.local')) process.loadEnvFile('.env.local');
const given = process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL || '';
const address = /^https?:\/\//.test(given) && URL.canParse(given) ? new URL(given) : null;
if (!address || address.pathname !== '/') {
  console.error(
    `${given ? `“${given}” can’t be used.` : 'Which address will the website have?'} Give the full one, without a folder:\n\n  npm run build:cpanel https://your-domain\n\nOr set NEXT_PUBLIC_SITE_URL in .env.local once.`,
  );
  process.exit(1);
}
const url = address.origin;
/** A build for this computer only. Uploaded, its links and share picture would point to localhost. */
const preview = address.hostname === 'localhost';
const ZIP = 'yaa-erp-cpanel.zip';

rmSync('out', { recursive: true, force: true });
rmSync(ZIP, { force: true });
const build = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, PLAIN_FILES: '1', NEXT_PUBLIC_SITE_URL: url },
});
if (build.status) process.exit(build.status);

// On Windows, Next.js saves `__next.demo.__PAGE__.txt` as `__next.demo/__PAGE__.txt`. The browser asks for the name with dots.
for (const entry of readdirSync('out', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const named = path.replace(/__next\..*$/, (name) => name.replace(/[\\/]/g, '.'));
  if (named !== path) renameSync(path, named);
}
// The folders that are now empty
for (const entry of readdirSync('out', { recursive: true, withFileTypes: true }))
  if (entry.isDirectory() && entry.name.startsWith('__next.'))
    rmSync(join(entry.parentPath, entry.name), { recursive: true, force: true });

cpSync('hosting/cpanel', 'out', { recursive: true });
writeFileSync('out/.htaccess', readFileSync('out/.htaccess', 'utf8').replaceAll('SITE_HOST', address.host));
const words = {
  site: { name: SITE.name, email: SITE.email, url },
  color: COLOR,
  subject: SUBJECT,
  todo: TODO,
  chosen: CHOSEN,
  confirm: CONFIRM,
  topics: DEMO_TOPICS.map(({ name, bring }) => ({ name, bring })),
};
writeFileSync(
  'out/api/words.php',
  `<?php\n// Made by scripts/cpanel.mjs from content/mail.ts. Change it there.\nreturn json_decode(<<<'WORDS'\n${JSON.stringify(words)}\nWORDS\n, true);\n`,
);

if (preview) {
  console.log(`\nA preview for ${url}, in out. Don’t upload it: build again with the address of the website.`);
  process.exit();
}

// Windows has a tar that writes zip files with the slashes that Linux expects.
try {
  if (process.platform === 'win32')
    execFileSync(`${process.env.SystemRoot}\\System32\\tar.exe`, ['-a', '-c', '-f', ZIP, '-C', 'out', '.']);
  else execFileSync('zip', ['-qr', `../${ZIP}`, '.'], { cwd: 'out' });
} catch (e) {
  console.warn(`The zip file was not made: ${e.message}`);
}
console.log(`\nReady for ${url}\n  out${existsSync(ZIP) ? `\n  ${ZIP}, to upload and extract in cPanel` : ''}`);
