// UI5 responsive evidence: screenshots + overflow check at 320/375/768/1024/1440.
// Usage: node docs/design/screenshots.mjs [baseURL]
// Serves client/dist via `vite preview` externally, or pass a running URL.
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.argv[2] || 'http://localhost:4173';
const outDir = join(dirname(fileURLToPath(import.meta.url)), 'screenshots');
const widths = [320, 375, 768, 1024, 1440];
const routes = [
  { name: 'home', path: '/' },
  { name: 'generator', path: '/generator' },
  { name: 'roast', path: '/roast' },
  { name: 'privacy', path: '/privacy' },
  { name: 'notfound', path: '/definitely-not-a-page' },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

for (const route of routes) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(base + route.path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return {
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
        overflowX: doc.scrollWidth > doc.clientWidth,
      };
    });
    const file = join(outDir, `${route.name}-${width}.png`);
    await page.screenshot({ path: file, fullPage: false });
    results.push({ route: route.name, width, ...overflow });
    console.log(`${route.name}@${width}: scrollWidth=${overflow.scrollWidth} clientWidth=${overflow.clientWidth} overflowX=${overflow.overflowX}`);
    await page.close();
  }
}

await browser.close();
const bad = results.filter((r) => r.overflowX);
console.log(bad.length ? `\nOVERFLOW on ${bad.length} combo(s)` : '\nNo horizontal overflow at any width/route.');
process.exit(bad.length ? 1 : 0);
