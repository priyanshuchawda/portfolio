import Link from 'next/link';
import Image from 'next/image';
import type { portfolioProjects } from '@/data/project-studies';
import { ProjectArtwork } from './ProjectArtwork';

type PortfolioProject = (typeof portfolioProjects)[number];

export function ProjectFeature({
  project,
  index,
  headingLevel = 3,
  showProof = true,
}: {
  project: PortfolioProject;
  index: number;
  headingLevel?: 2 | 3;
  showProof?: boolean;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article
      className={`project-feature project-feature-${index + 1} project-feature-${project.slug}`}
    >
      <div className="project-art">
        {project.image ? (
          <figure className="project-photo">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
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
        <Heading>
          <Link href={project.href}>{project.name}</Link>
        </Heading>
        <p>{project.description}</p>
        <p className="project-feature-technologies">
          {project.technologies.slice(0, 4).join(' · ')}
        </p>
        {showProof ? (
          <p className="project-proof">
            {project.evidenceHighlight ?? project.proof}
          </p>
        ) : null}
        <p className="project-status">{project.status}</p>
        <div className="project-feature-actions">
          <Link className="project-link" href={project.href}>
            View project <span aria-hidden="true">↗</span>
          </Link>
          {project.sourceUrl ? (
            <a
              className="project-link project-source-link"
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source code <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {project.websiteUrl ? (
            <a
              className="project-link project-website-link"
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit site <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {project.releaseUrl ? (
            <a
              className="project-link project-release-link"
              href={project.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Releases <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
