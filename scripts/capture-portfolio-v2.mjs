import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const base = process.env['PORTFOLIO_PREVIEW_URL'] ?? 'http://localhost:3001';
const output = path.resolve('docs/portfolio-v2/M4.5/evidence/full-site');
await mkdir(output, { recursive: true });

const routes = [
  '/',
  '/projects',
  '/projects/screen-recorder',
  '/projects/portfolio',
  '/projects/nimbule',
  '/projects/retenqo',
  '/projects/google-health-mcp',
  '/projects/velox-camera',
  '/projects/codeaudit',
  '/projects/saafsky',
  '/projects/gemma-control',
  '/about',
  '/lab',
  '/writing',
  '/writing/inside-a-recording-pipeline',
  '/now',
  '/resume',
  '/achievements',
  '/contact',
  '/services',
];
const mobileRoutes = [
  '/',
  '/projects',
  '/projects/screen-recorder',
  '/projects/portfolio',
  '/projects/nimbule',
  '/projects/google-health-mcp',
  '/projects/velox-camera',
  '/lab',
  '/writing/inside-a-recording-pipeline',
];
const failures = [];
const browser = await chromium.launch({ headless: true });

function addPageDiagnostics(page, label) {
  page.on('pageerror', (error) => failures.push(`${label}: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error')
      failures.push(`${label} console: ${message.text()}`);
  });
}

for (const theme of ['light', 'dark']) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    colorScheme: theme,
    deviceScaleFactor: 1,
  });
  await context.addInitScript(
    (value) => localStorage.setItem('portfolio-theme', value),
    theme,
  );

  for (const route of routes) {
    const page = await context.newPage();
    const label = `${theme} ${route}`;
    addPageDiagnostics(page, label);
    const response = await page.goto(new URL(route, base).toString(), {
      waitUntil: 'networkidle',
    });
    await page.addStyleTag({
      content: 'nextjs-portal { display: none !important; }',
    });
    if (!response?.ok()) failures.push(`${label}: HTTP ${response?.status()}`);
    if ((await page.locator('main#main-content').count()) !== 1)
      failures.push(`${label}: expected one main landmark`);
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
    )
      failures.push(`${label}: horizontal overflow`);
    const brokenImages = await page
      .locator('img')
      .evaluateAll(
        (images) =>
          images.filter((image) => !image.complete || image.naturalWidth === 0)
            .length,
      );
    if (brokenImages) failures.push(`${label}: ${brokenImages} broken images`);

    if (theme === 'light') {
      const links = await page
        .locator('a[href^="/"]')
        .evaluateAll((anchors) => [
          ...new Set(
            anchors
              .map((anchor) => anchor.getAttribute('href')?.split('#')[0])
              .filter(Boolean),
          ),
        ]);
      for (const href of links) {
        const linkResponse = await page.request.get(
          new URL(href, base).toString(),
        );
        if (linkResponse.status() >= 400)
          failures.push(
            `${label}: internal link ${href} HTTP ${linkResponse.status()}`,
          );
      }
    }

    const accessibility = await new AxeBuilder({ page }).analyze();
    for (const violation of accessibility.violations) {
      failures.push(
        `${label}: axe ${violation.id} (${violation.impact}) ${violation.nodes.map((node) => `${node.target.join(' ')} ${node.failureSummary ?? ''}`).join(', ')}`,
      );
    }

    if (theme === 'light') {
      const stem =
        route === '/' ? 'home' : route.slice(1).replaceAll('/', '--');
      await page.screenshot({
        path: path.join(output, `${stem}-desktop-light-full.png`),
        fullPage: true,
        animations: 'disabled',
      });
    } else {
      const stem =
        route === '/' ? 'home' : route.slice(1).replaceAll('/', '--');
      await page.screenshot({
        path: path.join(output, `${stem}-desktop-dark-full.png`),
        fullPage: true,
        animations: 'disabled',
      });
    }

    if (route === '/') {
      if (
        theme === 'dark' &&
        (await page.locator('html').getAttribute('data-theme')) !== 'dark'
      )
        failures.push('dark theme did not apply');
      const themeSelector = page.locator('.theme-select');
      await themeSelector.selectOption(theme === 'dark' ? 'light' : 'dark');
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      await page.waitForFunction(
        (value) =>
          document.documentElement.getAttribute('data-theme') === value,
        nextTheme,
      );
    }

    if (route === '/projects/retenqo' && theme === 'light') {
      const trigger = page.locator('.media-viewer-trigger');
      await trigger.click();
      if (!(await page.locator('.media-viewer[open]').count()))
        failures.push('project image dialog did not open');
      await page.getByRole('button', { name: /close expanded image/i }).click();
      if (await page.locator('.media-viewer[open]').count())
        failures.push('project image dialog did not close');
    }

    if (route === '/writing/inside-a-recording-pipeline' && theme === 'light') {
      if (
        !(await page
          .getByRole('progressbar', { name: /reading progress/i })
          .count())
      )
        failures.push('article reading progress is missing');
      if (!(await page.getByRole('button', { name: /copy code/i }).count()))
        failures.push('MDX code copy control is missing');
    }
    await page.close();
  }

  for (const route of mobileRoutes) {
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 844 });
    const label = `${theme} 390px ${route}`;
    addPageDiagnostics(page, label);
    const response = await page.goto(new URL(route, base).toString(), {
      waitUntil: 'networkidle',
    });
    await page.addStyleTag({
      content: 'nextjs-portal { display: none !important; }',
    });
    if (!response?.ok()) failures.push(`${label}: HTTP ${response?.status()}`);
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
    )
      failures.push(`${label}: horizontal overflow`);
    if (route === '/' || route === '/projects') {
      const accessibility = await new AxeBuilder({ page }).analyze();
      for (const violation of accessibility.violations)
        failures.push(`${label}: axe ${violation.id} (${violation.impact})`);
    }
    const stem = route === '/' ? 'home' : route.slice(1).replaceAll('/', '--');
    await page.screenshot({
      path: path.join(output, `${stem}-mobile-${theme}-viewport.png`),
      animations: 'disabled',
    });
    await page.screenshot({
      path: path.join(output, `${stem}-mobile-${theme}-full.png`),
      fullPage: true,
      animations: 'disabled',
    });
    if (route === '/') {
      const menu = page.locator('.mobile-menu');
      if (await menu.count()) {
        await menu.locator('summary').click();
        if (!(await menu.locator('.mobile-menu-panel a').first().isVisible()))
          failures.push(`${label}: mobile navigation did not open`);
      }
    }
    await page.close();
  }
  await context.close();
}

const noJsContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  javaScriptEnabled: false,
});
const noJsPage = await noJsContext.newPage();
const noJsResponse = await noJsPage.goto(new URL('/', base).toString(), {
  waitUntil: 'domcontentloaded',
});
if (
  !noJsResponse?.ok() ||
  !(await noJsPage.getByRole('heading', { name: /Priyanshu Chawda/i }).count())
)
  failures.push('home content is not present without JavaScript');
await noJsContext.close();
await browser.close();

if (failures.length) {
  process.stderr.write(`${failures.join('\n')}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(
    `Verified ${routes.length} routes in two themes, ${mobileRoutes.length} mobile route layouts, theme/navigation/media controls, and no-JavaScript homepage. Screenshots: ${output}\n`,
  );
}
