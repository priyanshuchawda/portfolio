# Portfolio V2 engineering program

This directory tracks the staged modernization of the existing portfolio. M0
records the original repository and production baseline. It is intentionally
kept separate from later M0.5 tooling changes so results remain comparable.

## Current state

- **Current phase:** M0 discovery and audit; M0.5 stack modernization authorized
  by the user.
- **Baseline revision:** `27152f76490f6bc8cbdb0bef7502d06185d3904c` (`main`,
  2026-06-03 repository commit).
- **Working tree at audit start:** clean. Audit artifacts are the only
  repository additions so far.
- **Production:** `https://priyanshuworks.tech/`; observed deployment is behind
  Cloudflare and served by Vercel.
- **No deployment, indexing submission, webmaster setting change, CI activation,
  workflow creation, or application behavior change was performed.**
- **Environment:** Node `v26.13.1`; pnpm was updated from `12.21.0` to `12.25.0`
  at the user's request. This changed the machine tool only; no project
  dependency versions changed in M0.

## Documents

- [Master roadmap](MASTER_ROADMAP.md)
- [M0 audit report](M0/M0_AUDIT_REPORT.md)
- [Architecture inventory](M0/ARCHITECTURE_INVENTORY.md)
- [Route inventory](M0/ROUTE_INVENTORY.md)
- [Design and UX audit](M0/DESIGN_UX_AUDIT.md)
- [Content and branding audit](M0/CONTENT_BRANDING_AUDIT.md)
- [Technical SEO audit](M0/SEO_AUDIT.md)
- [AEO and GEO audit](M0/AEO_GEO_AUDIT.md)
- [Performance baseline](M0/PERFORMANCE_BASELINE.md)
- [Accessibility audit](M0/ACCESSIBILITY_AUDIT.md)
- [Security audit](M0/SECURITY_AUDIT.md)
- [Reference websites](M0/REFERENCE_WEBSITES.md)
- [Research sources](M0/RESEARCH_SOURCES.md)
- [Findings register](M0/FINDINGS_REGISTER.md)
- [M0 exit checklist](M0/M0_EXIT_CHECKLIST.md)
- [M1 plan](M0/M1_PLAN.md)
- Evidence: `M0/evidence/reports/`, `M0/evidence/logs/`,
  `M0/evidence/screenshots/`.

## Scope and interpretation

This is a technical and content inventory, not a redesign proposal. Observations
are labeled as verified, potential risk, subjective, or untested. Content facts
and public claims are not independently certified merely because the repository
repeats them. Production behavior is sampled on 2026-11-30; local code is at the
revision above. Production revision parity is not established.

The M0.5 dependency register is to be made from the preserved M0 baseline first.
Modernization work must be isolated on a branch, and its measurements must be
recorded separately from the original values.
