# Portfolio V2 master roadmap

## Principles

- Preserve M0 baseline and evidence. Record subsequent work as a separate delta.
- Verify current upstream support, registry metadata and security status before
  choosing versions.
- Prefer small, reversible changes. Keep each stage locally testable.
- Keep production URLs and behavior stable until migration and release plans are
  reviewed.
- Do not enable GitHub Actions, automated deployments, or automated dependency
  updates. Do not deploy without an explicit later release instruction.
- Evidence distinguishes observations, claims, hypotheses and missing
  measurements.

## Milestones

| ID   | Milestone                                     | Entry / exit intent                                                                                                       | State                                      |
| ---- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| M0   | Discovery and audit                           | Establish repository, live site, UX, content, SEO, performance, accessibility, security and operations baseline.          | In progress; see exit checklist            |
| M0.5 | Runtime, dependency and tooling modernization | Reconcile lockfile/runtime, choose supported versions, upgrade and validate locally on an isolated branch; compare to M0. | Authorized; baseline must remain preserved |
| M1   | Personal knowledge inventory                  | Source-backed inventory of projects, achievements, education, experiments and engineering evidence.                       | Not started                                |
| M2   | Brand strategy                                | Positioning, audiences, identity, voice and proof principles.                                                             | Not started                                |
| M3   | Information architecture                      | Page hierarchy, navigation, routes and content organization.                                                              | Not started                                |
| M4   | Design exploration                            | Multiple distinct visual directions and evaluated prototypes.                                                             | Not started                                |
| M5   | Technical architecture                        | Framework, rendering, content and component-system decisions.                                                             | Not started                                |
| M6   | Design system                                 | Tokens, reusable patterns, accessible responsive components.                                                              | Not started                                |
| M7   | Website implementation                        | Implement approved home and supporting pages.                                                                             | Not started                                |
| M8   | Project case studies                          | Evidence, screenshots, architecture, benchmarks and technical explanations.                                               | Not started                                |
| M9   | Content and personal branding                 | About, CV, writing, lab, achievements and professional presence.                                                          | Not started                                |
| M10  | Technical SEO                                 | Metadata, indexing, canonicalization, structured data and crawlability.                                                   | Not started                                |
| M11  | AEO, GEO and entity visibility                | Evidence-led content extraction and crawler policy decisions.                                                             | Not started                                |
| M12  | Performance optimization                      | CWV, JS, images, fonts, caching and rendering.                                                                            | Not started                                |
| M13  | Security and reliability                      | Headers, dependencies, local tests and release controls.                                                                  | Not started                                |
| M14  | Pre-release validation                        | Full audit, regression testing and SEO migration plan.                                                                    | Not started                                |
| M15  | Production release                            | Explicitly authorized deployment and webmaster actions.                                                                   | Not started                                |
| M16  | Post-release monitoring                       | Search, user performance and continuous improvement.                                                                      | Not started                                |

## Gate order

M0 preserves the as-is baseline. M0.5 may modernize local tooling, but its
report must compare against stored M0 commands, output and bundle files. M1
consumes facts and evidence in the content inventory but does not rewrite public
claims. No redesign, route removal, production change, or indexing submission is
part of M0 or M0.5.
