import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { portfolioProjects } from '@/data/portfolio-v2';
import { pageMetadata } from '@/data/seo';
import { buildMetadata } from '@/lib/metadata';
import {
  getBreadcrumbStructuredData,
  getWebPageStructuredData,
} from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Selected Work | Priyanshu Chawda',
  description:
    'Selected engineering projects across native Windows software, Android, developer tools and API infrastructure.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Selected work by Priyanshu Chawda',
          description: pageMetadata.projects.description,
          path: '/projects',
        })}
      />
      <StructuredData
        data={getBreadcrumbStructuredData([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/projects' },
        ])}
      />
      <header className="page-intro">
        <p className="eyebrow">An evolving project index · 2026</p>
        <h1 className="display">Work made to answer a question.</h1>
        <p>
          Selected projects across systems, mobile software and developer
          infrastructure. Each has a different constraint; each taught me
          something I could not have learned by only reading about it.
        </p>
      </header>
      <section className="work-list" aria-label="Selected projects">
        {portfolioProjects.map((project) => (
          <article key={project.number} className="work-row">
            <span className="work-number">{project.number}</span>
            <div>
              <span className="work-field">{project.field}</span>
              <h2 className="display" style={{ marginTop: 9 }}>
                {project.href.startsWith('https://') ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name}
                  </a>
                ) : (
                  <Link href={project.href}>{project.name}</Link>
                )}
              </h2>
              <p>{project.description}</p>
              <p>{project.proof}</p>
            </div>
            {project.href.startsWith('https://') ? (
              <a
                className="work-out"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name}: ${project.linkLabel}`}
              >
                Open ↗
              </a>
            ) : (
              <Link
                className="work-out"
                href={project.href}
                aria-label={`Open ${project.name}: ${project.linkLabel}`}
              >
                Open ↗
              </Link>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
