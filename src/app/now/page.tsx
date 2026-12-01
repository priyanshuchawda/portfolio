import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Now | Priyanshu Chawda',
  description:
    'Current focus on native systems, on-device AI, Android performance research and Portfolio V2 case studies.',
  path: '/now',
});

export default function NowPage() {
  return (
    <main id="main-content" className="page-wrap now-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Now — Priyanshu Chawda',
          description: 'Current learning and building focus.',
          path: '/now',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Now · updated 1 December 2026</p>
        <h1 className="display">What I’m working on</h1>
        <p>
          A small snapshot, not a live activity feed. I’ll update it when the
          focus actually changes.
        </p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">Building</p>
          <h2 className="display">Portfolio V2 and native systems work.</h2>
        </div>
        <div className="split-note-body">
          <p>
            I’m shaping this site around six engineering projects and the
            evidence behind them. The current case studies cover a Windows
            recording pipeline, Android widgets, a camera capability audit,
            on-device AI and API infrastructure.
          </p>
          <Link className="project-link" href="/projects">
            Explore the six flagship projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="split-note">
        <div>
          <p className="eyebrow">Learning</p>
          <h2 className="display">Systems and computing fundamentals.</h2>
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
