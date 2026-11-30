import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { portfolioProjects } from '@/data/project-studies';
import { projects as legacyProjects } from '@/data/projects';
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
        <p className="eyebrow">Projects · 2024—2026</p>
        <h1 className="display">Software I’ve built and studied.</h1>
        <p>
          A selection of work across native systems, Android, developer tools
          and machine learning. Each case study links to its source and marks
          what has and has not been verified.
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
              <p>{project.summary}</p>
              <p>{project.evidence}</p>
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
      <section className="archive-section" aria-labelledby="archive-title">
        <p className="eyebrow">Project archive</p>
        <h2 id="archive-title" className="display">
          Other projects
        </h2>
        <p className="archive-intro">
          Earlier projects remain available here. Their existing URLs are kept
          while the evidence and write-ups are reviewed.
        </p>
        <div className="archive-grid">
          {legacyProjects
            .filter(
              (project) =>
                !portfolioProjects.some(
                  (selected) => selected.slug === project.slug,
                ),
            )
            .map((project) => (
              <article key={project.slug} className="archive-item">
                <span className="eyebrow">{project.subtitle}</span>
                <h3 className="display">
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>
                <p>{project.summary}</p>
              </article>
            ))}
        </div>
      </section>
    </main>
  );
}
