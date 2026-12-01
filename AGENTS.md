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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->
