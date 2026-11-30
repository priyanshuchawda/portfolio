# Repository guidance

<!-- postman-cli:installation:start -->

Postman CLI is installed on this device, and can be used for API Engineering
work.
<!-- postman-cli:installation:end -->

- Read `node_modules/next/AGENTS.md` and the version-matched documentation in
  `node_modules/next/dist/docs/` before changing Next.js behavior,
  configuration, or routing. Verify that guidance against the installed Next.js
  version in `package.json`.
- Keep portfolio pages static-first and Server Component-first. Add client-side
  JavaScript only for interactions that need it.
- Keep public URLs and existing SEO behavior stable unless a task explicitly
  calls for a reviewed migration.
- Use TypeScript 7, Oxlint with type-aware checks, Oxfmt, Vitest, Playwright,
  and axe-core through the repository's package scripts. Do not reintroduce
  overlapping lint or formatting tools without documenting the gap they solve.
- Do not add CI/CD, automated deployments, or production changes unless
  explicitly requested.
