import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Now | Priyanshu Chawda',
  description:
    'What Priyanshu Chawda is focused on while building Portfolio V2 and documenting engineering work.',
  path: '/now',
});

export default function NowPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Now — Priyanshu Chawda',
          description: 'Current learning and building focus.',
          path: '/now',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Now · updated 30 November 2026</p>
        <h1 className="display">What has my attention lately.</h1>
        <p>
          A small snapshot, not a live activity feed. I’ll update it when the
          focus actually changes.
        </p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">Building</p>
          <h2 className="display">A portfolio with room for the evidence.</h2>
        </div>
        <div className="split-note-body">
          <p>
            I’m rebuilding this site around a few deeper project stories: the
            problem, the parts, the decisions and what I still don’t know. The
            current focus is a native Windows recording pipeline and a small set
            of public software projects.
          </p>
          <Link className="project-link" href="/projects/screen-recorder">
            Read the recorder case study <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="split-note">
        <div>
          <p className="eyebrow">Learning</p>
          <h2 className="display">More fundamentals, fewer labels.</h2>
        </div>
        <div className="split-note-body">
          <p>
            I keep returning to how systems coordinate work: timing, queues,
            resource constraints, permissions and the way a user can see what a
            tool is doing.
          </p>
          <div className="interest-list">
            <span>Computer architecture</span>
            <span>Native performance</span>
            <span>Local inference</span>
            <span>Accessible interfaces</span>
          </div>
        </div>
      </section>
    </main>
  );
}
