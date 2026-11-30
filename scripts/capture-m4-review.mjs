import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const output = 'docs/portfolio-v2/M4/evidence/screenshots';
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const desktop = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await desktop.newPage();

await page.goto('http://127.0.0.1:3010/', { waitUntil: 'networkidle' });
await page.screenshot({ path: `${output}/home-desktop.png`, fullPage: true });
await page.getByLabel('Color theme').selectOption('dark');
await page.screenshot({ path: `${output}/home-dark.png`, fullPage: true });

await page.setViewportSize({ width: 390, height: 844 });
await page.getByLabel('Color theme').selectOption('light');
await page.goto('http://127.0.0.1:3010/', { waitUntil: 'networkidle' });
await page.screenshot({ path: `${output}/home-mobile.png`, fullPage: true });

await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto('http://127.0.0.1:3010/projects/screen-recorder', {
  waitUntil: 'networkidle',
});
await page.screenshot({
  path: `${output}/screen-recorder-desktop.png`,
  fullPage: true,
});

await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({
  path: `${output}/screen-recorder-mobile.png`,
  fullPage: true,
});

await browser.close();
