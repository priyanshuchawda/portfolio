import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'About | Priyanshu Chawda',
  description:
    'About Priyanshu Chawda: an independent engineer building software across native systems, Android and applied AI.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main id="main-content" className="page-wrap about-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'About Priyanshu Chawda',
          description:
            'A personal introduction to Priyanshu Chawda and his approach to building software.',
          path: '/about',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">About · Pune, India</p>
        <h1 className="display">Priyanshu Chawda</h1>
        <p>
          I build software, explore intelligent systems, and care about how
          things work. My projects range from native applications and Android
          software to model evaluation and developer infrastructure. I’m based
          in Pune, India.
        </p>
      </header>
      <section className="split-note">
        <div>
          <p className="eyebrow">How I work</p>
          <h2 className="display">Build, then understand the trade-offs.</h2>
        </div>
        <div className="split-note-body">
          <p>
            I like making a working version, studying how it behaves, and being
            clear about what the evidence does and does not show. The project
            write-ups focus on decisions, implementation and the questions that
            remain open.
          </p>
          <p>
            I’m especially interested in native software, system performance,
            Android, model evaluation and practical uses of AI.
          </p>
          <div className="footer-links">
            <Link href="/projects">Selected work ↗</Link>
            <Link href="/research">Research ↗</Link>
            <Link href="/writing">Writing ↗</Link>
          </div>
        </div>
      </section>
      <section className="reading-room">
        <div>
          <p className="eyebrow">More information</p>
          <h2 className="display">Explore the work</h2>
        </div>
        <div>
          <div className="footer-links">
            <Link href="/projects">Projects ↗</Link>
            <Link href="/research">Research ↗</Link>
            <Link href="/writing">Writing ↗</Link>
            <Link href="/resume">Résumé ↗</Link>
            <Link href="/contact">Contact ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
