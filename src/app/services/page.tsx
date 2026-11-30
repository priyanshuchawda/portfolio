import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Areas of Interest | Priyanshu Chawda',
  description:
    'Engineering areas Priyanshu Chawda explores through public software projects and experiments.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Engineering areas of interest',
          description:
            'Engineering interests represented by public projects and experiments.',
          path: '/services',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Areas of interest · Pune, India</p>
        <h1 className="display">Problems I keep coming back to.</h1>
        <p>
          These are themes I explore through projects and study—not a list of
          credentials or a promise about work I have not done.
        </p>
      </header>
      <section className="work-list" aria-label="Engineering interests">
        <article className="work-row">
          <span className="work-number">01</span>
          <div>
            <span className="work-field">Systems and native software</span>
            <h2 className="display">Where timing and resources matter.</h2>
            <p>
              Capture pipelines, queues, hardware encoding, media timing and the
              fallback paths a desktop application needs when hardware behavior
              changes.
            </p>
          </div>
          <Link className="work-out" href="/projects/screen-recorder">
            Recorder ↗
          </Link>
        </article>
        <article className="work-row">
          <span className="work-number">02</span>
          <div>
            <span className="work-field">
              On-device and local-first software
            </span>
            <h2 className="display">Useful features with clear boundaries.</h2>
            <p>
              Android applications, encrypted local storage, optional inference
              and interfaces that keep a person in control of consequential
              actions.
            </p>
          </div>
          <a
            className="work-out"
            href="https://github.com/priyanshuchawda/retenqo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Retenqo ↗
          </a>
        </article>
        <article className="work-row">
          <span className="work-number">03</span>
          <div>
            <span className="work-field">Developer infrastructure</span>
            <h2 className="display">Small, explicit tools.</h2>
            <p>
              Typed protocols, read-only analysis, permission boundaries and
              automation that explains what it can inspect or change.
            </p>
          </div>
          <Link className="work-out" href="/projects">
            View work ↗
          </Link>
        </article>
        <article className="work-row">
          <span className="work-number">04</span>
          <div>
            <span className="work-field">
              Evaluation and embedded experiments
            </span>
            <h2 className="display">Testing the claim, not just the demo.</h2>
            <p>
              Small evaluation pilots, microcontroller projects and simulations
              with the difference between software evidence and physical
              validation stated clearly.
            </p>
          </div>
          <Link className="work-out" href="/lab">
            Visit lab ↗
          </Link>
        </article>
      </section>
    </main>
  );
}
