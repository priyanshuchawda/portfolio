# M4.8 — Visual refinement and local performance

Date: 1 December 2026 Branch: `portfolio-v2/m4.8-visual-performance` Base: M4.7
commit `01ae8d7`

## Changes

- Replaced the generic hero mockup with an original SVG composition connecting
  screen capture, a processing package, mobile widgets and camera optics. Its
  caption identifies it as an illustration.
- Tightened the homepage hero and introduction so the Projects heading and the
  start of the first project appear earlier on a 390px-wide mobile viewport.
- Replaced the ScreenRecorder four-box diagram with a curved video path and a
  separate audio path. The caption says this is architecture, not a measured
  trace.
- Replaced the Portfolio project mockup with a local browser capture of the
  actual site (`public/images/projects/portfolio/portfolio-home-m48.jpg`).
- Removed the unused `home.css` design-era stylesheet and its obsolete class
  names.
- Replaced the separately downloaded Geist Mono face with a system monospace
  stack. The site still uses Geist for its primary typeface.
- Corrected small diagram stage-label contrast and updated the homepage identity
  test to match the direct graduation-year wording.

No authentic Nimbule screenshots, private project material, personal photos or
fabricated performance data were added.

## Local Lighthouse comparison

The M4.7 baseline below is the three successful mobile and three desktop
production-build runs independently reviewed from the saved M4.7 evidence. The
failed mobile `NO_NAVSTART` run is excluded. M4.8 used the same local Lighthouse
performance-only procedure, Chrome executable and production server profile;
five successful mobile and three successful desktop runs were collected. These
are laboratory results, not production field data.

| Metric                 | M4.7 mobile median |    M4.8 mobile median | M4.7 desktop median |   M4.8 desktop median |
| ---------------------- | -----------------: | --------------------: | ------------------: | --------------------: |
| Lighthouse performance |                 95 |                   100 |                 100 |                   100 |
| LCP                    |             1.07 s |               1.065 s |              0.30 s |               0.291 s |
| TBT                    |             264 ms |                 25 ms |               38 ms |                  0 ms |
| CLS                    |                  0 |                     0 |                   0 |                     0 |
| Total transfer         | ≈279 kB (reported) | 279,052 B (272.5 KiB) | ≈319 KiB (reported) | 322,252 B (314.7 KiB) |

M4.7 transfer sizes are rounded from the original report summary; exact per-run
transfer values are not restated here.

M4.8 mobile performance scores were 100, 100, 97, 100 and 100; LCP was 1,072,
1,062, 1,065, 1,061 and 1,061 ms; TBT was 25, 16, 189, 56 and 20 ms. Desktop
scores were all 100; LCP was 291, 290 and 291 ms; TBT and CLS were zero. The
mobile TBT spread is retained rather than hidden; its five-run median is 25 ms.

### Mobile transfer details

The median M4.8 run transferred 279,052 B (272.5 KiB): JavaScript 157,375 B
(153.7 KiB), font 30,482 B (29.8 KiB), CSS 22,949 B (22.4 KiB), HTML 18,020 B
(17.6 KiB), image 16,698 B (16.3 KiB), and other resources 33,528 B (32.7 KiB).

Compared with the supplied M4.7 breakdown, font transfer fell by 24,302 B (about
44%); CSS transfer fell by 1,509 B (about 6%). The new Portfolio screenshot
accounts for an image request in the mobile run, so total transfer remained
effectively unchanged. The two emitted CSS chunks total 104,075 raw bytes versus
111,211 raw bytes in M4.7, a 7,136-byte reduction (about 6.4%); compressed
transfer is the relevant browser figure above.

The Lighthouse unused-JavaScript estimate remains about 30.7 KB for the shared
`140mbdhwn6c84.js` chunk (about 73.4 KB transferred). The same chunk appeared in
M4.7. This audit estimate does not prove that the code can be removed; it
remains an investigation item rather than a reason to strip framework runtime
code.

The recorded M4.8 main-thread median was 421 ms for style/layout and 275 ms for
script evaluation, versus 688 ms and 473 ms in the inspected M4.7 run.
Lighthouse traces vary; these values describe the observed local runs and are
not attributed to one change in isolation.

## Verification

- `pnpm typecheck` — passed.
- `pnpm lint` — passed with type-aware Oxlint and no warnings.
- `pnpm format:check` — passed.
- `pnpm test` — 41/41 passed.
- `pnpm test:e2e` — 16/16 passed, including responsive overflow, route
  availability, JavaScript-disabled article content, RSS, theme controls and
  selected axe checks.
- `pnpm build` — passed; 58 routes generated, 57 static and the IndexNow key
  route dynamic.
- `pnpm audit` and `pnpm audit --prod` — no known vulnerabilities.
- Local Playwright review — no page errors across captured light/dark
  desktop/mobile homepage and case-study routes; no horizontal overflow in the
  measured case-study viewport.
- Additional axe pass — no WCAG 2.2 A/AA tagged violations on the mobile
  homepage or ScreenRecorder case study in either light or dark theme. This is
  limited automated coverage, not a full audit.
- Raw Lighthouse reports and screenshots remain in ignored local
  `output/playwright/portfolio-v2-m48/` evidence; they are not included in the
  public commit.

Automated axe checks cover the homepage and ScreenRecorder case study, not a
complete manual WCAG audit. Production Core Web Vitals, search performance and
real-user behavior remain unmeasured.

## Remaining work

- Obtain approved, public-safe Nimbule widget and VeloxCamera screenshots before
  adding authentic app imagery.
- Keep investigating shared-chunk JavaScript only with module-level evidence.
- Continue distinct visual refinement of individual project art and secondary
  pages; this pass did not replace their underlying page structures.
- Repeat field and accessibility review before deployment. No deployment or
  indexing request was made.
