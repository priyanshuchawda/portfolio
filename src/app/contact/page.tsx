import type { Metadata } from 'next';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Contact | Priyanshu Chawda',
  description:
    'Get in touch with Priyanshu Chawda by email, GitHub or LinkedIn.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Contact Priyanshu Chawda',
          description: 'Contact information and public profiles.',
          path: '/contact',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Contact · Pune, India</p>
        <h1 className="display">A thoughtful note is always welcome.</h1>
        <p>
          If something here overlaps with a problem you’re working on, feel free
          to say hello. A little context about what caught your interest helps
          me reply well.
        </p>
      </header>
      <section className="work-list" aria-label="Contact methods">
        <article className="work-row">
          <span className="work-number">01</span>
          <div>
            <span className="work-field">Email</span>
            <h2 className="display">
              <a href="mailto:hellopriyanshu4@gmail.com">
                hellopriyanshu4@gmail.com
              </a>
            </h2>
            <p>For project conversations, questions and collaboration ideas.</p>
          </div>
          <a className="work-out" href="mailto:hellopriyanshu4@gmail.com">
            Write ↗
          </a>
        </article>
        <article className="work-row">
          <span className="work-number">02</span>
          <div>
            <span className="work-field">GitHub</span>
            <h2 className="display">
              <a
                href="https://github.com/priyanshuchawda"
                target="_blank"
                rel="noopener noreferrer"
              >
                priyanshuchawda
              </a>
            </h2>
            <p>Source code, public experiments and releases.</p>
          </div>
          <a
            className="work-out"
            href="https://github.com/priyanshuchawda"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit ↗
          </a>
        </article>
        <article className="work-row">
          <span className="work-number">03</span>
          <div>
            <span className="work-field">LinkedIn</span>
            <h2 className="display">
              <a
                href="https://www.linkedin.com/in/priyanshuchawda"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect
              </a>
            </h2>
            <p>Professional profile and updates.</p>
          </div>
          <a
            className="work-out"
            href="https://www.linkedin.com/in/priyanshuchawda"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit ↗
          </a>
        </article>
      </section>
    </main>
  );
}
