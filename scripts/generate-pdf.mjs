import { chromium } from 'playwright';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const port = 4178;
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
};

const server = http.createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
    let relativePath = decodeURIComponent(pathname);
    if (relativePath === '/') relativePath = '/index.html';
    if (relativePath.endsWith('/')) relativePath += 'index.html';
    if (!path.extname(relativePath)) relativePath += '/index.html';

    const filePath = path.resolve(dist, `.${relativePath}`);
    if (!filePath.startsWith(dist)) {
      response.writeHead(403).end();
      return;
    }

    const data = await readFile(filePath);
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(filePath)] ?? 'application/octet-stream',
    });
    response.end(data);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));

try {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/`, {
    waitUntil: 'networkidle',
  });
  await page.pdf({
    path: path.join(dist, 'Joshua-Mondragon-Resume.pdf'),
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log('Generated dist/Joshua-Mondragon-Resume.pdf');
} finally {
  server.close();
}
