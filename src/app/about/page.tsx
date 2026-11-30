import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'About | Priyanshu Chawda',
  description:
    'A little about Priyanshu Chawda: a Computer Engineering student who enjoys building software and understanding how its parts fit together.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'About Priyanshu Chawda',
          description:
            'A personal introduction to Priyanshu Chawda, Computer Engineering student and software builder.',
          path: '/about',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">A little context · Pune, India</p>
        <h1 className="display">
          I’m curious about what happens under the surface.
        </h1>
        <p>
          I’m Priyanshu, a B.Tech Computer Engineering student expected to
          graduate in 2028. I like building software, then following the
          questions that appear once it meets real constraints.
        </p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">The through-line</p>
          <h2 className="display">
            Making useful things—and learning how they behave.
          </h2>
        </div>
        <div className="split-note-body">
          <p>
            That curiosity has taken me into native Windows capture and media
            pipelines, Android apps that work with local data, developer tools,
            and small experiments in evaluation and embedded systems.
          </p>
          <p>
            I’m less interested in a technology label than in the boundaries
            around it: what it can safely do, how it fails, and what evidence
            tells me it is working. Some of that evidence is promising; some of
            it is a note to keep investigating.
          </p>
          <div className="interest-list">
            <span>Systems</span>
            <span>Android</span>
            <span>Local inference</span>
            <span>Developer tools</span>
            <span>Mathematics</span>
            <span>Embedded experiments</span>
          </div>
        </div>
      </section>
      <section className="split-note">
        <div>
          <p className="eyebrow">The current chapter</p>
          <h2 className="display">Computer Engineering, expected 2028.</h2>
        </div>
        <div className="split-note-body">
          <p>
            I’m studying Computer Engineering and building a clearer public
            record of the work I do outside class. This site is part of that
            record: project context, decisions, experiments and the limits of
            what I’ve measured.
          </p>
          <p>
            I’m drawn to teams that care about fundamentals, clear communication
            and making software that behaves well beyond the happy path.
          </p>
          <Link className="project-link" href="/resume">
            View the concise résumé <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="reading-room">
        <div>
          <p className="eyebrow">Where to go next</p>
          <h2 className="display">Start with the work.</h2>
        </div>
        <div>
          <p>
            Follow a native media pipeline, browse the project index, or see
            what I’m exploring right now.
          </p>
          <div className="footer-links">
            <Link href="/projects">Selected work ↗</Link>
            <Link href="/lab">The lab ↗</Link>
            <Link href="/now">Now ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
