# Portfolio V2 master roadmap

## Principles

- Preserve the original M0 audit and measurements; report later results as
  separate deltas.
- Keep public URLs and public-safe content stable unless a reviewed migration
  says otherwise.
- Keep GitHub Actions, CI/CD, automatic deployments and dependency-update
  services disabled.
- Vercel Git deployments are controlled by `vercel.json`
  (`deploymentEnabled: false`); production remains unchanged.
- Distinguish observed behavior, repository claims, hypotheses, measurements and
  missing data.

## Accelerated milestones

| ID   | Milestone                                                                 | State                                                                                       |
| ---- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| M0   | Original discovery and audit baseline                                     | Preserved; broader audit has documented open items                                          |
| M0.5 | Runtime, dependency and tooling modernization                             | Implemented and locally verified                                                            |
| M1   | Public repository and engineering evidence inventory                      | Completed for the selected public-safe project scope                                        |
| M2   | Brand, design and information architecture                                | Precision Studio direction accepted; visual refinement ongoing                              |
| M3   | Website rebuild and content architecture                                  | Implemented; 58 routes generated in the current local build                                 |
| M4   | Project content, technical SEO and discoverability                        | Implemented in part; final review remains                                                   |
| M4.8 | Visual polish, interaction and performance engineering                    | Local implementation and verification recorded in [M4.8 report](M4.8/VISUAL_PERFORMANCE.md) |
| M5   | Comprehensive performance, accessibility, security and reliability review | Pending; automated checks do not close manual WCAG or production field validation           |
| M6   | Manual production deployment and live verification                        | Pending explicit authorization; no deployment or indexing request made                      |
| M7   | Post-release monitoring                                                   | Pending                                                                                     |

## Current local verification

The M4.8 report records a production build, typecheck, lint, format check, unit
and browser tests, dependency audits, local screenshots and repeated
performance-only Lighthouse measurements. These results describe this local
build and do not establish production behavior or field Core Web Vitals.

The M0 baseline remains preserved. The original project audit still has open
items; completing the visual redesign does not close those broader hardware,
content or production validation gaps.
