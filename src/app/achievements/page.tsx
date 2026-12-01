import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { projectMilestones } from '@/data/achievements';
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
      <section className="work-list" aria-label="Selected project milestones">
        {projectMilestones.map((milestone, index) => (
          <article className="work-row" key={milestone.title}>
            <span className="work-number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="work-field">{milestone.category}</span>
              <h2 className="display">{milestone.title}</h2>
              <p>{milestone.summary}</p>
            </div>
            <a
              className="work-out"
              href={milestone.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {milestone.label} ↗
            </a>
          </article>
        ))}
      </section>
      <p className="split-note-body">
        For project details and limitations, see the{' '}
        <Link href="/projects">work index</Link> and{' '}
        <Link href="/lab">lab notes</Link>.
      </p>
    </main>
  );
}
