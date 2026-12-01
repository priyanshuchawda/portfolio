import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const baseUrl = process.env.RESUME_BASE_URL ?? 'http://127.0.0.1:3016';
const publicSiteUrl = new URL(
  process.env.RESUME_SITE_URL ?? 'https://priyanshuworks.tech',
);
if (
  publicSiteUrl.protocol !== 'https:' ||
  /localhost|127\.0\.0\.1/i.test(publicSiteUrl.hostname)
) {
  throw new Error('RESUME_SITE_URL must be the public HTTPS origin.');
}
const outputDirectory = path.join(projectRoot, 'public', 'documents');
const outputPath = path.join(outputDirectory, 'priyanshu-chawda-resume.pdf');
const resumeProjects = [
  'screen-recorder',
  'nimbule',
  'google-health-mcp',
  'gemma-control',
];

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
  await page.evaluate(
    ({ publicOrigin, selectedProjects }) => {
      const projectList = document.querySelector('.resume-project-list');
      if (!projectList) throw new Error('Résumé project list was not found.');

      const projects = [
        ...projectList.querySelectorAll('[data-resume-project]'),
      ];
      for (const project of projects) {
        const slug = project.getAttribute('data-resume-project');
        if (!slug || !selectedProjects.includes(slug)) {
          project.remove();
          continue;
        }
        projectList.append(project);
      }

      for (const anchor of document.querySelectorAll(
        '.resume-page a[href^="/"]',
      )) {
        anchor.href = new URL(anchor.getAttribute('href'), publicOrigin).href;
      }

      document.querySelector('.resume-page')?.classList.add('resume-pdf');
    },
    { publicOrigin: publicSiteUrl.origin, selectedProjects: resumeProjects },
  );
  await page.emulateMedia({ media: 'print' });
  await page.addStyleTag({
    content: `
      @media print {
        @page { size: A4; margin: 9mm 12mm; }
        .resume-pdf { font-size: 10pt !important; line-height: 1.28 !important; }
        .resume-pdf .page-intro { padding-bottom: 5pt !important; }
        .resume-pdf .page-intro h1 { font-size: 24pt !important; }
        .resume-pdf .resume-section { padding-block: 4pt !important; }
        .resume-pdf .resume-education-row {
          flex-direction: row !important;
          align-items: flex-start !important;
          gap: 14pt !important;
        }
        .resume-pdf .resume-education-row > p {
          margin: 0 !important;
          text-align: right !important;
        }
        .resume-pdf .resume-section > h2,
        .resume-pdf .resume-section-heading h2 { font-size: 11pt !important; }
        .resume-pdf .resume-project { padding-block: 3pt !important; }
        .resume-pdf .resume-project p { font-size: 9pt !important; }
        .resume-pdf a { color: #111 !important; }
      }
    `,
  });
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
