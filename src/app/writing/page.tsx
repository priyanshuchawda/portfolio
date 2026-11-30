import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { pageMetadata } from '@/data/seo';
import { getWritingPath, writingPosts } from '@/data/writing';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Notes | Priyanshu Chawda',
  description:
    'Technical notes and explainers by Priyanshu Chawda, written around software systems, developer tools and machine learning.',
  path: '/writing',
});

export default function WritingPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Technical notes by Priyanshu Chawda',
          description: pageMetadata.writing.description,
          path: '/writing',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Notes from the workbench</p>
        <h1 className="display">A slower place to explain the why.</h1>
        <p>
          These notes make room for examples and context. Over time, I want them
          to grow from projects and experiments I can show, with sources and
          limitations close to the claims.
        </p>
      </header>
      <section className="work-list" aria-label="Published writing">
        {writingPosts.map((post, index) => (
          <article key={post.slug} className="work-row">
            <span className="work-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="work-field">
                <time dateTime={post.publishedAt}>{post.publishedAt}</time> ·{' '}
                {post.readingTime}
              </span>
              <h2 className="display">
                <Link href={getWritingPath(post.slug)}>{post.title}</Link>
              </h2>
              <p>{post.summary}</p>
              <div className="interest-list">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <Link
              className="work-out"
              href={getWritingPath(post.slug)}
              aria-label={`Read ${post.title}`}
            >
              Read ↗
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
