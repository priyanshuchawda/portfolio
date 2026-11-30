import Link from 'next/link';
import type { PortfolioProject } from '@/data/portfolio-v2';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectFeature({ project }: { project: PortfolioProject }) {
  return (
    <article className="project-feature">
      <div className="project-art">
        <ProjectArtwork kind={project.artwork} />
      </div>
      <div className="project-copy">
        <div className="project-meta">
          <span>{project.field}</span>
          <span>{project.number}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <p className="project-proof">{project.proof}</p>
        {project.href.startsWith('https://') ? (
          <a
            className="project-link"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.linkLabel}
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link className="project-link" href={project.href}>
            {project.linkLabel}
            <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </article>
  );
}
