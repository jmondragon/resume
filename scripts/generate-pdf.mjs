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
    const pathFromDist = path.relative(dist, filePath);
    if (pathFromDist.startsWith('..') || path.isAbsolute(pathFromDist)) {
      response.writeHead(403).end();
      return;
    }

    const data = await readFile(filePath);
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(filePath)] ?? 'application/octet-stream',
    });
    response.end(data);
  } catch (error) {
    if (error instanceof URIError) {
      response.writeHead(400).end('Bad request');
      return;
    }

    if (
      error instanceof Error &&
      'code' in error &&
      (error.code === 'ENOENT' || error.code === 'ENOTDIR')
    ) {
      response.writeHead(404).end('Not found');
      return;
    }

    console.error('Unable to serve built file', error);
    response.writeHead(500).end('Internal server error');
  }
});

await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));

try {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/`, {
      waitUntil: 'networkidle',
    });
    await page.pdf({
      path: path.join(dist, 'Josh-Mondragon-Resume.pdf'),
      format: 'Letter',
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log('Generated dist/Josh-Mondragon-Resume.pdf');
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
