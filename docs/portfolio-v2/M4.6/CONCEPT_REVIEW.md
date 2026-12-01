# M4.6 visual concept review

These three local-only routes explore distinct art directions using the same six
public-safe flagship project records. They are design studies, not the
production homepage. Each page declares `noindex, nofollow`, and the routes are
absent from the sitemap.

## Preview routes

- Precision Engineering Studio: `/design-concepts/precision`
- Independent Engineering Journal: `/design-concepts/journal`
- Interactive Systems Workbench: `/design-concepts/workbench`

Run `pnpm build` and `pnpm start -- --port 3010`, then open the routes above.
The concept pages use the Light, Dark, and Auto theme control. The workbench
also has an interactive project selector and an explicitly illustrative slider;
its percentage is not a benchmark.

## Screenshots

Captured from the local production build at 1440×1050 and 390×844 on December
1, 2026. Light and dark preferences were set in browser storage. Full-page
screenshots include the preview toolbar.

### A — Precision Engineering Studio

Industrial drawing-board grid, signal-orange accents, system annotations, and an
asymmetric flagship layout. It makes technical content easy to scan and gives
the first project the strongest treatment. The current visual specimen repeats
ScreenRecorder artwork in the first project feature, so that repetition should
be removed if this concept is selected. The long page also uses a substantial
amount of vertical space.

| Desktop light                                                                                       | Mobile light                                                                                      |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| ![Precision desktop light](../../../output/playwright/portfolio-v2-m46/precision-desktop-light.png) | ![Precision mobile light](../../../output/playwright/portfolio-v2-m46/precision-mobile-light.png) |

| Desktop dark                                                                                      | Mobile dark                                                                                     |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| ![Precision desktop dark](../../../output/playwright/portfolio-v2-m46/precision-desktop-dark.png) | ![Precision mobile dark](../../../output/playwright/portfolio-v2-m46/precision-mobile-dark.png) |

### B — Independent Engineering Journal

Warm paper, high-contrast serif typography, a featured case-study spread, and a
narrow editorial project rail. This has the clearest authorial voice and the
most distinct storytelling rhythm. Its very large introductory type becomes a
long stack on mobile; this is the main readability and scrolling trade-off.

| Desktop light                                                                                   | Mobile light                                                                                  |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| ![Journal desktop light](../../../output/playwright/portfolio-v2-m46/journal-desktop-light.png) | ![Journal mobile light](../../../output/playwright/portfolio-v2-m46/journal-mobile-light.png) |

| Desktop dark                                                                                  | Mobile dark                                                                                 |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| ![Journal desktop dark](../../../output/playwright/portfolio-v2-m46/journal-desktop-dark.png) | ![Journal mobile dark](../../../output/playwright/portfolio-v2-m46/journal-mobile-dark.png) |

### C — Interactive Systems Workbench

Cool instrument-panel surfaces, a project selector, an active project display,
and keyboard-operable controls. It makes browsing the six projects the most
interactive and compact. Its console metaphor is the most interface-like of the
three and risks reading as a small dashboard rather than a personal portfolio;
the orbit mark is a placeholder direction that needs a more ownable visual
centerpiece.

| Desktop light                                                                                       | Mobile light                                                                                      |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| ![Workbench desktop light](../../../output/playwright/portfolio-v2-m46/workbench-desktop-light.png) | ![Workbench mobile light](../../../output/playwright/portfolio-v2-m46/workbench-mobile-light.png) |

| Desktop dark                                                                                      | Mobile dark                                                                                     |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| ![Workbench desktop dark](../../../output/playwright/portfolio-v2-m46/workbench-desktop-dark.png) | ![Workbench mobile dark](../../../output/playwright/portfolio-v2-m46/workbench-mobile-dark.png) |

## Recommendation

Concept B is the strongest starting point for a memorable personal identity
because its composition and typography immediately distinguish it from a
standard developer portfolio. Borrow the product-focused media sizing and
information clarity of A, then take C's project selection interaction only if it
remains useful with keyboard and touch. Before extending B, tighten the mobile
headline and replace its editorial issue framing with a more personal, direct
identity. The recommendation is based on visual inspection of these captures; it
is not a user-approved final direction.

## Integrity and verification

- Project order follows the current registry: ScreenRecorder, Portfolio,
  Nimbule, Google Health MCP, VeloxCamera, GemmaControl.
- Android widget and Health values in the diagrams are labeled synthetic;
  camera, recorder, and action visuals are explicitly illustrative.
- No private Nimbule or PIDFactory captures were used.
- Automated accessibility checks passed for all three concepts in light and dark
  appearances at 390px; browser checks also confirmed no horizontal overflow at
  that width.
- The production homepage and existing project routes were not replaced by these
  studies.
