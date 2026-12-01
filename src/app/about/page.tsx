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
    <main id="main-content" className="page-wrap about-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'About Priyanshu Chawda',
          description:
            'A personal introduction to Priyanshu Chawda, Computer Engineering student and software builder.',
          path: '/about',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">About · Pune, India</p>
        <h1 className="display">About me</h1>
        <p>
          I’m Priyanshu, a Computer Engineering student studying for a B.Tech
          degree, with graduation expected in 2028. I build native software,
          explore on-device AI and learn by testing systems on real hardware.
        </p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">My engineering focus</p>
          <h2 className="display">
            Native systems · On-device AI · Performance.
          </h2>
        </div>
        <div className="split-note-body">
          <p>
            That curiosity has taken me into native Windows capture and media
            pipelines, Android apps that work with local data, developer tools,
            and small experiments in evaluation and embedded systems.
          </p>
          <p>
            I like working close to the constraints: how work is scheduled, what
            a device exposes, where data goes and how to tell whether an
            optimization helped. I try to keep measurements and open questions
            visible alongside the implementation.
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
