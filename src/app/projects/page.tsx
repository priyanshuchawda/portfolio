import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import {
  archivedStudies,
  featuredProjects,
  projectStudies,
} from '@/data/project-studies';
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
    <main id="main-content" className="page-wrap projects-page">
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
        <h1 className="display">Projects</h1>
        <p>
          A selection of work across native systems, Android, developer tools
          and machine learning. Each case study links to its source and marks
          what has and has not been verified.
        </p>
      </header>
      <section
        className="projects-exhibition flagship-exhibition"
        aria-label="Six flagship projects"
      >
        {featuredProjects.map((project, index) => (
          <ProjectFeature
            key={project.slug}
            project={project}
            index={index}
            headingLevel={2}
          />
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
          {archivedStudies.map((study) => (
            <article key={study.slug} className="archive-item">
              <span className="eyebrow">{study.field}</span>
              <h3 className="display">
                <Link href={`/projects/${study.slug}`}>{study.name}</Link>
              </h3>
              <p>{study.summary}</p>
            </article>
          ))}
          {legacyProjects
            .filter(
              (project) =>
                !projectStudies.some(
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
