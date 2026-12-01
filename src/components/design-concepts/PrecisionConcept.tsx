import Link from 'next/link';
import type { PortfolioStudy } from '@/data/project-studies';
import { ProjectArt, ProjectKicker } from './ProjectArt';

export function PrecisionConcept({ projects }: { projects: PortfolioStudy[] }) {
  const [recorder, portfolio, nimbule, health, camera, gemma] = projects;
  return (
    <div className="precision-shell">
      <header className="precision-masthead">
        <span>INDEPENDENT ENGINEERING / 2026</span>
        <span>COMPUTER ENGINEERING · PUNE, IN</span>
      </header>
      <section className="precision-hero">
        <div className="precision-identity">
          <span className="precision-index">PORTFOLIO / 01—06</span>
          <h1>
            Priyanshu
            <br />
            <i>Chawda</i>
            <sup>°</sup>
          </h1>
          <p>
            Native systems, on-device AI and the details that make software work
            well.
          </p>
          <div className="precision-links">
            <Link href="/projects">Explore the work ↗</Link>
            <a href="https://github.com/priyanshuchawda">GitHub ↗</a>
            <Link href="/contact">Contact ↗</Link>
          </div>
        </div>
        <div className="precision-specimen">
          <ProjectArt project={recorder} />
          <div>
            <span>01 / SYSTEMS</span>
            <span>CAPTURE → ENCODE → WRITE</span>
          </div>
          <small>ScreenRecorder / engineering study</small>
        </div>
        <div className="precision-side-note">
          BUILD
          <br />
          MEASURE
          <br />
          IMPROVE<span>— ENGINEERING PRACTICE</span>
        </div>
      </section>
      <section
        className="precision-work"
        aria-labelledby="precision-work-title"
      >
        <div className="precision-section-head">
          <p>SELECTED WORK / 2024—26</p>
          <h2 id="precision-work-title">
            Six projects.
            <br />
            <i>Different systems.</i>
          </h2>
          <span>Scroll to inspect ↘</span>
        </div>
        <article className="precision-project precision-project-primary">
          <ProjectKicker project={recorder} />
          <div className="precision-project-copy">
            <h3>{recorder.name}</h3>
            <p>
              Native Windows capture and hardware-aware encoding. A real-time
              pipeline designed to make timing, queues and failure paths
              visible.
            </p>
            <div className="precision-tags">
              <span>C++20</span>
              <span>Direct3D 11</span>
              <span>Media Foundation</span>
            </div>
            <Link href={`/projects/${recorder.slug}`}>
              Read the case study <b>↗</b>
            </Link>
          </div>
          <div className="precision-project-annotation">
            <span>ENGINEERING FOCUS / 03</span>
            <b>
              Capture timing
              <br />
              Queue behavior
              <br />
              Recovery paths
            </b>
            <i>DIAGNOSTICS / PER SESSION</i>
          </div>
        </article>
        <div className="precision-duo">
          {[portfolio, nimbule].map((project) => (
            <article
              key={project.slug}
              className={`precision-project precision-${project.slug}`}
            >
              <ProjectKicker project={project} />
              <ProjectArt project={project} />
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <Link href={`/projects/${project.slug}`}>Explore project ↗</Link>
            </article>
          ))}
        </div>
        <div className="precision-trio">
          {[health, camera, gemma].map((project) => (
            <article
              key={project.slug}
              className={`precision-project precision-${project.slug}`}
            >
              <ProjectKicker project={project} />
              <ProjectArt project={project} />
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <Link href={`/projects/${project.slug}`}>Explore project ↗</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="precision-end">
        <span>COMPUTER ENGINEERING · EXPECTED 2028</span>
        <h2>Build. Measure. Improve.</h2>
        <Link href="/about">More about Priyanshu ↗</Link>
      </section>
    </div>
  );
}
