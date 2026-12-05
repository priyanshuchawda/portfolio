import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Research | Priyanshu Chawda',
  description:
    'Research and experiments in visual reasoning, model evaluation and computing systems.',
  path: '/research',
});

const work = [
  {
    label: 'Visual reasoning · evaluation',
    title: 'PIDFactory',
    summary:
      'A research project exploring generated engineering diagrams as a basis for repeatable visual-reasoning evaluation of vision-language models.',
    href: '/projects/pidfactory',
    external: false,
    note: 'Project details are presented at a high level while its source materials remain private.',
  },
  {
    label: 'Long-context coding · benchmark pilot',
    title: 'Long Context Coding Benchmark',
    summary:
      'A small, commit-locked pilot built around pull-request-grounded coding tasks.',
    href: 'https://github.com/priyanshuchawda/long-context-coding-benchmark',
    external: true,
    note: 'Three tasks were reviewed; this early pilot is not a general model ranking.',
  },
];

export default function ResearchPage() {
  return (
    <main id="main-content" className="page-wrap research-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Research and experiments by Priyanshu Chawda',
          description:
            'Research and experiments in visual reasoning, model evaluation and computing systems.',
          path: '/research',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Questions, methods and evidence</p>
        <h1 className="display">Research</h1>
        <p>
          Small investigations into how models reason and how software behaves.
          I keep the scope and limits of each result visible.
        </p>
      </header>
      <section className="research-list" aria-label="Research projects">
        {work.map((item, index) => (
          <article
            className={`research-item research-item-${index + 1}`}
            key={item.title}
          >
            <span className="research-item-number">0{index + 1}</span>
            <div>
              <p className="eyebrow">{item.label}</p>
              <h2 className="display">
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                ) : (
                  <Link href={item.href}>{item.title}</Link>
                )}
              </h2>
              <p>{item.summary}</p>
              <small>{item.note}</small>
            </div>
            {item.external ? (
              <a
                className="text-link"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                Repository ↗
              </a>
            ) : (
              <Link className="text-link" href={item.href}>
                Overview ↗
              </Link>
            )}
          </article>
        ))}
      </section>
      <p className="research-back">
        <Link href="/projects">See selected software work ↗</Link>
      </p>
    </main>
  );
}
