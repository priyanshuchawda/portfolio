import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { SectionHeading } from '@/components/SectionHeading';
import { StructuredData } from '@/components/StructuredData';
import { pageMetadata } from '@/data/seo';
import { getWritingPath, writingIdeas, writingPosts } from '@/data/writing';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata(pageMetadata.writing);

export default function WritingPage() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <StructuredData
        data={getWebPageStructuredData({
          name: pageMetadata.writing.title,
          description: pageMetadata.writing.description,
          path: pageMetadata.writing.path,
        })}
      />

      <div className="container mx-auto max-w-4xl space-y-16 px-6 pt-20 pb-20">
        <PageHeader
          eyebrow="Writing"
          title="Writing by Priyanshu Chawda"
          description="Notes on AI workflows, MCP servers, LLMs, Gemini AI, and developer tools."
        />

        <section className="space-y-6">
          <SectionHeading
            title="Technical explainers"
            description="Practical notes with code examples, architecture breakdowns, failure modes, references, and follow-up builds."
          />
          <div className="grid gap-5">
            {writingPosts.map((post) => (
              <Link
                key={post.slug}
                href={getWritingPath(post.slug)}
                className="group rounded-lg border border-border bg-muted/10 p-6 transition-colors hover:border-accent/60"
              >
                <article className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <time
                      dateTime={post.updatedAt}
                      className="text-muted-foreground"
                    >
                      Updated {post.updatedAt}
                    </time>
                    <span className="text-muted-foreground">/</span>
                    <span className="text-muted-foreground">
                      {post.readingTime}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="leading-relaxed text-muted-foreground">
                      {post.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            title="Planned Deep Dives"
            description="Technical posts I am building toward as the project work gets more production-focused."
          />
          <ul className="grid gap-3">
            {writingIdeas.map((idea) => (
              <li
                key={idea}
                className="rounded-lg border border-border bg-muted/10 px-5 py-4 font-medium"
              >
                {idea}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
