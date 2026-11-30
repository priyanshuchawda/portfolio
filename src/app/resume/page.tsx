import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/StructuredData';
import { buildMetadata } from '@/lib/metadata';
import { getWebPageStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = buildMetadata({
  title: 'Résumé | Priyanshu Chawda',
  description:
    'A concise, print-friendly résumé for Priyanshu Chawda, Computer Engineering student expected to graduate in 2028.',
  path: '/resume',
});

export default function ResumePage() {
  return (
    <main id="main-content" className="page-wrap resume-page">
      <StructuredData
        data={getWebPageStructuredData({
          name: 'Résumé — Priyanshu Chawda',
          description:
            'Print-friendly summary of education, selected work and technical areas.',
          path: '/resume',
        })}
      />
      <header className="page-intro resume-heading">
        <p className="eyebrow">Résumé · print-friendly</p>
        <h1 className="display">Priyanshu Chawda</h1>
        <p>Computer Engineering student · Pune, India · B.Tech expected 2028</p>
        <div className="footer-links">
          <a href="mailto:hellopriyanshu4@gmail.com">Email</a>
          <a
            href="https://github.com/priyanshuchawda"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/priyanshuchawda"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
        <p className="resume-print-hint">
          Use your browser’s Print command to save or print this page.
        </p>
      </header>
      <section className="case-grid">
        <div className="case-side">Education</div>
        <div className="case-body">
          <h2>B.Tech Computer Engineering</h2>
          <p>Expected graduation · 2028</p>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">Selected engineering work</div>
        <div className="case-body">
          <h2>Screen Recorder · Native Windows</h2>
          <p>
            C++20 application using Windows Graphics Capture, D3D11, Media
            Foundation and WASAPI. Built around an asynchronous capture,
            encoding and writing path. One repository-reported five-minute
            1080p60 run averaged about 39.5 FPS; sustained 60 FPS and battery
            efficiency are not established.
          </p>
          <h2>Retenqo · Android</h2>
          <p>
            Local-first personal memory and follow-through application exploring
            permission-scoped capture, encrypted storage and optional on-device
            inference. Public release documentation reports its verification
            scope; those checks were not rerun here.
          </p>
          <h2>CodeAudit · Developer infrastructure</h2>
          <p>
            Read-only MCP code-audit helper with typed tool inputs and
            constrained process execution. Findings are heuristic and do not
            constitute comprehensive security analysis.
          </p>
          <h2>Google Health MCP · API infrastructure</h2>
          <p>
            OAuth-protected personal health-data integration with local stdio
            and authenticated Worker implementation paths. A deployed public
            Worker has not been verified.
          </p>
        </div>
      </section>
      <section className="case-grid">
        <div className="case-side">Areas explored</div>
        <div className="case-body">
          <p>
            C++ and Windows APIs · Kotlin and Android · TypeScript and Next.js ·
            MCP integrations · OAuth · local inference · ESP8266 firmware ·
            testing and evaluation.
          </p>
          <p>
            These are areas represented in the projects linked above, not a
            proficiency rating.
          </p>
          <Link href="/projects" className="project-link">
            Explore project details <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
