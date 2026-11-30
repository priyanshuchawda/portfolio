# M0 comprehensive audit report

**Audit date:** 2026-11-30 (Asia/Kolkata) **Repository:**
`C:\Users\Admin\Desktop\portfolio` **Production:**
`https://priyanshuworks.tech/` **Baseline branch / commit:** `main` /
`27152f76490f6bc8cbdb0bef7502d06185d3904c` **Scope:** Read-only repository and
production audit, local dependency restoration, local checks and diagnostic
evidence. No application source/configuration was changed. The user-authorized
global pnpm self-update is recorded separately.

## Executive summary

The checked-in site is a statically generated Next.js App Router portfolio, with
a single dynamic IndexNow key-verification route. Production currently responds
successfully for every sitemap URL and public machine-readable/social asset
examined. Server-rendered HTML remains useful with JavaScript disabled. Existing
public routes appear to match the current data model. The actual production
commit is **not verified**; response headers indicate Vercel behind Cloudflare
but do not identify the source commit.

### Verified strengths

- 18 sitemap URLs (7 section routes, 8 project pages, 3 articles) returned
  HTTP 200. Public `robots.txt`, sitemap, `llms.txt`, `ai-profile.json`,
  manifest, Open Graph and Twitter images and a public IndexNow verification key
  also returned 200.
- Local production build compiled and generated all expected route classes: 37
  generated pages including project/writing variants and metadata endpoints;
  homepage and representative pages render server-side.
- 45/45 Vitest tests passed. ESLint passed with zero diagnostics; `tsc --noEmit`
  passed. No fixes were applied.
- Local production browser checks at 360, 390, 768, 1024, 1440 and 1920 CSS
  pixels found no homepage horizontal overflow. Representative pages were
  readable with JavaScript disabled.
- A representative axe-core scan found two inline-link distinguishability
  violations and a non-keyboard-focusable horizontally scrollable code sample;
  see accessibility audit.

### High-priority findings

1. **Dependency advisories:** The committed production graph received 5
   critical, 24 high, 20 moderate and 4 low findings from `pnpm audit --prod` on
   2026-11-30. The checked-in Next.js is 16.2.4; registry audit output lists
   multiple Next.js advisories whose affected ranges include that version. See
   raw report and M0.5 decision register. This is an audit result, not exploit
   testing.
2. **Education fact is inconsistent with user-provided truth:** the user states
   the actual program is **B.Tech Computer Engineering, expected graduation
   2028**. Source content and production text currently say B.Tech Computer
   Science; Person JSON-LD also asserts `alumniOf` and a credential without
   stating it is in progress. The schema's `hasCredential` is semantically
   misleading for an uncompleted degree. Preserve this as an M1 content
   correction; do not silently infer it is completed.
3. **Mobile menu keyboard handling:** mobile menu opens, but Escape leaves it
   open. Confirmed in local production build.
4. **Manual resource pages and metadata are not equally current:**
   `public/llms.txt` and `public/ai-profile.json` show last updated 2026-06-02,
   while the checked-in content has newer `updatedAt` values through 2026-06-01;
   other facts/routes may have changed since. This is a consistency/maintenance
   risk, not a crawl blocker.
5. **Audit debt:** `docs/final-seo-audit.md` and `docs/seo-migration-plan.md`
   describe an earlier single-page architecture, while current source and
   production contain multiple routes. Existing SEO audit statements are not
   reliable evidence for this revision.
6. **Prettier baseline:** `pnpm exec prettier --check .` exits 1 and reports 71
   files not formatted under current repository config. This includes source,
   lock/config and old docs. No auto-format was run.

## Baseline environment and commands

Original environment at M0 command start: Windows 11 Home, Node `v26.13.1`
(win32 x64), pnpm `12.21.0`; the user then requested `pnpm self-update 12.25.0`.
Verified post-update pnpm is `12.25.0`; project dependency versions and lockfile
remained unchanged. `package.json` declares Next.js/React but no `engines` or
`packageManager` pin. See architecture inventory for lockfile and install
limitations.

