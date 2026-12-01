import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const baseUrl = process.env.RESUME_BASE_URL ?? 'http://127.0.0.1:3016';
const outputDirectory = path.join(projectRoot, 'public', 'documents');
const outputPath = path.join(outputDirectory, 'priyanshu-chawda-resume.pdf');

await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({
    viewport: { width: 1100, height: 1400 },
    deviceScaleFactor: 1,
  });
  const response = await page.goto(`${baseUrl}/resume`, {
    waitUntil: 'networkidle',
    timeout: 60_000,
  });

  if (!response?.ok()) {
    throw new Error(
      `Résumé page request failed: ${response?.status() ?? 'no response'}`,
    );
  }

  await page.getByRole('heading', { name: 'Priyanshu Chawda' }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '12mm', right: '13mm', bottom: '12mm', left: '13mm' },
  });

  const pdf = await stat(outputPath);
  if (pdf.size < 5_000) {
    throw new Error(
      `Generated résumé PDF is unexpectedly small (${pdf.size} bytes).`,
    );
  }

  process.stdout.write(
    `Generated ${path.relative(projectRoot, outputPath)} (${pdf.size} bytes)\n`,
  );
} finally {
  await browser.close();
}
