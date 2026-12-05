import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { StructuredData } from '@/components/StructuredData';
import { ProjectArtwork } from '@/components/portfolio/ProjectArtwork';
import { featuredStudies, selectedStudies } from '@/data/project-studies';
import { orderedWritingPosts } from '@/data/writing';
import { siteConfig } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';
import './personal-home.css';

export const metadata: Metadata = buildMetadata({
  title: 'Priyanshu Chawda — Software Engineering, Systems & AI',
  description:
    'I build software, explore intelligent systems, and care about how things work. Selected work in native systems, visual reasoning and Android.',
  path: '/',
});

export default function Home() {
  const [screenRecorder, pidfactory, nimbule] = featuredStudies;
  const latestNote = orderedWritingPosts[0];

  return (
    <main id="main-content" className="personal-home">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Priyanshu Chawda — Software Engineering, Systems & AI',
          description:
            'A personal engineering website featuring native software, visual reasoning research and Android applications.',
          path: '/',
          type: 'ProfilePage',
        })}
      />
      <div className="page-wrap personal-home-wrap">
        <section className="personal-hero" aria-labelledby="home-title">
          <div>
            <p className="eyebrow">Hi, I’m</p>
            <h1 id="home-title">Priyanshu Chawda</h1>
            <p className="personal-hero-lede">
              I build software, explore intelligent systems, and care about how
              things work.
            </p>
            <p className="personal-hero-detail">
              My work spans native applications, visual-reasoning research and
              Android software.
            </p>
            <div className="personal-actions">
              <Link className="button-primary" href="#selected-work">
                Explore my work
              </Link>
              <a
                className="text-link"
                href="/documents/priyanshu-chawda-resume.pdf"
                download
              >
                Download résumé PDF <span aria-hidden="true">↗</span>
              </a>
            </div>
            <nav className="personal-social" aria-label="Professional links">
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={`mailto:${siteConfig.email}`}>Email</a>
            </nav>
          </div>
          <div className="personal-hero-mark" aria-hidden="true">
            <span className="mark-orbit mark-orbit-one" />
            <span className="mark-orbit mark-orbit-two" />
            <span className="mark-node mark-node-one" />
            <span className="mark-node mark-node-two" />
            <span className="mark-core">
              pc<span>.</span>
            </span>
            <small>Native · Android · AI</small>
          </div>
        </section>

        <section
          className="personal-work"
          id="selected-work"
          aria-labelledby="work-title"
        >
          <div className="personal-section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">Projects I’ve built and studied</h2>
            </div>
            <Link href="/projects">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <article className="lead-project lead-recorder">
            <Link
              className="lead-project-media"
              href="/projects/screen-recorder"
              aria-label="View ScreenRecorder case study"
            >
              {screenRecorder.image ? (
                <Image
                  src={screenRecorder.image.src}
                  alt={screenRecorder.image.alt}
                  width={screenRecorder.image.width}
                  height={screenRecorder.image.height}
                  sizes="(max-width: 760px) 100vw, 58vw"
                  priority
                />
              ) : (
                <ProjectArtwork kind={screenRecorder.artwork} />
              )}
              <span className="media-open">View case study ↗</span>
            </Link>
            <div className="lead-project-copy">
              <p className="eyebrow">01 · Native systems · C++20</p>
              <h3>
                <Link href="/projects/screen-recorder">ScreenRecorder</Link>
              </h3>
              <p>
                A native Windows recorder built around GPU-aware capture,
                real-time encoding and timing.
              </p>
              <p className="lead-project-proof">
                The latest release reports 164 CTest checks passed. One
                documented five-minute 1080p60 run averaged about 39.5 FPS.
              </p>
              <div className="project-links">
                <Link href="/projects/screen-recorder">Case study</Link>
                <a href={screenRecorder.href} target="_blank" rel="noreferrer">
                  Source code ↗
                </a>
              </div>
            </div>
          </article>

          <div className="supporting-projects">
            <article className="support-project support-research">
              <Link className="support-art" href="/projects/pidfactory">
                <ProjectArtwork kind={pidfactory.artwork} />
                <span className="support-art-cta">View PIDFactory ↗</span>
              </Link>
              <div className="support-copy">
                <p className="eyebrow">02 · Research engineering</p>
                <h3>
                  <Link href="/projects/pidfactory">PIDFactory</Link>
                </h3>
                <p>
                  Generating structured engineering diagrams for
                  visual-reasoning model evaluation.
                </p>
                <Link className="text-link" href="/projects/pidfactory">
                  Research overview ↗
                </Link>
              </div>
            </article>
            <article className="support-project support-nimbule">
              <Link className="support-art" href="/projects/nimbule">
                <ProjectArtwork kind={nimbule.artwork} />
                <span className="support-art-cta">View Nimbule ↗</span>
              </Link>
              <div className="support-copy">
                <p className="eyebrow">03 · Android · Kotlin</p>
                <h3>
                  <Link href="/projects/nimbule">Nimbule</Link>
                </h3>
                <p>
                  Native home-screen widgets for weather, calendar, music and
                  everyday context.
                </p>
                <Link className="text-link" href="/projects/nimbule">
                  Project overview ↗
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="other-work" aria-labelledby="other-work-title">
          <div className="personal-section-heading">
            <div>
              <p className="eyebrow">More projects</p>
              <h2 id="other-work-title">Other work</h2>
            </div>
            <Link href="/projects">Browse the archive ↗</Link>
          </div>
          <div className="other-work-list">
            {selectedStudies.map((study) => (
              <article key={study.slug}>
                <span
                  className={`project-index project-index-${study.slug}`}
                  aria-hidden="true"
                />
                <div>
                  <h3>
                    <Link href={`/projects/${study.slug}`}>{study.name}</Link>
                  </h3>
                  <p>{study.summary}</p>
                </div>
                <Link
                  className="row-arrow"
                  href={`/projects/${study.slug}`}
                  aria-label={`View ${study.name}`}
                >
                  ↗
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="personal-bottom-grid">
          <div className="notebook-card">
            <p className="eyebrow">From my notebook</p>
            <h2>
              <Link href={`/writing/${latestNote.slug}`}>
                {latestNote.title}
              </Link>
            </h2>
            <p>{latestNote.summary}</p>
            <Link className="text-link" href="/writing">
              More writing ↗
            </Link>
          </div>
          <div className="research-card">
            <p className="eyebrow">Research &amp; experiments</p>
            <h2>Questions worth testing.</h2>
            <p>
              Model evaluation, embedded experiments and the details behind
              software systems.
            </p>
            <Link className="text-link" href="/research">
              Explore research ↗
            </Link>
          </div>
        </section>

        <section className="personal-contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s connect.</h2>
            <p>
              For engineering opportunities or a conversation about software and
              systems.
            </p>
          </div>
          <div>
            <a href={`mailto:${siteConfig.email}`}>Email ↗</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
