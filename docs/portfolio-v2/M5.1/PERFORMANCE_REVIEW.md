# M5.1 Performance and Release Review

## Scope

Focused M5.1 work on the accepted M5 release candidate. The public pages and
generated profile were adjusted to omit the college name and degree label; the
existing résumé page and PDF were left unchanged. No production deployment or
indexing request was made.

## Matched Lighthouse comparison

Local production builds were tested with Lighthouse CLI 13.6.0 under matched
mobile emulation (Chrome 136 Android 11 Moto G Power user agent, 412 × 823
viewport, 1.75 device scale factor, 150 ms RTT, 1,638.4 Kbps and 4× CPU
slowdown). Three successful runs were collected per version.

| Build                | Mobile performance median | LCP median | TBT median | CLS | Transfer median |
| -------------------- | ------------------------: | ---------: | ---------: | --: | --------------: |
| M4.8 (`7ae7275`)     |         96 (range 94–100) |    2.672 s |      61 ms |   0 |       279,044 B |
| M5 (`00e9ec2`)       |                       100 |     914 ms |      28 ms |   0 |       265,077 B |
| M5.1 final candidate |                       100 |     919 ms |      72 ms |   0 |       264,667 B |

The earlier M5 readiness report recorded a 262 ms mobile TBT median. That
regression did not reproduce in this matched run set. M4.8 had higher LCP in
this environment; these are local lab results, not field Core Web Vitals.

Three desktop runs on the final candidate scored 100, with median LCP 252 ms,
TBT 0 ms, CLS 0 and transfer about 297,117 B. Single full Lighthouse audits
reported Performance, Accessibility, Best Practices and SEO at 100 on mobile and
desktop. Lighthouse 13.6 also reports an experimental `agentic-browsing` score
of 67; its checks include WebMCP/ARD recommendations and an llms.txt
recommendation. This is separate from Lighthouse SEO and was not treated as a
blocker or used to change crawler/model-training policy.

## Link prefetch experiment

An isolated production build disabled Next.js prefetch on
homepage/header/project links and was measured with three mobile runs. It
reduced transfer from 265,077 B to 241,637 B by removing four RSC requests
(about 23.4 KB), but median TBT rose from 28 ms to 56 ms and performance/LCP did
not improve. The change was reverted to preserve normal Next.js navigation
behavior.

No controlled evidence established the earlier 262 ms TBT result as a persistent
regression. The unused CSS/JavaScript estimates and style/layout trace are
investigation leads, not proven causes. The static SVG hero was retained. No
visual feature or accessibility behavior was removed for a synthetic score.

## Public profile privacy

The homepage, About page, metadata, generated `ai-profile.json` and generated
`llms.txt` use the public education wording “Computer Engineering” with dates
and location only. The college name and “B.Tech” remain in the existing résumé
content because that file was explicitly deferred for replacement by the owner;
no other public portfolio routes should publish those details. Runtime checks of
`/`, `/about`, `/ai-profile.json`, `/llms.txt`, `/robots.txt` and `/projects`
returned 200 and contained neither string.

## Release controls and security

- `vercel.json` keeps `git.deploymentEnabled` set to `false`; no GitHub Actions
  workflows are tracked.
- Repository-level deployment restrictions were verified. The Vercel dashboard
  was not accessed, and no deployment was performed.
- Local responses included the configured CSP and HSTS headers. CSP retains
  `unsafe-inline` for scripts/styles and allows Cloudflare Insights; no nonce
  was introduced because nonce-based CSP would require request-time rendering
  and undermine this static-first site. Hosting-side header/injection behavior
  was not verified.
- Search verification resources, canonical URLs, sitemap, RSS, robots policy and
  public-safe generated profile were retained.

## Verification

- Production build: passed; 58 static/prerendered routes and the existing
  dynamic IndexNow route.
- TypeScript: passed.
- Oxlint: passed.
- Oxfmt: passed after formatting `tsconfig.json`.
- Unit tests: 43 passed.
- Playwright browser tests: 18 passed across desktop and mobile Chromium.
- Full and production dependency audits: no known vulnerabilities reported.
- `git diff --check`: passed.
- Lighthouse mobile: three successful comparable runs, all score 100; one
  earlier unrelated M5.1 Lighthouse attempt failed with `NO_NAVSTART` and is
  excluded.

Raw Lighthouse reports and local comparison artifacts are retained under
`output/playwright/portfolio-v2-m51/` and are intentionally not part of the
commit.

## Remaining limits

The Lighthouse values are local simulated lab measurements, not production field
data. The Vercel dashboard deployment state and host-injected headers were not
independently checked. The résumé is unchanged pending the owner's replacement
file. No production deployment or indexing request was made.
