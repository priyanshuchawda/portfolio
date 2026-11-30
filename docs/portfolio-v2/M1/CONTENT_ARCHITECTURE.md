# Proposed content architecture

This is a proposal for M3, not an implemented migration. Keep it file-based,
build-time validated and static-first.

```text
content/
  profile/profile.json
  projects/<slug>/index.mdx
  writing/<slug>.mdx
  lab/<slug>.mdx
src/
  app/                       # routes and metadata composition
  components/                # page and content primitives
  lib/content/               # discovery, schemas, registries
  lib/seo/                   # canonical, JSON-LD, sitemap helpers
  styles/                    # tokens and typography
public/
  images/projects/<slug>/
  documents/
```

## Data flow

1. A small build-time loader discovers explicit content files. An explicit
   registry controls public status/order and avoids accidental publication.
2. Zod validates frontmatter, slug, dates, links, image descriptions and
   project-specific evidence fields; invalid or duplicate slugs fail the build.
3. MDX is compiled through the Next.js MDX integration, with GFM and stable
   heading anchors. Shiki performs server/build-time code highlighting.
4. `generateStaticParams` emits known project/article routes; `dynamicParams` is
   disabled where all public content is known.
5. The same validated registry supplies page metadata, JSON-LD, sitemap, RSS,
   `llms.txt` and `ai-profile.json`, so facts do not drift across duplicate
   data.
6. Server Components render content. Client components are limited to actual
   interactions. Images use measured dimensions/`next/image` where compatible;
   fonts use `next/font` and a small self-hosted selection.

Keep trusted MDX code-reviewed because MDX supports embedded components and
JavaScript expressions. No CMS, database, runtime repository discovery, or
client-side Markdown renderer is needed for the current portfolio.

## Local fixture result

On 2026-11-30 a package-level fixture compiled with GFM, heading
slugs/autolinks, Shiki TypeScript highlighting and Zod metadata validation. A
separate minimal `@next/mdx` App Router fixture built with Next.js
16.4.6/Turbopack/TypeScript 7 when no custom Remark/Rehype functions were
passed. Passing imported plugin functions into `@next/mdx` failed with
Turbopack's “options are not serializable” loader error. The production app does
**not** yet enable the MDX plugin or migrate content. Before M3, choose a
Turbopack-compatible plugin configuration (or another build-time content
pipeline) and repeat the fixture with GFM and stable heading links in the actual
project.

## Primary documentation

- [Next.js MDX guide](https://nextjs.org/docs/app/guides/mdx)
- [Next.js dynamic routes and static params](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
- [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist)
- [Google's generative AI Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

Google's current guidance continues to rely on crawlability, Search eligibility,
and useful original content; no special AI markup is a substitute.
