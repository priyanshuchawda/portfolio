import Link from 'next/link';
import type { PortfolioStudy } from '@/data/project-studies';
import { ProjectArt, ProjectKicker } from './ProjectArt';

export function JournalConcept({ projects }: { projects: PortfolioStudy[] }) {
  const [recorder, portfolio, nimbule, health, camera, gemma] = projects;
  return (
    <div className="journal-shell">
      <header className="journal-topline">
        <span>
          PRIYANSHU CHAWDA <i>·</i> ENGINEERING NOTES
        </span>
        <span>ISSUE 01 / PUNE, INDIA</span>
      </header>
      <section className="journal-intro">
        <p className="journal-overline">
          COMPUTER ENGINEERING STUDENT · CLASS OF 2028
        </p>
        <h1>
          Building things
          <br />
          to understand
          <br />
          <em>how they work.</em>
        </h1>
        <div className="journal-intro-foot">
          <p>
            I’m Priyanshu Chawda. I work across native software, Android, AI
            infrastructure and hardware experiments.
          </p>
          <span>
            Native systems
            <br />
            On-device AI
            <br />
            Performance work
          </span>
        </div>
        <div className="journal-stamp">
          01
          <br />
          <small>PORTFOLIO</small>
        </div>
      </section>
      <section className="journal-feature">
        <div className="journal-feature-head">
          <ProjectKicker project={recorder} />
          <span>FEATURED PROJECT / 01</span>
        </div>
        <div className="journal-feature-layout">
          <div>
            <p className="journal-label">REAL-TIME SYSTEMS / C++20</p>
            <h2>
              {recorder.name}
              <br />
              <em>from pixel to file.</em>
            </h2>
            <p>{recorder.summary}</p>
            <Link href={`/projects/${recorder.slug}`}>
              Open the engineering log <b>↗</b>
            </Link>
          </div>
          <ProjectArt project={recorder} />
        </div>
        <div className="journal-caption">
          <span>01 — Capture, encode, write.</span>
          <span>Architecture sketch · illustrative</span>
        </div>
      </section>
      <section className="journal-contents">
        <div className="journal-margin">
          A RECORD OF
          <br />
          THINGS MADE
          <br />
          AND QUESTIONS
          <br />
          STILL OPEN
        </div>
        <div className="journal-projects">
          <div className="journal-section-title">
            <span>SELECTED WORK</span>
            <h2>Projects, in progress.</h2>
          </div>
          <article className="journal-project journal-project-nimbule">
            <span className="journal-serial">02</span>
            <div>
              <ProjectKicker project={nimbule} />
              <h3>{nimbule.name}</h3>
              <p>{nimbule.summary}</p>
              <Link href={`/projects/${nimbule.slug}`}>Read project ↗</Link>
            </div>
            <ProjectArt project={nimbule} />
          </article>
          <article className="journal-project journal-project-health">
            <span className="journal-serial">03</span>
            <div>
              <ProjectKicker project={health} />
              <h3>{health.name}</h3>
              <p>{health.summary}</p>
              <Link href={`/projects/${health.slug}`}>Read project ↗</Link>
            </div>
            <ProjectArt project={health} />
          </article>
          <div className="journal-small-projects">
            {[portfolio, camera, gemma].map((project) => (
              <article key={project.slug}>
                <span>
                  {project.number} / {project.field.split(' · ')[0]}
                </span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <Link href={`/projects/${project.slug}`}>Project notes ↗</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="journal-signoff">
        <span>BUILD / MEASURE / IMPROVE</span>
        <h2>
          Still learning.
          <br />
          <em>Still building.</em>
        </h2>
        <Link href="/about">A little more about me ↗</Link>
      </section>
    </div>
  );
}
