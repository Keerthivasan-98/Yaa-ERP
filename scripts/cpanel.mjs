// npm run build:cpanel
// Makes the website as plain files in `out`, adds what an Apache host needs, and packs it for cPanel’s File Manager.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { CHOSEN, CONFIRM, SUBJECT, TODO } from '../content/mail.ts';
import { DEMO_TOPICS } from '../content/demo.ts';
import { SITE } from '../lib/site.ts';
import { COLOR } from '../lib/tokens.ts';

const url = (process.env.NEXT_PUBLIC_SITE_URL || 'https://yaaerp.com').replace(/\/$/, '');
const ZIP = 'yaa-erp-cpanel.zip';

rmSync('out', { recursive: true, force: true });
rmSync(ZIP, { force: true });
const build = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, PLAIN_FILES: '1', NEXT_PUBLIC_SITE_URL: url },
});
if (build.status) process.exit(build.status);

cpSync('hosting/cpanel', 'out', { recursive: true });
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

// Windows has a tar that writes zip files with the slashes that Linux expects.
try {
  if (process.platform === 'win32')
    execFileSync(`${process.env.SystemRoot}\\System32\\tar.exe`, ['-a', '-c', '-f', ZIP, '-C', 'out', '.']);
  else execFileSync('zip', ['-qr', `../${ZIP}`, '.'], { cwd: 'out' });
} catch (e) {
  console.warn(`The zip file was not made: ${e.message}`);
}
console.log(`\nReady for ${url}\n  out${existsSync(ZIP) ? `\n  ${ZIP}, to upload and extract in cPanel` : ''}`);
