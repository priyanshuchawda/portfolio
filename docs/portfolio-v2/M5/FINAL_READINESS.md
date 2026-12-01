# M5 — Final UI refinement and production readiness

Status: local release candidate reviewed; deployment and indexing remain
disabled.

## Changes

- Restored compact original artwork in the homepage hero without repeating the
  ScreenRecorder diagram.
- Made project status visible and added the latest verified ScreenRecorder
  release evidence to its homepage feature.
- Corrected the Android, web, and API skill links to their relevant case
  studies.
- Updated milestone summaries to lead with released work and test evidence, with
  scope stated alongside each result.
- Built the recruitment PDF from four selected projects while retaining all six
  in the HTML résumé. Internal links in the PDF use the public origin.
- Separated search crawlers, training-preference tokens, and user-requested
  retrieval agents in `robots.ts`; existing permissions are unchanged.
- Deduplicated sitemap project URLs and omitted unverified modification dates.
  Removed the manually assigned `lastUpdated` field from `ai-profile.json` and
  included the retained `/services` route.
- Restricted project `programmingLanguage` structured data to actual programming
  languages.
- Changed deprecated `X-XSS-Protection` to `0`, consistent with
  [MDN's guidance](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-XSS-Protection);
  other existing security headers remain in place.
- Corrected light/dark action-button contrast. Lighthouse reports no contrast
  failures in the final run set.

## Verification

Environment: Windows local production build, Next.js 16.4.6, Chrome, Lighthouse
13.6.0. Lighthouse ran sequentially against `next build` + `next start` on
loopback. These are laboratory measurements, not field data.

| Viewport |           Runs | Performance median (range) | Accessibility | Best practices | SEO | LCP median (range) | TBT median (range) | CLS | Transfer |
| -------- | -------------: | -------------------------: | ------------: | -------------: | --: | -----------------: | -----------------: | --: | -------: |
| Mobile   | 5/5 successful |                95 (91–100) |           100 |            100 | 100 | 0.98 s (0.93–1.38) |    262 ms (78–374) |   0 |  259 KiB |
| Desktop  | 3/3 successful |               100 (99–100) |           100 |            100 | 100 | 0.35 s (0.30–0.36) |        6 ms (5–79) |   0 |  291 KiB |

The mobile LCP median improved from the M4.8 local baseline of 1.06 s to 0.98 s,
while the mobile performance score and TBT regressed from 100 and 25 ms to 95
and 262 ms. A representative trace attributes the largest main-thread share to
style/layout (about 1.37 s) and shows approximately 30 KiB of unused code in one
Next.js chunk and 12 KiB of unused CSS. These are investigation leads from one
trace, not proof that a single asset caused the regression. The current median
misses the earlier stretch targets; further profiling should precede deployment.

Final tests:

- `pnpm build` — passed; 58 prerendered/static routes and one dynamic IndexNow
  route.
- `pnpm typecheck`, `pnpm lint`, `pnpm format:check` — passed.
- `pnpm test` — 42 tests passed.
- `pnpm test:e2e` — 18 tests passed across desktop and mobile Chromium,
  including sitemap routes, no-JavaScript article content, overflow, theme
  selection and axe checks.
- `pnpm audit` and `pnpm audit --prod` — no known vulnerabilities.
- Sitemap endpoint — 28 URLs; E2E confirmed listed URLs resolve.
  `ai-profile.json` contains 23 key pages and no global update timestamp.
- PDF — one A4 page; selectable text, four selected projects and public
  case-study/source links verified with Poppler. No localhost URLs were found.
- Deployment — repository `vercel.json` disables Git-triggered deployments. No
  deployment or indexing request was made.

## Résumé

The full HTML résumé retains all six projects. The one-page PDF selects
ScreenRecorder, Nimbule, Google Health MCP and GemmaControl to preserve readable
text and space for education, skills and contact details.

![Rendered one-page résumé](evidence/screenshots/resume-pdf-a4.png)

## Visual evidence

All screenshots below are local browser captures from the release build; demo
notification content in GemmaControl is synthetic and labelled in the UI.

| Page                           | Desktop                                                                          | Mobile                                                                    |
| ------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Home, light                    | ![Home desktop light](evidence/screenshots/home-desktop-light-firstviewport.png) | ![Home mobile](evidence/screenshots/home-mobile-firstviewport.png)        |
| Home, dark                     | ![Home desktop dark](evidence/screenshots/home-desktop-dark-firstviewport.png)   | ![Home mobile dark](evidence/screenshots/home-mobile-dark.png)            |
| Work                           | ![Work desktop](evidence/screenshots/work-desktop.png)                           | ![Work mobile](evidence/screenshots/work-mobile.png)                      |
| About                          | ![About desktop](evidence/screenshots/about-desktop.png)                         | ![About mobile](evidence/screenshots/about-mobile.png)                    |
| Lab                            | ![Lab desktop](evidence/screenshots/lab-desktop.png)                             |                                                                           |
| Writing                        | ![Writing desktop](evidence/screenshots/writing-desktop.png)                     | ![Writing mobile](evidence/screenshots/writing-mobile.png)                |
| Now                            | ![Now desktop](evidence/screenshots/now-desktop.png)                             |                                                                           |
| Résumé                         | ![Résumé page desktop](evidence/screenshots/resume-desktop.png)                  | ![Résumé page mobile](evidence/screenshots/resume-mobile.png)             |
| Achievements                   | ![Achievements desktop](evidence/screenshots/achievements-desktop.png)           |                                                                           |
| Contact                        | ![Contact desktop](evidence/screenshots/contact-desktop.png)                     | ![Contact mobile](evidence/screenshots/contact-mobile.png)                |
| ScreenRecorder                 | ![ScreenRecorder case study](evidence/screenshots/screen-recorder-desktop.png)   | ![ScreenRecorder mobile](evidence/screenshots/screen-recorder-mobile.png) |
| Nimbule                        | ![Nimbule case study](evidence/screenshots/nimbule-desktop.png)                  |                                                                           |
| Google Health MCP              | ![Google Health MCP case study](evidence/screenshots/health-mcp-desktop.png)     |                                                                           |
| VeloxCamera                    | ![VeloxCamera case study](evidence/screenshots/velox-camera-desktop.png)         |                                                                           |
| GemmaControl                   | ![GemmaControl case study](evidence/screenshots/gemma-control-desktop.png)       |                                                                           |
| Services (retained legacy URL) | ![Services page](evidence/screenshots/services-desktop.png)                      |                                                                           |

## Remaining checks before any deployment

- The repeated local mobile performance median is below the M4.8 baseline;
  profile hydration/layout and unused CSS/JavaScript before deciding whether to
  optimize further.
- CSP retains `'unsafe-inline'` for scripts and styles and permits Cloudflare
  Insights. No third-party request appeared in the local Lighthouse capture.
  Tightening these allowances needs a deployment-compatible review of Next.js
  static bootstrap and any hosting-side analytics injection.
- The Vercel dashboard and live production headers were not accessed in this
  phase. Repository config disables Git deployments, but this report does not
  claim dashboard-side verification.
- Do not deploy or request indexing until a separate explicit approval.
