import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import { StructuredData } from '@/components/StructuredData';
import { portfolioProjects } from '@/data/portfolio-v2';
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
              I like building software <em>and understanding how it works.</em>
            </h1>
            <p className="hero-intro">
              I make things across native systems, Android, developer tools and
              machine learning. Then I try to understand the parts that make
              them work.
            </p>
            <div className="hero-actions">
              <Link className="button-primary" href="/projects">
                Explore selected work <span aria-hidden="true">↘</span>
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
          <div
            className="hero-visual"
            aria-label="Abstract orbital illustration connecting systems, software and experiments"
          >
            <div className="orbital" aria-hidden="true">
              <span className="orbit-center">pc</span>
              <span className="orbit-label orbit-a">systems</span>
              <span className="orbit-label orbit-b">software</span>
              <span className="orbit-label orbit-c">experiments</span>
            </div>
            <span className="hero-index">NOTES FROM THE WORKBENCH · 2026</span>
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
          {portfolioProjects.slice(0, 4).map((project) => (
            <ProjectFeature key={project.number} project={project} />
          ))}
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
              Curiosity is useful when it meets a constraint.
            </h2>
          </div>
          <div className="split-note-body">
            <p>
              I’m drawn to the seams between parts: where a frame waits for an
              encoder, where a mobile app meets a small model, or where a tool
              needs to earn the trust it asks for. I like making those seams
              visible, testing what I can, and being clear about what is still
              an open question.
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
              A place for the how, not just the what.
            </h2>
          </div>
          <div>
            <p>
              I’m collecting careful write-ups of the experiments, trade-offs
              and bugs that changed how a project works. The notes will grow
              from work I can show and evidence I can stand behind.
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
