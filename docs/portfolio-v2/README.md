# Portfolio V2 engineering program

This directory tracks the staged modernization of the existing portfolio. M0
records the original repository and production baseline. It is intentionally
kept separate from later M0.5 tooling changes so results remain comparable.

## Current state

- **Current phase:** M4.8 visual refinement and local performance validation are
  complete on the dedicated implementation branch; M5 production-quality review
  remains.
- **Baseline revision:** `27152f76490f6bc8cbdb0bef7502d06185d3904c` (`main`,
  2026-06-03 repository commit). Original M0 evidence remains preserved.
- **Production:** `https://priyanshuworks.tech/`; the production site was not
  changed during M4.8.
- **Deployment controls:** GitHub Actions is disabled and no workflows were
  added. `vercel.json` sets `git.deploymentEnabled: false`, blocking automatic
  Vercel Git deployments. No manual deployment or indexing request was made.
- **Local foundation:** Node `v26.13.1`, pnpm `12.25.0`, Next.js `16.4.6`,
  TypeScript `7.0.2`, Oxlint, Oxfmt, MDX and static-first rendering.
- **Latest evidence:**
  [M4.8 visual and performance report](M4.8/VISUAL_PERFORMANCE.md).

## Documents

- [Master roadmap](MASTER_ROADMAP.md)
- [M0 audit report](M0/M0_AUDIT_REPORT.md)
- [M0.5 stack decisions and verification](M0/M0.5_STACK_MODERNIZATION.md)
- [M0 exit checklist](M0/M0_EXIT_CHECKLIST.md)
- [M1 discovery pack](M1/M1_REPORT.md)
- [M1 plan](M0/M1_PLAN.md)
- [M4.8 visual and performance report](M4.8/VISUAL_PERFORMANCE.md)
- Evidence: `M0/evidence/reports/`, `M0/evidence/logs/`,
  `M0/evidence/screenshots/`.

## Scope and interpretation

This is a technical and content inventory, not a redesign proposal. Observations
are labeled as verified, potential risk, subjective, or untested. Content facts
and public claims are not independently certified merely because the repository
repeats them. Production behavior is sampled on 2026-11-30; local code is at the
revision above. Production revision parity is not established.

The original M0 baseline remains preserved. The user authorized the M0.5 changes
on `main`; current results are a separate post-upgrade delta and do not close
the broader M0 audit.
