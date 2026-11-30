# M4 implementation checkpoint

Date: 2026-11-30  
Branch: `portfolio-v2/m4-visual-content`  
Base: public-safe M3 commit `2e8e397`

## Delivered in this checkpoint

- Reworked the homepage introduction to put Priyanshu Chawda's full name, degree
  status and expected 2028 graduation up front. Replaced the orbital
  illustration with a concise current-work note.
- Added authentic public visuals: the Screen Recorder 0.3.9 release screenshot
  with the personal output path cropped out, and a dated capture of the public
  SaafSky dashboard. No synthetic application UI was presented as a screenshot.
- Added a labeled Screen Recorder architecture diagram and a
  public-evidence-based MDX article. The Next.js MDX pipeline uses serializable
  plugin names, GFM, heading anchors and Shiki; the fixture is statically
  generated through Turbopack.
- Consolidated the six current public case-study summaries into a Zod-validated
  study registry used by homepage cards and the selected-project index. Kept
  legacy project routes and added an archive so those URLs remain discoverable.
- Added system/light/dark selection, mobile navigation for Lab, Now, Résumé and
  Contact, a personal SVG icon, RSS generated from the writing registry and
  typed `SoftwareSourceCode` JSON-LD for study pages.
- Removed unsupported single-language `hreflang` declarations and meta-keyword
  output. Sitemap entries no longer claim a shared last-modified date for pages
  without page-specific evidence.
- Added Playwright regression coverage for navigation, themes, project imagery,
  MDX, RSS, JavaScript-disabled article reading, axe checks and every sitemap
  URL.

Private-derived PIDFactory and Nimbule material remains absent from this public
branch. The two collected images are public-safe; original screenshots for
Retenqo, Google Health MCP, CodeAudit and GemmaControl were not found and were
not fabricated.

## Verification

| Check                       |                                                                        Result |
| --------------------------- | ----------------------------------------------------------------------------: |
| Production build            |       Pass; 50 routes generated, including MDX article, RSS, sitemap and icon |
| TypeScript 7                |                                                                          Pass |
| Oxlint                      |                                                     Pass with warnings denied |
| Oxfmt                       |                                                                          Pass |
| Vitest                      |                                                                    41/41 pass |
| Playwright                  |                        14/14 pass across desktop Chromium and mobile Chromium |
| axe-core                    | Zero violations on homepage and Screen Recorder case study in tested contexts |
| Sitemap URL response check  |                                             All listed URLs returned HTTP 200 |
| JavaScript-disabled reading |                                   MDX article title and body remain available |
| Full dependency audit       |                                             No known vulnerabilities reported |
| Production dependency audit |                                             No known vulnerabilities reported |

### Lighthouse lab snapshot

Measured against the local production build on 2026-11-30 with Lighthouse 13.6.0
and headless Chromium. These are single-run lab results from this Windows
machine; they are not field Core Web Vitals or CrUX data.

| Form factor    | Performance | Accessibility | Best practices | SEO |   FCP |   LCP | CLS |    TBT | Transfer |
| -------------- | ----------: | ------------: | -------------: | --: | ----: | ----: | --: | -----: | -------: |
| Desktop preset |         100 |           100 |            100 | 100 | 0.3 s | 0.3 s |   0 |   0 ms |  290 KiB |
| Mobile preset  |          89 |           100 |            100 | 100 | 0.8 s | 0.8 s |   0 | 430 ms |  273 KiB |

The mobile performance score misses the proposed 95 target. Lighthouse recorded
a longest main-thread task of about 414 ms on the document and 272 ms in a
Next.js JavaScript chunk during this run. Investigate with repeat runs and
profiling before optimizing; one lab run is noisy and does not establish
real-user INP.

## Still open

- Mobile Lighthouse performance needs repeat measurements and JavaScript
  profiling.
- Detailed case studies for all projects still share some template structure;
  richer project-specific evidence depends on collecting more authentic
  screenshots and diagrams.
- No authentic product screenshots were found for Retenqo, Google Health MCP,
  CodeAudit or GemmaControl.
- The legacy `src/data/projects.ts` model remains necessary for retained older
  routes, so the entire historical content model is not yet consolidated.
- `public/llms.txt` and `public/ai-profile.json` remain separate manually
  maintained resources; they should be reconciled with the authoritative content
  registry in a later pass.
- Search crawler permissions were preserved. Model-training crawler preferences
  were not changed.
- No hosted deployment, indexing request or webmaster dashboard was accessed.

## Evidence

- Screenshots: `evidence/screenshots/`
- Lighthouse JSON: `evidence/reports/`
- Persistent browser checks: `../../../e2e/portfolio.spec.ts`
- Local preview: `http://127.0.0.1:3010`
