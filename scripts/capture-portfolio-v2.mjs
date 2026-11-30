import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const baseUrl = process.env['PORTFOLIO_URL'] ?? 'http://localhost:3001';
const evidenceDir = 'docs/portfolio-v2/M3/evidence/screenshots';
await mkdir(evidenceDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const results = [];
const failures = [];

for (const target of [
  {
    path: '/',
    name: 'home-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/',
    name: 'home-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/',
    name: 'home-dark',
    width: 1440,
    height: 1000,
    colorScheme: 'dark',
    fullPage: true,
  },
  {
    path: '/projects/screen-recorder',
    name: 'screen-recorder-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/retenqo',
    name: 'retenqo-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/retenqo',
    name: 'retenqo-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/google-health-mcp',
    name: 'google-health-mcp-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/codeaudit',
    name: 'codeaudit-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/saafsky',
    name: 'saafsky-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/gemma-control',
    name: 'gemma-control-desktop',
    width: 1440,
    height: 1000,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects/screen-recorder',
    name: 'screen-recorder-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/projects',
    name: 'work-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/about',
    name: 'about-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/writing',
    name: 'writing-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/writing/what-are-mcp-servers',
    name: 'article-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/lab',
    name: 'lab-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/now',
    name: 'now-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    path: '/resume',
    name: 'resume-mobile',
    width: 390,
    height: 844,
    colorScheme: 'light',
    fullPage: true,
  },
]) {
  const context = await browser.newContext({
    viewport: { width: target.width, height: target.height },
    colorScheme: target.colorScheme,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  page.on('console', (message) => {
    if (message.type() === 'error')
      failures.push(`${target.name}: console ${message.text()}`);
  });
  page.on('pageerror', (error) =>
    failures.push(`${target.name}: page ${error.message}`),
  );
  page.on('requestfailed', (request) =>
    failures.push(
      `${target.name}: request ${request.url()} ${request.failure()?.errorText ?? ''}`,
    ),
  );
  const response = await page.goto(`${baseUrl}${target.path}`, {
    waitUntil: 'networkidle',
  });
  const axe = await new AxeBuilder({ page }).analyze();
  const viewport = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
    h1Count: document.querySelectorAll('h1').length,
    title: document.title,
    description:
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute('content') ?? '',
    canonical:
      document.querySelector('link[rel="canonical"]')?.getAttribute('href') ??
      '',
  }));
  await page.screenshot({
    path: `${evidenceDir}/${target.name}.png`,
    fullPage: target.fullPage,
    animations: 'disabled',
  });
  results.push({
    ...target,
    status: response?.status() ?? null,
    ...viewport,
    axeViolations: axe.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      count: nodes.length,
    })),
  });
  if (response?.status() !== 200)
    failures.push(`${target.name}: HTTP ${response?.status()}`);
  if (viewport.width !== viewport.scrollWidth)
    failures.push(
      `${target.name}: horizontal overflow ${viewport.width} < ${viewport.scrollWidth}`,
    );
  if (viewport.h1Count !== 1)
    failures.push(`${target.name}: expected one h1, got ${viewport.h1Count}`);
  if (axe.violations.length)
    failures.push(`${target.name}: ${axe.violations.length} axe violations`);
  await context.close();
}

await writeFile(
  `${evidenceDir}/browser-results.json`,
  `${JSON.stringify({ baseUrl, capturedAt: new Date().toISOString(), results, failures }, null, 2)}\n`,
);
await browser.close();
if (failures.length) process.exitCode = 1;
