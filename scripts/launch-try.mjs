// npm run launch:try
// Shows the launch on this computer, with a countdown of 10 seconds: http://localhost:3200
// The countdown starts when the page is first opened. After it, the website opens and the countdown never comes back, as on the real day.
// To see it again, open /again, or /again/90 for 90 seconds. It needs `out`, from npm run build:cpanel. The forms do not work here.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { launchPage } from './launch.mjs';

const PORT = 3200;
const TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/json',
  '.xml': 'text/xml',
};
let seconds = 10;
let opensAt = 0;

const page = launchPage(`http://localhost:${PORT}`);

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  const again = path.match(/^\/again(?:\/(\d+))?$/);
  if (again) {
    seconds = Number(again[1] || 10);
    opensAt = 0;
    return response.writeHead(302, { Location: '/', 'Cache-Control': 'no-store' }).end();
  }
  const isPage = !extname(path) && path !== '/opengraph-image';
  if (isPage) {
    opensAt ||= Date.now() + seconds * 1000;
    const left = (opensAt - Date.now()) / 1000;
    if (left > 0) {
      response.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Launch': 'waiting',
      });
      return response.end(page.replace('{{LEFT}}', left.toFixed(2)).replace('{{TEST}}', 'true'));
    }
  }
  let file = join('out', path === '/' ? 'index.html' : isPage ? `${path.replace(/\/$/, '')}.html` : path);
  if (path.startsWith('/launch/')) file = join('hosting', path);
  const found = !path.includes('..') && existsSync(file) && statSync(file).isFile();
  if (!found) file = 'out/404.html';
  const type = path === '/opengraph-image' ? 'image/png' : TYPES[extname(file)] || 'application/octet-stream';
  response.writeHead(found ? 200 : 404, {
    'Content-Type': type.startsWith('text') ? `${type}; charset=utf-8` : type,
    'Cache-Control': 'no-cache',
  });
  createReadStream(file).pipe(response);
}).listen(PORT, () =>
  console.log(`Open http://localhost:${PORT}\nTo see the countdown again: http://localhost:${PORT}/again`),
);
