import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import { StructuredData } from '@/components/StructuredData';
import { featuredStudies, portfolioProjects } from '@/data/project-studies';
import { pageMetadata } from '@/data/seo';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Priyanshu Chawda — Computer Engineering student & builder',
  description:
    'I build software and like understanding how it works — from native systems and Android apps to developer tools and machine learning evaluation.',
  path: '/',
});

export default function Home() {
  return (
    <main id="main-content" className="home-main">
      <StructuredData
        data={getWebPageStructuredData({
          name: pageMetadata.home.title,
          description:
            'Personal engineering portfolio of Priyanshu Chawda, a Computer Engineering student expected to graduate in 2028.',
          path: '/',
          type: 'ProfilePage',
        })}
      />
      <div className="page-wrap">
        <section className="hero" aria-labelledby="intro-title">
          <div className="hero-copy">
            <p className="eyebrow">Computer Engineering · Pune, India</p>
            <h1 id="intro-title" className="display">
              Priyanshu Chawda
              <span className="hero-statement">
                Building software. Exploring how things work.
              </span>
            </h1>
            <p className="hero-intro">
              I’m a Computer Engineering student working on native apps, local
              machine learning, developer tools and small computing experiments.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                Explore my work <span aria-hidden="true">↘</span>
              </Link>
              <Link className="text-link" href="/about">
                A little about me <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="hero-aside">
              <strong>B.Tech Computer Engineering</strong>
              <br />
              Expected graduation · 2028
            </div>
          </div>
          <div className="hero-visual field-note">
            <p className="eyebrow">FIELD NOTE · 001</p>
            <p className="field-note-title">Currently building</p>
            <div className="field-note-rule" />
            <p className="field-note-body">
              A Windows recorder that makes its capture, encoding and audio
              timing easier to inspect.
            </p>
            <Link href="/projects/screen-recorder" className="project-link">
              See the recorder <span aria-hidden="true">↗</span>
            </Link>
            <span className="hero-index">PUNE, INDIA · 2026</span>
          </div>
        </section>

        <div className="ticker" aria-label="Current interests">
          <span>Currently curious about</span>
          <span>systems</span>
          <span>local AI</span>
          <span>developer tools</span>
          <span>computer architecture</span>
          <span>small useful software</span>
        </div>

        <section className="section" aria-labelledby="work-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">01 / Selected work</p>
              <h2 id="work-title" className="display">
                Things I’ve been making.
              </h2>
            </div>
            <p>
              A few projects with real constraints, open questions and decisions
              worth explaining.
            </p>
          </div>
          {featuredStudies.slice(0, 1).map((project, index) => (
            <ProjectFeature
              key={project.slug}
              project={portfolioProjects[index]!}
              index={index}
            />
          ))}
          <div className="project-quick-list" aria-label="More selected work">
            {featuredStudies.slice(1).map((project) => (
              <Link
                className="project-quick-row"
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                <span className="eyebrow">{project.field}</span>
                <strong>{project.name}</strong>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <div
            className="section-head"
            style={{ marginTop: 42, marginBottom: 0 }}
          >
            <span className="eyebrow">
              More projects and experiments are on the way.
            </span>
            <Link href="/projects" className="project-link">
              See the work index <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="split-note" aria-labelledby="approach-title">
          <div>
            <p className="eyebrow">02 / How I think</p>
            <h2 id="approach-title" className="display">
              I like figuring out why the system behaves that way.
            </h2>
          </div>
          <div className="split-note-body">
            <p>
              A frame waiting for an encoder, a model running on a phone, a
              permission check around an API: I like understanding these details
              and testing what I can. When I have not tested something, I say
              so.
            </p>
            <div className="interest-list">
              <span>Systems engineering</span>
              <span>Local inference</span>
              <span>Android</span>
              <span>Developer infrastructure</span>
              <span>Visual evaluation</span>
            </div>
          </div>
        </section>

        <section className="reading-room" aria-labelledby="reading-title">
          <div>
            <p className="eyebrow">03 / The notebook</p>
            <h2 id="reading-title" className="display">
              Notes from the work.
            </h2>
          </div>
          <div>
            <p>
              Short technical explanations of decisions, bugs, experiments and
              results from projects I can show.
            </p>
            <Link href="/writing" className="project-link">
              Visit the notebook <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
