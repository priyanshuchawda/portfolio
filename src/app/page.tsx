import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import { ProjectArtwork } from '@/components/portfolio/ProjectArtwork';
import { StructuredData } from '@/components/StructuredData';
import { featuredStudies, portfolioProjects } from '@/data/project-studies';
import { siteConfig } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';
import './home.css';

export const metadata: Metadata = buildMetadata({
  title: 'Priyanshu Chawda — Computer Engineering student',
  description:
    'I’m a Computer Engineering student interested in software, AI and the systems behind them. Explore my projects, experiments and technical notes.',
  path: '/',
});

const selectedWork = featuredStudies.map((study) => {
  const project = portfolioProjects.find((item) => item.slug === study.slug);
  if (!project) throw new Error(`Missing portfolio project: ${study.slug}`);
  return { study, project };
});

export default function Home() {
  const [recorder, ...otherProjects] = selectedWork;
  if (!recorder) throw new Error('The homepage requires its featured project.');

  return (
    <main id="main-content" className="home-main home-v2">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Priyanshu Chawda — Computer Engineering student',
          description:
            'Personal engineering portfolio of Priyanshu Chawda, a Computer Engineering student expected to graduate in 2028.',
          path: '/',
          type: 'ProfilePage',
        })}
      />

      <div className="page-wrap">
        <section className="home-v2-hero" aria-labelledby="home-title">
          <div className="home-v2-intro">
            <p className="eyebrow">
              Native systems · On-device AI · Performance engineering
            </p>
            <h1 id="home-title">
              Priyanshu Chawda<span>.</span>
            </h1>
            <p className="home-v2-lede">
              I’m a Computer Engineering student (B.Tech, expected 2028). I
              build native software, explore on-device AI and test how systems
              behave on real hardware.
            </p>
            <div className="home-v2-actions">
              <Link className="button-primary" href="/projects">
                Explore my work <span aria-hidden="true">↘</span>
              </Link>
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <Link href="/resume">Résumé</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div className="home-v2-gallery" aria-label="A sample of my work">
            <figure className="home-gallery-memory">
              <div className="home-gallery-widget-diagram" aria-hidden="true">
                <span>EVENT</span>
                <i>→</i>
                <span>UPDATE</span>
                <i>→</i>
                <span>RENDER</span>
              </div>
              <figcaption>Nimbule · Android widget engineering</figcaption>
            </figure>
            <figure className="home-gallery-environment">
              <div className="home-gallery-lens" aria-hidden="true">
                <i />
              </div>
              <figcaption>VeloxCamera · device research</figcaption>
            </figure>
            <div className="home-gallery-systems">
              <span>ALSO IN THE WORK</span>
              <strong>ScreenRecorder · native systems</strong>
              <strong>Google Health MCP · infrastructure</strong>
              <strong>GemmaControl · on-device AI</strong>
              <i aria-hidden="true">⌁</i>
            </div>
            <span className="home-gallery-caption">
              Build · measure · improve
            </span>
          </div>
        </section>

        <section className="home-v2-work" aria-labelledby="work-title">
          <div className="home-v2-section-head">
            <div>
              <p className="eyebrow">Build. Measure. Improve.</p>
              <h2 id="work-title">Selected projects</h2>
            </div>
            <Link href="/projects">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ProjectFeature project={recorder.project} index={0} />
          <div
            className="home-project-links"
            aria-label="More selected projects"
          >
            {otherProjects.map(({ study }) => (
              <article
                className={`home-project-link home-project-${study.slug}`}
                key={study.slug}
              >
                <span className="home-project-number">{study.number}</span>
                <div>
                  <p className="eyebrow">{study.field}</p>
                  <h3>
                    <Link href={`/projects/${study.slug}`}>{study.name}</Link>
                  </h3>
                  <p>{study.summary}</p>
                  <div className="home-project-actions">
                    <Link href={`/projects/${study.slug}`}>
                      View project <span aria-hidden="true">↗</span>
                    </Link>
                    <a href={study.href} target="_blank" rel="noreferrer">
                      Source code <span aria-hidden="true">↗</span>
                    </a>
                    {study.websiteUrl ? (
                      <a
                        href={study.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Website <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
                <div
                  className={`home-project-art home-project-art-${study.artwork}`}
                >
                  <ProjectArtwork kind={study.artwork} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-v2-next" aria-label="More to explore">
          <Link className="home-next-panel home-next-lab" href="/lab">
            <span className="eyebrow">Hardware · experiments · research</span>
            <strong>Lab</strong>
            <span>Boards, robotics and small tests →</span>
          </Link>
          <Link
            className="home-next-panel home-next-notes"
            href="/writing/inside-a-recording-pipeline"
          >
            <span className="eyebrow">Technical note</span>
            <strong>Inside a real-time recording pipeline</strong>
            <span>Read the article →</span>
          </Link>
          <Link className="home-next-panel home-next-about" href="/about">
            <span className="eyebrow">Background and interests</span>
            <strong>About</strong>
            <span>More about what I’m learning →</span>
          </Link>
        </section>
        <p className="home-v2-writing-link">
          Browse <Link href="/writing">all technical notes</Link>
        </p>
      </div>
    </main>
  );
}
