# Existing URL preservation map

Source: live sitemap saved under `M0/evidence/reports/production-sitemap.xml`
and local post-modernization route check
`M0/evidence/reports/post-modernization-local-route-checks.json`. All 18 routes
below returned 200 in the local production build at 390×844; the production
sitemap audit also recorded 18 public URLs. **Default decision: retain each URL
and rewrite its page in place.** No URL changes are approved.

| Existing path                                   | Proposed action                                        |
| ----------------------------------------------- | ------------------------------------------------------ |
| `/`                                             | Retain                                                 |
| `/about`                                        | Retain                                                 |
| `/projects`                                     | Retain                                                 |
| `/projects/gemma-control`                       | Retain                                                 |
| `/projects/screen-recorder`                     | Retain                                                 |
| `/projects/codeaudit`                           | Retain                                                 |
| `/projects/workaudit-ai`                        | Retain                                                 |
| `/projects/youtube-flashcards`                  | Retain pending project evidence review                 |
| `/projects/ghfind`                              | Retain pending project evidence review                 |
| `/projects/browser4all`                         | Retain pending project evidence review                 |
| `/projects/smart-crowd-navigator`               | Retain pending project evidence review                 |
| `/services`                                     | Retain pending M2 audience/IA decision; no removal yet |
| `/writing`                                      | Retain                                                 |
| `/writing/what-are-mcp-servers`                 | Retain pending content review                          |
| `/writing/how-llm-orchestration-works`          | Retain pending content review                          |
| `/writing/gemini-vs-openai-for-developer-tools` | Retain pending freshness/source review                 |
| `/achievements`                                 | Retain pending evidence validation                     |
| `/contact`                                      | Retain                                                 |

Current permanent redirects to preserve unless M2/M3 review changes them:

| Source                           | Destination                          |
| -------------------------------- | ------------------------------------ |
| `/projects/reposentinel-mcp`     | `/projects/codeaudit`                |
| `/projects/gemma_control`        | `/projects/gemma-control`            |
| `/projects/screen_recorder`      | `/projects/screen-recorder`          |
| `www.priyanshuworks.tech/:path*` | `https://priyanshuworks.tech/:path*` |

Unknown single-segment `/missing` produced HTTP 404 but the plain `Not Found`
body did not show the custom not-found page in the local check. Investigate the
IndexNow verification route interaction without changing existing URLs.

Before any future route consolidation, check Search Console/Bing indexing and
backlinks with owner-provided dashboards; those data are unavailable here. Never
redirect unrelated pages to `/`. Follow Google's
[site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
if URLs are eventually changed. No indexing or webmaster action was taken.
