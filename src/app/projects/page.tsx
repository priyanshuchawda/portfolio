import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import {
  archivedStudies,
  featuredProjects,
  projectStudies,
  selectedStudies,
} from '@/data/project-studies';
import { projects as legacyProjects } from '@/data/projects';
import { buildMetadata } from '@/lib/metadata';
import {
  getBreadcrumbStructuredData,
  getWebPageStructuredData,
} from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Work | Priyanshu Chawda',
  description:
    'Selected engineering projects in native software, visual-reasoning research, Android and applied AI.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      className="page-wrap projects-page personal-work-page"
    >
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Engineering work by Priyanshu Chawda',
          description: 'Selected software projects and research work.',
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
        <p className="eyebrow">Selected work · software and research</p>
        <h1 className="display">Work</h1>
        <p>
          A few projects that show what I build, what I investigate and how I
          approach technical problems.
        </p>
      </header>
      <section
        className="projects-exhibition flagship-exhibition"
        aria-label="Lead projects"
      >
        {featuredProjects.map((project, index) => (
          <ProjectFeature
            key={project.slug}
            project={project}
            index={index}
            headingLevel={2}
            showProof={index === 0}
          />
        ))}
      </section>
      <section
        className="work-selected-more"
        aria-labelledby="selected-more-title"
      >
        <p className="eyebrow">Selected additional work</p>
        <h2 id="selected-more-title" className="display">
          Other projects
        </h2>
        <div className="work-selected-list">
          {selectedStudies.map((study) => (
            <article key={study.slug}>
              <span className="eyebrow">{study.field}</span>
              <h3>
                <Link href={`/projects/${study.slug}`}>{study.name}</Link>
              </h3>
              <p>{study.summary}</p>
              <div className="project-links">
                <Link href={`/projects/${study.slug}`}>Project overview ↗</Link>
                {study.href ? (
                  <a href={study.href} target="_blank" rel="noreferrer">
                    Source code ↗
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="archive-section" aria-labelledby="archive-title">
        <p className="eyebrow">Archive</p>
        <h2 id="archive-title" className="display">
          Earlier projects and experiments
        </h2>
        <div className="archive-grid">
          {archivedStudies.map((study) => (
            <article key={study.slug} className="archive-item">
              <span className="eyebrow">{study.field}</span>
              <h3>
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
                <h3>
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
