import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Areas of Interest | Priyanshu Chawda',
  description:
    'Engineering areas Priyanshu Chawda explores through public software projects and experiments.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <main id="main-content" className="page-wrap">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Engineering areas of interest',
          description:
            'Engineering interests represented by public projects and experiments.',
          path: '/services',
        })}
      />
      <header className="page-intro">
        <p className="eyebrow">Areas of interest · Pune, India</p>
        <h1 className="display">Engineering interests</h1>
        <p>
          These are themes I explore through projects and study—not a list of
          credentials or a promise about work I have not done.
        </p>
      </header>
      <section className="work-list" aria-label="Engineering interests">
        <article className="work-row">
          <span className="work-number">01</span>
          <div>
            <span className="work-field">Native systems · performance</span>
            <h2 className="display">Software shaped by hardware.</h2>
            <p>
              Capture pipelines, queues, hardware encoding, media timing and the
              fallback paths a desktop application needs when hardware behavior
              changes.
            </p>
          </div>
          <Link className="work-out" href="/projects/screen-recorder">
            ScreenRecorder ↗
          </Link>
        </article>
        <article className="work-row">
          <span className="work-number">02</span>
          <div>
            <span className="work-field">Android · widgets · on-device AI</span>
            <h2 className="display">Useful features with clear boundaries.</h2>
            <p>
              Android widgets, resource-aware rendering and local model
              inference with user-confirmed actions.
            </p>
          </div>
          <Link className="work-out" href="/projects/nimbule">
            Nimbule ↗
          </Link>
        </article>
        <article className="work-row">
          <span className="work-number">03</span>
          <div>
            <span className="work-field">AI agent infrastructure</span>
            <h2 className="display">Connect tools with clear permissions.</h2>
            <p>
              MCP, OAuth, typed API operations and dashboards that request only
              the permissions needed for a task.
            </p>
          </div>
          <Link className="work-out" href="/projects/google-health-mcp">
            Google Health MCP ↗
          </Link>
        </article>
        <article className="work-row">
          <span className="work-number">04</span>
          <div>
            <span className="work-field">Camera and embedded research</span>
            <h2 className="display">Testing the claim, not just the demo.</h2>
            <p>
              Device-specific Camera2 research, camera API limits and hardware
              experiments, with proposed features kept separate from code that
              has actually been built.
            </p>
          </div>
          <Link className="work-out" href="/projects/velox-camera">
            VeloxCamera ↗
          </Link>
        </article>
        <article className="work-row">
          <span className="work-number">05</span>
          <div>
            <span className="work-field">Web product engineering</span>
            <h2 className="display">Make the work easy to explore.</h2>
            <p>
              A responsive design system, static-first content architecture,
              accessible interactions and search metadata for this portfolio.
            </p>
          </div>
          <Link className="work-out" href="/projects/portfolio">
            Portfolio ↗
          </Link>
        </article>
      </section>
    </main>
  );
}
