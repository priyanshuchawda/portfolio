import Link from 'next/link';
import type { PortfolioStudy } from '@/data/project-studies';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectStudy({ study }: { study: PortfolioStudy }) {
  return (
    <main id="main-content" className="page-wrap">
      <nav aria-label="Breadcrumb" className="eyebrow article-breadcrumb">
        <Link href="/">Home</Link> / <Link href="/projects">Work</Link> /{' '}
        {study.name}
      </nav>
      <header className="case-hero">
        <p className="eyebrow">{study.field}</p>
        <h1 className="display">{study.title}</h1>
        <p>{study.summary}</p>
        <a
          className="project-link"
          href={study.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the public source <span aria-hidden="true">↗</span>
        </a>
      </header>
      <div className="case-banner">
        <ProjectArtwork kind={study.artwork} />
      </div>
      <section className="case-grid">
        <div className="case-side">01 / The question</div>
        <div className="case-body">
          <h2>What I wanted to understand.</h2>
          <p>{study.question}</p>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">02 / The approach</div>
        <div className="case-body">
          <h3>Decisions that shape the work.</h3>
          <ul>
            {study.approach.map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">03 / Evidence</div>
        <div className="case-body">
          <h3>What the repository supports.</h3>
          <p>{study.evidence}</p>
          <ul className="study-tech">
            {study.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">04 / Limits</div>
        <div className="case-body">
          <h3>What this does not establish.</h3>
          <div className="evidence-callout">{study.limitation}</div>
          <Link className="project-link" href="/projects">
            Return to the work index <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
