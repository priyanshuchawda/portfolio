# Portfolio V2 implementation preview

This branch contains the first public-safe visual implementation of Portfolio
V2. It uses an editorial engineering direction with a warm paper and botanical
palette, expressive serif display type, precise metadata and varied technical
illustrations. The theme follows the visitor's system light/dark preference.

## Local preview

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. The latest screenshots below were captured from
the optimized local production build at `http://localhost:3001` on 2026-11-30.

## Visual evidence

| View                                | Screenshot                                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| Homepage, desktop                   | ![Portfolio homepage at desktop width](evidence/screenshots/home-desktop.png)                       |
| Homepage, mobile                    | ![Portfolio homepage on a mobile viewport](evidence/screenshots/home-mobile.png)                    |
| Homepage, dark preference           | ![Portfolio homepage with dark system preference](evidence/screenshots/home-dark.png)               |
| Work index, mobile                  | ![Work index on a mobile viewport](evidence/screenshots/work-mobile.png)                            |
| Screen Recorder case study, desktop | ![Screen Recorder case study at desktop width](evidence/screenshots/screen-recorder-desktop.png)    |
| Screen Recorder case study, mobile  | ![Screen Recorder case study on a mobile viewport](evidence/screenshots/screen-recorder-mobile.png) |
| Retenqo case study, desktop         | ![Retenqo case study at desktop width](evidence/screenshots/retenqo-desktop.png)                    |
| Retenqo case study, mobile          | ![Retenqo case study on a mobile viewport](evidence/screenshots/retenqo-mobile.png)                 |
| Google Health MCP, desktop          | ![Google Health MCP case study](evidence/screenshots/google-health-mcp-desktop.png)                 |
| CodeAudit, desktop                  | ![CodeAudit case study](evidence/screenshots/codeaudit-desktop.png)                                 |
| SaafSky, desktop                    | ![SaafSky case study](evidence/screenshots/saafsky-desktop.png)                                     |
| GemmaControl, desktop               | ![GemmaControl case study](evidence/screenshots/gemma-control-desktop.png)                          |

Additional mobile captures for About, Writing, a writing article, Lab, Now and
Résumé are in `evidence/screenshots/`.

## Browser review

The browser capture checked 18 page and viewport combinations against the local
production server: all returned HTTP 200, had one H1, had no horizontal
overflow, and had zero axe-core violations, browser console errors or failed
network requests. The complete measurements are in
`evidence/screenshots/browser-results.json`. This is a local browser smoke and
automated accessibility check, not a claim of full WCAG conformance.

## Boundaries

- The portfolio remains a static-first Next.js site; visible project artwork is
  labeled conceptual where it is not a real product screenshot.
- Project evidence and its limitations are stated in each case study.
- Public case studies are based on the M1 repository inventory and show their
  source links and evidence limits. No private repository data or media is
  included.
- The root `vercel.json` disables Vercel Git deployments. No deployment or
  indexing request was made.
- Existing routes are preserved; new routes are `/lab`, `/now`, and `/resume`.

## Local checks

Passed on Node.js 26.13.1 and pnpm 12.25.0:

- `pnpm typecheck`
- `pnpm lint`
- `pnpm test` — 40 tests
- `pnpm build` — 46 prerendered/static routes
- `pnpm audit --prod` — no known vulnerabilities

Repository-wide `pnpm exec oxfmt --check .` still reports three pre-existing
format issues in `docs/portfolio-v2/MASTER_ROADMAP.md`,
`docs/portfolio-v2/README.md`, and `next.config.ts`; these baseline and config
files were left unchanged.
