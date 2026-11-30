# M1 — Portfolio V2 discovery report

**Snapshot:** 2026-11-30. **Scope:** public GitHub repositories owned by
`priyanshuchawda`; selected repositories received deeper source review. Private
repository names and material are intentionally excluded from this shareable
document pack. This is an evidence inventory, not a claim that every project has
been independently reproduced.

## Repository landscape

Authenticated GitHub CLI discovery returned **98 public owned repositories**.
The full machine-readable inventory is `REPOSITORY_INVENTORY.json`; it records
descriptions, dates, language, public/fork/archive status, default branch,
license, homepage, topics, README existence, latest release when present and
branch names. At this snapshot, 5 are forks, 6 are archived, 3 lack a README,
and 13 have a GitHub release. Several repositories are tutorials, small
experiments or generated submissions and should not be treated as portfolio
projects by default.

Deep reviews covered Screen Recorder, Retenqo, Google Health MCP, GemmaControl,
CodeAudit, WorkAudit AI, SaafSky, Long Context Coding Benchmark, Smart Medicine
Reminder and AgriRover. Public inventory also identified other candidates such
as GatherWise, VeloxCamera and the AMR coordination simulator for later review.
Repository implementation and tests are evidence of code and reported checks,
not proof of production reliability, adoption or physical hardware behavior.

## Recommended portfolio shape

Lead with Screen Recorder, Retenqo, SaafSky, CodeAudit and Google Health MCP.
GemmaControl is a sixth-slot option if its privacy and on-device boundaries can
be explained without overstating device validation. Use AgriRover and the
medicine reminder in a clearly labeled hardware lab section. Long Context Coding
Benchmark is a small research/evaluation project, not a broad model leaderboard.

See `PROJECT_EVIDENCE.md`, `PROJECT_SELECTION.md`, `CLAIMS_REGISTER.json` and
`WRITING_OPPORTUNITIES.md` for source-backed detail and caveats.

## Existing site risks carried forward

- Current profile source says **B.Tech Computer Science** and the current
  education data implies a completed credential. User-provided fact: **B.Tech
  Computer Engineering, expected graduation in 2028**. This discrepancy must be
  corrected during approved content migration.
- Existing project descriptions include claims such as production-grade,
  shipped, and specific performance figures that need evidence and narrower
  wording. The M1 claims register records constraints.
- Current project registry is a TypeScript array at `src/data/projects.ts`;
  project and article routes are represented by dynamic slugs.
- Current production sitemap and local post-upgrade route check include 18
  public URLs. Preserve paths until an explicit redirect map is reviewed.
- A local built-site check found an unknown single-segment path returns 404 but
  renders the plain `Not Found` body rather than the custom not-found component;
  the dynamic IndexNow verification route is a likely routing interaction.

## Content architecture recommendation

Use local MDX for long-form case studies and articles, with Zod-validated
frontmatter/metadata, a small explicit registry, build-time Shiki highlighting,
and static generation. Keep server-rendered pages as the default. Share the same
content source for page metadata, JSON-LD, sitemap, RSS and machine-readable
profile resources. Do not migrate existing content until the M2 direction and
page hierarchy are reviewed.

## Limits and next decisions

The repository inventory includes README availability, latest release metadata
and complete branch-name lists. Release tags shown by the API do not replace
per-release artifact verification. Per-branch commit-age review remains open for
non-flagship repositories.

Search Console, Bing Webmaster, analytics and hosting dashboard reports were not
available for this review. Production deployment source parity is unverified.
Vercel Git deployments are disabled in repository config with
`git.deploymentEnabled: false`; this policy is statically verified and will be
checked against deployment records after pushing the M1 branch. No manual
deployment will be run. M2 starts with three prototypes: editorial engineering,
modern Swiss, and engineering notebook. The user should choose the direction and
public project set before the full rebuild.
