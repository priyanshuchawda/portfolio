import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Milestones & Evidence | Priyanshu Chawda',
  description:
    'A concise record of project releases and repository-reported engineering checks, with scope and verification limits.',
  path: '/achievements',
});

export default function AchievementsPage() {
  return (
    <main id="main-content" className="page-wrap achievements-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Milestones and engineering evidence',
          description:
            'Selected public project milestones with evidence scope.',
          path: '/achievements',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Milestones · evidence with context</p>
        <h1 className="display">Selected project evidence</h1>
        <p>
          This page keeps a few inspectable project milestones and says where
          the evidence comes from. Repository-reported checks are attributed;
          they are not presented as checks rerun by this portfolio.
        </p>
      </header>
      <section className="work-list" aria-label="Selected milestones">
        <article className="work-row">
          <span className="work-number">01</span>
          <div>
            <span className="work-field">
              Native software · public repository
            </span>
            <h2 className="display">
              A recording pipeline with its constraints in view.
            </h2>
            <p>
              The Screen Recorder repository documents 164 release tests and one
              five-minute 1080p60 run averaging about 39.5 FPS. The test suite
              was not rerun for this site; battery-dependent motion reliability
              remains an open limitation.
            </p>
          </div>
          <a
            className="work-out"
            href="https://github.com/priyanshuchawda/screen-recorder"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source ↗
          </a>
        </article>
        <article className="work-row">
          <span className="work-number">02</span>
          <div>
            <span className="work-field">Android · public release</span>
            <h2 className="display">Retenqo v0.1.4.</h2>
            <p>
              Its release documentation reports 114 JVM tests, six Android
              instrumentation tests and a signed upgrade check on Android 16,
              recorded on 25 November 2026. Those checks were not rerun here and
              do not imply broad device coverage.
            </p>
          </div>
          <a
            className="work-out"
            href="https://github.com/priyanshuchawda/retenqo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source ↗
          </a>
        </article>
        <article className="work-row">
          <span className="work-number">03</span>
          <div>
            <span className="work-field">
              Embedded experiment · public repository
            </span>
            <h2 className="display">An ESP8266 rover, tested in simulation.</h2>
            <p>
              The repository records simulation and compile checks. The firmware
              was not flashed, so physical movement, sensing and stop behavior
              remain unverified.
            </p>
          </div>
          <a
            className="work-out"
            href="https://github.com/priyanshuchawda/AgriRover"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source ↗
          </a>
        </article>
      </section>
      <p className="split-note-body">
        For project details and limitations, see the{' '}
        <Link href="/projects">work index</Link> and{' '}
        <Link href="/lab">lab notes</Link>.
      </p>
    </main>
  );
}
