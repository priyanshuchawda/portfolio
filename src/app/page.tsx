import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectFeature } from '@/components/portfolio/ProjectFeature';
import { EngineeringSignature } from '@/components/portfolio/EngineeringSignature';
import { StructuredData } from '@/components/StructuredData';
import { featuredProjects } from '@/data/project-studies';
import { siteConfig } from '@/lib/site';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';
import './home.css';
import './home-v3.css';

export const metadata: Metadata = buildMetadata({
  title: 'Priyanshu Chawda — Computer Engineering student',
  description:
    'I’m Priyanshu Chawda, a Computer Engineering student building native software, Android applications and on-device AI tools.',
  path: '/',
});

export default function Home() {
  return (
    <main id="main-content" className="home-main home-v2 home-v3">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Priyanshu Chawda — Computer Engineering student',
          description:
            'Personal engineering portfolio of Priyanshu Chawda, a Computer Engineering student expected to graduate in 2028, interested in native systems, on-device AI and performance engineering.',
          path: '/',
          type: 'ProfilePage',
        })}
      />

      <div className="page-wrap">
        <section
          className="home-v2-hero home-v3-hero"
          aria-labelledby="home-title"
        >
          <div className="home-v2-intro">
            <p className="eyebrow">Computer Engineering · Pune, India</p>
            <h1 id="home-title">
              Priyanshu <br />
              Chawda<span>.</span>
            </h1>
            <p className="home-v2-lede">
              I’m studying Computer Engineering (B.Tech, expected 2028). I build
              native software, Android apps and on-device AI tools, and I like
              finding out how they behave on real hardware.
            </p>
            <div className="home-v2-actions">
              <Link className="button-primary" href="/projects">
                Explore projects <span aria-hidden="true">↗</span>
              </Link>
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <Link href="/resume">Résumé</Link>
            </div>
          </div>
          <EngineeringSignature />
        </section>

        <section
          className="home-v2-work home-v3-work"
          aria-labelledby="work-title"
        >
          <div className="home-v2-section-head">
            <div>
              <p className="eyebrow">A selection of current work</p>
              <h2 id="work-title">Projects</h2>
            </div>
            <Link href="/projects">
              View all work <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div
            className="home-v3-exhibition"
            aria-label="Six flagship projects"
          >
            {featuredProjects.map((project, index) => (
              <ProjectFeature
                key={project.slug}
                project={project}
                index={index}
                headingLevel={3}
              />
            ))}
          </div>
        </section>

        <section className="home-v3-explore" aria-label="Explore more">
          <Link href="/lab" className="explore-block explore-lab">
            <span>Experiments</span>
            <strong>Lab</strong>
            <i aria-hidden="true">↗</i>
            <small>Hardware, prototypes and evaluation</small>
          </Link>
          <Link
            href="/writing/inside-a-recording-pipeline"
            className="explore-block explore-notes"
          >
            <span>Technical notes</span>
            <strong>Inside a real-time recording pipeline</strong>
            <i aria-hidden="true">↗</i>
            <small>Read the latest project write-up</small>
          </Link>
          <Link href="/now" className="explore-block explore-now">
            <span>Current focus</span>
            <strong>Now</strong>
            <i aria-hidden="true">↗</i>
            <small>What I’m building and learning</small>
          </Link>
        </section>
        <p className="home-v2-writing-link">
          More about me on <Link href="/about">About</Link>, or browse the{' '}
          <Link href="/writing">writing archive</Link>.
        </p>
      </div>
    </main>
  );
}
