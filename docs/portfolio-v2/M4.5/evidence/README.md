# M4.5 local verification evidence

Generated on 1 December 2026 from the local production build. The website was
not deployed, and no indexing requests were submitted.

## Browser captures

`full-site/` contains full-page desktop captures for 20 routes in light and dark
themes, plus viewport and full-page mobile captures for nine representative
routes. `scripts/capture-portfolio-v2.mjs` also checked route responses, browser
errors, image loading, horizontal overflow, mobile navigation, theme selection,
the Retenqo media dialog, article controls, axe checks on the home and projects
pages, and homepage content with JavaScript disabled.

The project media uses text and engineering diagrams where current, public-safe
application screenshots were not supplied. The diagrams are identified as
diagrams and do not imply runtime measurements. Nimbule material containing
notification content was excluded. VeloxCamera is presented as device research;
app implementation and GPU processing remain future work.

## Mobile Lighthouse lab runs

Three sequential Lighthouse 13.6.0 runs used the local production server at
`http://localhost:3001/`, mobile form factor, simulated throttling, 412 × 823
screen emulation, 4× CPU slowdown, 150 ms RTT and 1,638.4 Kbps throughput. These
are local laboratory results, not production measurements, field Core Web Vitals
or a guarantee of user experience on every device.

| Run    | Performance |    LCP |    FCP |    TBT |   CLS | Transfer | Requests |
| ------ | ----------: | -----: | -----: | -----: | ----: | -------: | -------: |
| 1      |          99 | 939 ms | 939 ms | 149 ms | 0.000 |   270 KB |       25 |
| 2      |          97 | 929 ms | 929 ms | 184 ms | 0.000 |   270 KB |       25 |
| 3      |          91 | 926 ms | 926 ms | 371 ms | 0.000 |   270 KB |       25 |
| Median |          97 | 929 ms | 929 ms | 184 ms | 0.000 |   270 KB |       25 |

Raw Lighthouse reports are in `performance-after-diagrams/`. The earlier
`performance-final/` set predates replacing the old ScreenRecorder screenshot
with its architecture diagram. `lighthouse-mobile-1.json` is a stale report from
an earlier build and must not be used as the final measurement.

## Local checks

- `pnpm build` with `PORTFOLIO_BUILD_DIR=.next-m45`: passed; 58 static routes
  generated, including flagship project and social-image routes.
- `pnpm typecheck`: passed.
- `pnpm lint`: passed with warnings denied.
- `pnpm format:check`: passed.
- `pnpm test`: 41 tests passed.
- `pnpm audit --prod`: no known production dependency vulnerabilities.
- `pnpm exec node scripts/capture-portfolio-v2.mjs`: passed for 20 routes in
  both themes and nine mobile route layouts.
