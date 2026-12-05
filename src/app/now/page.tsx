import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Now | Priyanshu Chawda',
  description:
    'A brief snapshot of the engineering questions and software projects currently on my mind.',
  path: '/now',
});

export default function NowPage() {
  return (
    <main id="main-content" className="page-wrap now-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Now — Priyanshu Chawda',
          description: 'Current engineering interests and project focus.',
          path: '/now',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Now · updated 5 December 2026</p>
        <h1 className="display">What I’m thinking about</h1>
        <p>A short snapshot of the work and questions I keep coming back to.</p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">Building</p>
          <h2 className="display">Native software and Android applications.</h2>
        </div>
        <div className="split-note-body">
          <p>
            ScreenRecorder, Nimbule and other application projects give me
            practical ways to explore real-time processing, device behavior,
            interface design and performance.
          </p>
          <Link className="project-link" href="/projects">
            Explore selected work ↗
          </Link>
        </div>
      </section>
      <section className="split-note">
        <div>
          <p className="eyebrow">Exploring</p>
          <h2 className="display">How models reason about visual structure.</h2>
        </div>
        <div className="split-note-body">
          <p>
            I’m interested in evaluation methods that make the task, answer and
            limits clear, alongside practical ways to run and use models on
            everyday hardware.
          </p>
          <Link className="project-link" href="/research">
            Research and experiments ↗
          </Link>
        </div>
      </section>
      <section className="split-note">
        <div>
          <p className="eyebrow">Reading and writing</p>
          <h2 className="display">
            The engineering details behind the result.
          </h2>
        </div>
        <div className="split-note-body">
          <p>
            When I have something useful to share, I write about implementation
            choices, experiments and what I learned from building.
          </p>
          <Link className="project-link" href="/writing">
            Read my notes ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
