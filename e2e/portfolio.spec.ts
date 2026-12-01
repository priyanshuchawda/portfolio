import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('homepage identity, theme control, and compact navigation work', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: /Priyanshu Chawda/ }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: /View selected work/i }),
  ).toHaveAttribute('href', '#selected-projects');
  await page.getByRole('button', { name: 'Use dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Use light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(errors).toEqual([]);
});

test('skip link, theme control, and native mobile navigation work by keyboard', async ({
  page,
}) => {
  await page.goto('/');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);

  const darkThemeButton = page.getByRole('button', { name: 'Use dark theme' });
  await darkThemeButton.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileMenu = page.locator('.mobile-menu');
  await mobileMenu.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(mobileMenu).toHaveJSProperty('open', true);
});

test('case study and MDX article expose expected media and content', async ({
  page,
}) => {
  await page.goto('/projects/screen-recorder');
  await expect(
    page.getByRole('heading', { level: 1, name: 'ScreenRecorder' }),
  ).toBeVisible();
  await expect(
    page.getByRole('figure').getByText(/Simplified architecture/),
  ).toBeVisible();
  await page.goto('/writing/inside-a-recording-pipeline');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Inside a real-time recording pipeline',
  );
  await expect(
    page.getByRole('heading', { name: 'Start with the boundaries' }),
  ).toBeVisible();
  await expect(page.locator('pre code')).toContainText(
    'Windows Graphics Capture',
  );
  await expect(page.getByRole('table')).toBeVisible();
});

test('home and primary case study have no serious automated accessibility issues', async ({
  page,
}) => {
  for (const path of ['/', '/projects/screen-recorder']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});

test('RSS contains the current writing registry', async ({ request }) => {
  const response = await request.get('/feed.xml');
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/rss+xml');
  expect(await response.text()).toContain(
    'Inside a real-time recording pipeline',
  );
});

test('every sitemap URL resolves to a successful page', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => new URL(match[1]!).pathname,
  );
  expect(urls.length).toBeGreaterThan(10);
  for (const path of urls) {
    const response = await request.get(path);
    expect(response.status(), `${path} should resolve`).toBe(200);
  }
});

test('retired design-concept routes are not part of the release', async ({
  request,
}) => {
  for (const path of [
    '/design-concepts',
    '/design-concepts/precision',
    '/design-concepts/journal',
    '/design-concepts/workbench',
  ]) {
    const response = await request.get(path);
    expect(response.status(), `${path} should be retired`).toBe(404);
  }
});

test('article remains readable with JavaScript disabled', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/writing/inside-a-recording-pipeline');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Inside a real-time recording pipeline',
  );
  await expect(page.getByText(/The stop boundary matters/)).toBeVisible();
  await context.close();
});

test('mobile layout has no horizontal document overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const dimensions = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await page.getByText('Menu').click();
  await expect(
    page.locator('.mobile-menu-panel').getByRole('link', { name: 'Résumé' }),
  ).toBeVisible();
});
