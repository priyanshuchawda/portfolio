import type { Metadata } from 'next';
import Link from 'next/link';
import { ConceptThemeControl } from '@/components/design-concepts/ConceptThemeControl';
import './concepts.css';

export const metadata: Metadata = {
  title: 'Portfolio design concepts',
  description: 'Unindexed Portfolio V2 design concept previews.',
  robots: { index: false, follow: false },
};

const choices = [
  {
    slug: 'precision',
    mark: 'A',
    name: 'Precision Engineering Studio',
    note: 'A drawing-board composition for systems work.',
    style: 'index-a',
  },
  {
    slug: 'journal',
    mark: 'B',
    name: 'Independent Engineering Journal',
    note: 'An editorial reading rhythm and project record.',
    style: 'index-b',
  },
  {
    slug: 'workbench',
    mark: 'C',
    name: 'Interactive Systems Workbench',
    note: 'An inspectable project console with a live toy control.',
    style: 'index-c',
  },
] as const;

export default function DesignConceptIndex() {
  return (
    <main className="concept-page concept-index" id="main-content">
      <div className="concept-preview-bar">
        <span className="concept-preview-label">
          <span className="concept-preview-dot" />
          Portfolio V2 <span>/ design study</span>
        </span>
        <ConceptThemeControl />
      </div>
      <section className="concept-index-content">
        <p>ART DIRECTION / 2026</p>
        <h1>
          Three ways to tell
          <br />
          the engineering story.
        </h1>
        <p>
          Same verified project facts, three different visual systems. These
          previews are private design studies and are excluded from search
          indexing.
        </p>
        <div className="concept-choice-list">
          {choices.map((choice) => (
            <Link
              key={choice.slug}
              href={`/design-concepts/${choice.slug}`}
              className={choice.style}
            >
              <span>{choice.mark}</span>
              <div>
                <h2>{choice.name}</h2>
                <p>{choice.note}</p>
              </div>
              <b>Open concept ↗</b>
            </Link>
          ))}
        </div>
      </section>
      <footer className="concept-footer">
        <span>Design exploration · not part of the public site</span>
        <Link href="/">Return to current homepage ↗</Link>
      </footer>
    </main>
  );
}
