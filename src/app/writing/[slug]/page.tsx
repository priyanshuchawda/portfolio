import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StructuredData } from '@/components/StructuredData';
import {
  getWritingPostBySlug,
  getWritingPath,
  writingPosts,
} from '@/data/writing';
import { buildMetadata } from '@/lib/metadata';
import { mdxArticles } from '@/data/mdx-articles';
import { ReadingProgress } from '@/components/portfolio/ReadingProgress';
import {
  getArticleStructuredData,
  getBreadcrumbStructuredData,
} from '@/lib/structured-data';

export const dynamicParams = false;

export async function generateStaticParams() {
  return writingPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getWritingPostBySlug(slug);

  if (!post) {
    return buildMetadata({
      title: 'Writing not found',
      description: 'This writing page could not be found.',
      path: '/writing',
    });
  }

  return buildMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: getWritingPath(post.slug),
    type: 'article',
    imagePath: `${getWritingPath(post.slug)}/opengraph-image`,
    imageAlt: post.metaTitle,
  });
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getWritingPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main id="main-content" className="page-wrap">
      <StructuredData data={getArticleStructuredData(post)} />
      <StructuredData
        data={getBreadcrumbStructuredData([
          { name: 'Home', path: '/' },
          { name: 'Writing', path: '/writing' },
          { name: post.title, path: getWritingPath(post.slug) },
        ])}
      />

      <article className="article-page">
        <ReadingProgress />
        <nav aria-label="Breadcrumb" className="eyebrow article-breadcrumb">
          <Link href="/">Home</Link> / <Link href="/writing">Notes</Link> /{' '}
          {post.title}
        </nav>
        <header className="article-header">
          <div className="article-dates">
            <time dateTime={post.publishedAt}>
              Published {post.publishedAt}
            </time>
            <span>/</span>
            <time dateTime={post.updatedAt}>Updated {post.updatedAt}</time>
            <span>/</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="display">{post.title}</h1>
          <p className="article-deck">{post.summary}</p>
          <div className="interest-list">
            {post.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </header>

        <div className="article-prose">
          {mdxArticles[post.slug]
            ? (() => {
                const Article = mdxArticles[post.slug]!;
                return <Article />;
              })()
            : post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="display">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="article-paragraph">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.code ? (
                    <pre>
                      <code>{section.code}</code>
                    </pre>
                  ) : null}
                </section>
              ))}
        </div>
      </article>
    </main>
  );
}
