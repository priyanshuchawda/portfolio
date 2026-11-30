import Link from 'next/link';
import Image from 'next/image';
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
        <h1 className="display study-name">{study.name}</h1>
        <h2 className="study-title">{study.title}</h2>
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
        {study.image ? (
          <figure className="case-product-image">
            <Image
              src={study.image.src}
              alt={study.image.alt}
              width={1200}
              height={760}
              sizes="(max-width: 760px) 100vw, 80vw"
              priority
            />
            <figcaption>{study.image.caption}</figcaption>
          </figure>
        ) : (
          <ProjectArtwork kind={study.artwork} />
        )}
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
