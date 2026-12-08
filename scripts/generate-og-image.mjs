import { chromium } from 'playwright';
import { rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const previewDirectory = path.join(dist, 'og-image-preview');
const previewFile = path.join(previewDirectory, 'index.html');
const imageFile = path.join(dist, 'og-image.png');

const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto(pathToFileURL(previewFile).href, { waitUntil: 'load' });
  await page.locator('#og-image').screenshot({ path: imageFile });
} finally {
  await browser.close();
  await rm(previewDirectory, { recursive: true, force: true });
}

console.log('Generated dist/og-image.png');
