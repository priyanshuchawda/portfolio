import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ConceptPage } from '@/components/design-concepts/ConceptPage';
import '@/app/design-concepts/concepts.css';

const concepts = ['precision', 'journal', 'workbench'] as const;
type Concept = (typeof concepts)[number];

const conceptNames: Record<Concept, string> = {
  precision: 'Precision Engineering Studio',
  journal: 'Independent Engineering Journal',
  workbench: 'Interactive Systems Workbench',
};

export function generateStaticParams() {
  return concepts.map((concept) => ({ concept }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ concept: string }>;
}): Promise<Metadata> {
  const { concept } = await params;
  if (!concepts.includes(concept as Concept)) return {};
  return {
    title: `${conceptNames[concept as Concept]} — Design preview`,
    description: 'A private, unindexed design concept preview.',
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
  };
}

export default async function DesignConceptPage({
  params,
}: {
  params: Promise<{ concept: string }>;
}) {
  const { concept } = await params;
  if (!concepts.includes(concept as Concept)) notFound();
  return <ConceptPage concept={concept as Concept} />;
}
