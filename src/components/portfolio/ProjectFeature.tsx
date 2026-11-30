import Link from 'next/link';
import Image from 'next/image';
import type { portfolioProjects } from '@/data/project-studies';
import { ProjectArtwork } from './ProjectArtwork';

type PortfolioProject = (typeof portfolioProjects)[number];

export function ProjectFeature({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  return (
    <article className={`project-feature project-feature-${index + 1}`}>
      <div className="project-art">
        {project.image ? (
          <figure className="project-photo">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={1200}
              height={760}
              sizes="(max-width: 760px) 100vw, 60vw"
              priority={index === 0}
            />
            <figcaption>{project.image.caption}</figcaption>
          </figure>
        ) : (
          <ProjectArtwork kind={project.artwork} />
        )}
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
