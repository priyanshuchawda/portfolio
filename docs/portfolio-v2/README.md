# Portfolio V2 engineering program

This directory tracks the staged modernization of the existing portfolio. M0
records the original repository and production baseline. It is intentionally
kept separate from later M0.5 tooling changes so results remain comparable.

## Current state

- **Current phase:** M0 baseline is preserved with documented open items; M0.5
  modernization is locally verified and the M1 discovery pack is prepared for
  review.
- **Baseline revision:** `27152f76490f6bc8cbdb0bef7502d06185d3904c` (`main`,
  2026-06-03 repository commit).
- **Baseline revision:** preserved at the revision above. M0.5 changes are kept
  separate from the baseline on the local Portfolio V2 feature branch.
- **Production:** `https://priyanshuworks.tech/`; observed deployment is behind
  Cloudflare and served by Vercel.
- **No deployment, indexing submission, webmaster setting change, CI activation,
  or workflow creation was performed.** GitHub Actions is disabled. The repo now
  sets Vercel `git.deploymentEnabled: false` to block automatic branch and
  production deployments. The M1 branch push produced no matching deployment
  record; no manual deployment was run.
- **Environment:** Node `v26.13.1`; pnpm was updated from `12.21.0` to `12.25.0`
  at the user's request. This changed the machine tool only; no project
  dependency versions changed in M0.

## Documents

- [Master roadmap](MASTER_ROADMAP.md)
- [M0 audit report](M0/M0_AUDIT_REPORT.md)
- [M0.5 stack decisions and verification](M0/M0.5_STACK_MODERNIZATION.md)
- [M0 exit checklist](M0/M0_EXIT_CHECKLIST.md)
- [M1 discovery pack](M1/M1_REPORT.md)
- [M1 plan](M0/M1_PLAN.md)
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
