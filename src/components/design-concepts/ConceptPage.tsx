import Link from 'next/link';
import { featuredStudies } from '@/data/project-studies';
import { ConceptThemeControl } from './ConceptThemeControl';
import { PrecisionConcept } from './PrecisionConcept';
import { JournalConcept } from './JournalConcept';
import { WorkbenchConcept } from './WorkbenchConcept';

export type ConceptName = 'precision' | 'journal' | 'workbench';

const concepts: { slug: ConceptName; label: string; mark: string }[] = [
  { slug: 'precision', label: 'Precision studio', mark: 'A' },
  { slug: 'journal', label: 'Engineering journal', mark: 'B' },
  { slug: 'workbench', label: 'Systems workbench', mark: 'C' },
];

export function ConceptPage({ concept }: { concept: ConceptName }) {
  return (
    <main className={`concept-page concept-${concept}`} id="main-content">
      <div className="concept-preview-bar" aria-label="Design preview controls">
        <Link className="concept-preview-label" href="/design-concepts">
          <span className="concept-preview-dot" />
          Portfolio V2 <span>/ design study</span>
        </Link>
        <nav className="concept-switcher" aria-label="Choose a design concept">
          {concepts.map((item) => (
            <Link
              key={item.slug}
              href={`/design-concepts/${item.slug}`}
              aria-current={item.slug === concept ? 'page' : undefined}
            >
              <span>{item.mark}</span> {item.label}
            </Link>
          ))}
        </nav>
        <ConceptThemeControl />
      </div>
      {concept === 'precision' ? (
        <PrecisionConcept projects={featuredStudies} />
      ) : concept === 'journal' ? (
        <JournalConcept projects={featuredStudies} />
      ) : (
        <WorkbenchConcept projects={featuredStudies} />
      )}
      <footer className="concept-footer">
        <span>Design exploration · not part of the public site</span>
        <a href="#main-content">Back to top ↑</a>
      </footer>
    </main>
  );
}