| Command / action                                                                    | Result                                                  | Notes                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `git branch --show-current; git rev-parse HEAD; git status --porcelain=v2 --branch` | Pass                                                    | `main`, `27152f76490f6bc8cbdb0bef7502d06185d3904c`, clean at start; initial `origin/main` matched.                                                                                                                                                           |
| `node --version`                                                                    | Pass                                                    | `v26.13.1`.                                                                                                                                                                                                                                                  |
| `pnpm --version`                                                                    | Pass                                                    | `12.21.0` at initial inventory; user then authorized global self-update and verified `12.25.0`.                                                                                                                                                              |
| `pnpm install --offline --frozen-lockfile`                                          | Fail                                                    | Cache metadata absent (`ERR_PNPM_NO_OFFLINE_META`); no lockfile edits.                                                                                                                                                                                       |
| `pnpm install --frozen-lockfile` (12.21.0)                                          | Dependencies installed; lifecycle gate returned nonzero | 497 packages resolved, 341 tarballs downloaded, 497 added; supply-chain lockfile policy passed. pnpm reported `ERR_PNPM_IGNORED_BUILDS` for `sharp` and `unrs-resolver`. Scripts were not approved or run. Tests/build later passed in this installed state. |
| `pnpm install --frozen-lockfile --offline` (12.25.0)                                | Fail                                                    | pnpm 12.25.0 used its v12 metadata cache; cached metadata for `@next/eslint-plugin-next` was missing. No lockfile edits.                                                                                                                                     |
| `pnpm test` / `pnpm exec vitest run --reporter=json`                                | Pass                                                    | 5 files, 45 tests; report saved.                                                                                                                                                                                                                             |
| `pnpm lint`                                                                         | Pass                                                    | `eslint . --max-warnings 0`, no diagnostics.                                                                                                                                                                                                                 |
| `pnpm exec tsc --noEmit`                                                            | Pass                                                    | No diagnostics.                                                                                                                                                                                                                                              |
| `pnpm build`                                                                        | Pass                                                    | Next.js 16.2.4 / Turbopack; 37 generated routes/pages; build emits Node `module.register()` deprecation warning.                                                                                                                                             |
| `pnpm exec prettier --check .`                                                      | Fail                                                    | 71 files reported unformatted.                                                                                                                                                                                                                               |
| `pnpm audit --prod` / `pnpm audit`                                                  | Fail by findings                                        | Production graph: 53 advisories (5 critical, 24 high, 20 moderate, 4 low). Full graph: 111 (5 critical, 49 high, 47 moderate, 10 low). Raw production advisory list saved.                                                                                   |
| `pnpm outdated --format json` (12.25.0)                                             | Pass, inventory only                                    | 21 direct packages are outdated; snapshot stored in logs. `pnpm list --depth 0` has 27 direct packages.                                                                                                                                                      |
| Build bundle inspection                                                             | Pass                                                    | 13 client chunk files: 823,631 JavaScript raw bytes + 31,654 CSS raw bytes = 855,285 total; gzip estimate 260,332 bytes. Includes route-split shared chunks and is not the bytes loaded by every route.                                                      |
| Local Playwright route / browser checks                                             | Pass with findings                                      | All 18 sitemap pages 200, missing page 404, one H1, canonical, no runtime/network errors on valid paths. Mobile menu Escape defect found.                                                                                                                    |
| Production PageSpeed API                                                            | Unavailable                                             | API returned quota limit 0/day. PageSpeed web page returned its application shell rather than a report. No Lighthouse/CWV values claimed.                                                                                                                    |

Detailed logs and structured outputs are under `evidence/logs/` and
`evidence/reports/`. Some initial commands were executed interactively before
logs were redirected; their measured output is summarized above. No command
altered tracked source files.

## Production audit summary

All 18 sitemap URLs returned 200; all listed home HTML JS/CSS/font assets
returned 200. Production robots, sitemap, machine-readable resources, manifest
and social image endpoints returned 200. The sitemap contained all 18 expected
URL records. `http://` and `www` homepage requests each redirect permanently to
the canonical HTTPS apex; trailing-slash project-list request redirects
permanently to the slashless URL. Three configured legacy project paths
responded with permanent redirects. A random nonexistent production URL
returned 404.

The tested homepage HTML was server-rendered and contained semantic content, a
canonical URL, metadata, JSON-LD and references to the app chunks and
self-hosted Geist fonts. The local JS-disabled run showed page content and H1.
All test bots were able to GET robots.txt; this proves reachability only, not
compliance or indexing. IndexNow verification endpoint was read only; no
submission was made.

Headers observed on homepage include CSP, HSTS, X-Content-Type-Options,
X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, COEP and CORP.
Cloudflare adds response headers and sits in front of Vercel; asset and HTML
cache behavior varied by response. The homepage sample had a Vercel cache HIT
and `Age: 628238` while `Cache-Control: public, must-revalidate, max-age=0`;
this is an anomalous, single-response cache observation requiring repeat checks,
not proof of stale user content.

## M0 closure state

Repository, route, baseline, production surface, responsive layout, content, SEO
implementation, selected accessibility and security controls have evidence. The
initial requested M0 is **not fully closed**: reproducible multi-run
Lighthouse/PSI metrics, performance traces, full all-route link and
external-link audit, full manual accessibility/screen-reader/keyboard suite,
authenticated Search Console/Bing/analytics data, production source commit
identity, and a 10–15-site comparative visual study remain incomplete or
inaccessible. See exit checklist for exact status. M0.5 upgrades must use a
separate branch and report; M0 values remain immutable.

## User-supplied facts for later review

- Actual program: B.Tech Computer Engineering.
- Expected graduation: 2028.
- Current project facts and achievement claims need M1 source review; the
  portfolio text is not treated as verification.

## Immediate next actions

1. Finish M0 artifact review and mark each open item explicitly.
2. Preserve this commit-level baseline and create a separate M0.5 modernization
   branch only after baseline documentation is reviewed.
3. Build current registry metadata/compatibility register before installing any
   upgrades; keep project upgrade decision-by-decision and local-only.
4. Keep the education correction in M1/M9 content work; avoid mixing copy
   changes into dependency baseline.
