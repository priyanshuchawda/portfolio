import Link from 'next/link';
import type { PortfolioStudy } from '@/data/project-studies';
import { ProjectArtwork } from './ProjectArtwork';
import { MediaLightbox } from './MediaLightbox';

export function ProjectStudy({ study }: { study: PortfolioStudy }) {
  const sections = {
    questionLabel: study.sections?.questionLabel ?? 'The question',
    questionHeading:
      study.sections?.questionHeading ?? 'What I wanted to understand.',
    approachLabel: study.sections?.approachLabel ?? 'My contributions',
    approachHeading:
      study.sections?.approachHeading ?? 'Decisions that shape the work.',
    evidenceLabel: study.sections?.evidenceLabel ?? 'Evidence',
    evidenceHeading:
      study.sections?.evidenceHeading ?? 'What the repository supports.',
    limitsLabel: study.sections?.limitsLabel ?? 'Limits',
    limitsHeading:
      study.sections?.limitsHeading ?? 'What this does not establish.',
    futureLabel: study.sections?.futureLabel ?? 'What comes next',
    futureHeading: study.sections?.futureHeading ?? 'Future direction',
  };

  return (
    <main
      id="main-content"
      className={`page-wrap project-case project-case-${study.slug}`}
    >
      <nav aria-label="Breadcrumb" className="eyebrow article-breadcrumb">
        <Link href="/">Home</Link> / <Link href="/projects">Work</Link> /{' '}
        {study.name}
      </nav>
      <header className="case-hero">
        <p className="eyebrow">{study.field}</p>
        <p className="case-status">{study.status}</p>
        <h1 className="display study-name">{study.name}</h1>
        <h2 className="study-title">{study.title}</h2>
        <p>{study.summary}</p>
        {study.href ? (
          <a
            className="project-link"
            href={study.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source code <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {study.websiteUrl ? (
          <a
            className="project-link"
            href={study.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {study.releaseUrl ? (
          <a
            className="project-link"
            href={study.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Releases <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </header>
      <div
        className={`case-banner ${study.image ? 'has-media' : 'has-diagram'}`}
      >
        {study.image ? (
          <MediaLightbox
            media={{
              ...study.image,
              sizes: '(max-width: 760px) 100vw, 80vw',
              priority: true,
            }}
          />
        ) : (
          <ProjectArtwork kind={study.artwork} />
        )}
      </div>
      <section className="case-grid">
        <div className="case-side">01 / {sections.questionLabel}</div>
        <div className="case-body">
          <h2>{sections.questionHeading}</h2>
          <p>{study.question}</p>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">02 / {sections.approachLabel}</div>
        <div className="case-body">
          <h2>{sections.approachHeading}</h2>
          <ul>
            {study.approach.map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">03 / {sections.evidenceLabel}</div>
        <div className="case-body">
          <h2>{sections.evidenceHeading}</h2>
          <p>{study.evidence}</p>
          <ul className="study-tech">
            {study.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">04 / {sections.limitsLabel}</div>
        <div className="case-body">
          <h2>{sections.limitsHeading}</h2>
          <div className="evidence-callout">{study.limitation}</div>
          <Link className="project-link" href="/projects">
            Return to the work index <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      {study.futureDirection?.length ? (
        <section className="case-grid">
          <div className="case-side">05 / {sections.futureLabel}</div>
          <div className="case-body">
            <h2>{sections.futureHeading}</h2>
            <ul>
              {study.futureDirection.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
