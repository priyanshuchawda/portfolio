import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const concepts = ['precision', 'journal', 'workbench'] as const;

test('three concept previews are responsive, accessible, and noindex', async ({
  page,
}) => {
  for (const concept of concepts) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/design-concepts/${concept}`);
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex/,
    );

    const dimensions = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(
      dimensions.document,
      `${concept} should not overflow horizontally`,
    ).toBeLessThanOrEqual(dimensions.viewport);

    for (const theme of ['Light', 'Dark']) {
      await page.getByRole('button', { name: theme }).click();
      await page.waitForTimeout(400);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const accessibilityIssues = results.violations.flatMap((violation) =>
        violation.nodes.map((node) => {
          const contrast = node.any.find(
            (check) => check.id === 'color-contrast',
          );
          return {
            rule: violation.id,
            target: node.target.join(', '),
            foreground: contrast?.data?.['fgColor'],
            background: contrast?.data?.['bgColor'],
            ratio: contrast?.data?.['contrastRatio'],
          };
        }),
      );
      expect(
        accessibilityIssues,
        `${concept} ${theme.toLowerCase()} accessibility: ${JSON.stringify(accessibilityIssues)}`,
      ).toEqual([]);
    }
  }
});

test('workbench selector, illustrative control, and theme buttons respond', async ({
  page,
}) => {
  await page.goto('/design-concepts/workbench');
  await page.getByRole('button', { name: /Nimbule/ }).click();
  await expect(page.getByRole('heading', { level: 3 })).toHaveText('Nimbule');
  await expect(page.getByRole('button', { name: /Nimbule/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await page.getByRole('slider', { name: /PIPELINE EXPLORER/ }).focus();
  await page.keyboard.press('End');
  await expect(page.locator('.console-meter > div b')).toHaveText('100%');

  await page.getByRole('button', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Dark' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('concept preview routes are excluded from the public sitemap', async ({
  request,
}) => {
  const response = await request.get('/sitemap.xml');
  expect(response.ok()).toBeTruthy();
  const xml = await response.text();
  expect(xml).not.toContain('/design-concepts');
});
