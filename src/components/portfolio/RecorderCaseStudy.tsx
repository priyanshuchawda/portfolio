import Link from 'next/link';
import Image from 'next/image';
import { RecorderArchitecture } from './RecorderArchitecture';

export function RecorderCaseStudy() {
  return (
    <main id="main-content" className="page-wrap">
      <nav
        aria-label="Breadcrumb"
        className="eyebrow"
        style={{ paddingTop: 26 }}
      >
        <Link href="/">Home</Link> / <Link href="/projects">Work</Link> / Screen
        Recorder
      </nav>
      <header className="case-hero">
        <p className="eyebrow">Native systems · Windows · C++20</p>
        <h1 className="display">Screen Recorder</h1>
        <h2 className="study-title">
          A Windows recording pipeline with its timing made visible.
        </h2>
        <p>
          I built a native Windows recorder to follow captured pixels through
          encoding and file writing, and to see how the pipeline behaves when
          its stages fall out of step.
        </p>
        <Link
          className="project-link"
          href="https://github.com/priyanshuchawda/screen-recorder"
          target="_blank"
          rel="noopener noreferrer"
        >
          Browse the source repository <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <div className="case-banner">
        <figure className="case-product-image">
          <Image
            src="/images/projects/screen-recorder/app-preview.webp"
            alt="The Screen Recorder 0.3.9 Windows application showing idle status, capture counters and recording controls. The personal recordings path is omitted."
            width={1200}
            height={760}
            sizes="(max-width: 760px) 100vw, 80vw"
            priority
          />
          <figcaption>
            Screen Recorder 0.3.9 · genuine release screenshot, cropped to omit
            a personal file path
          </figcaption>
        </figure>
      </div>

      <section className="case-grid">
        <div className="case-side">01 / The system</div>
        <div className="case-body">
          <h2>Several clocks, one recording.</h2>
          <p>
            The application joins Windows Graphics Capture, a D3D11 surface
            path, Media Foundation encoding, WASAPI audio and a muxing/writer
            stage. These pieces have different timing and backpressure behavior,
            so the engineering work is in the boundaries: how work is scheduled,
            queued, measured and drained when a recording stops.
          </p>
          <p>
            The diagram is a simplified explanation of the repository
            architecture, not a runtime trace.
          </p>
          <RecorderArchitecture />
        </div>
      </section>

      <section className="case-grid">
        <div className="case-side">02 / One measured run</div>
        <div className="case-body">
          <h2>Keep the number attached to its conditions.</h2>
          <p>
            The repository documents a five-minute 1080p60 run. That is a useful
            point of evidence, but it is not a universal performance claim.
          </p>
          <table className="evidence-table">
            <thead>
              <tr>
                <th>Run</th>
                <th>Scope</th>
                <th>Reported result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1080p60</td>
                <td>Five minutes</td>
                <td>About 39.5 FPS average</td>
              </tr>
            </tbody>
          </table>
          <div className="evidence-callout">
            <strong>What this does not establish</strong>
            <br />
            Sustained 60 FPS, battery efficiency or consistent performance
            across GPU, codec and power configurations. Battery-dependent motion
            reliability remains an open limitation in the project evidence.
          </div>
        </div>
      </section>

      <section className="case-grid">
        <div className="case-side">03 / What I learned</div>
        <div className="case-body">
          <h2>Make the pipeline explain itself.</h2>
          <ul>
            <li>
              Separate capture, encoding and writing responsibilities so timing
              problems can be localized.
            </li>
            <li>
              Use bounded queues and per-session diagnostic summaries to make
              overload and shutdown behavior visible.
            </li>
            <li>
              Treat graceful fallback and recovery as part of the recording
              path, not as afterthoughts.
            </li>
          </ul>
          <p>
            Those design choices also create questions that need measured
            validation: what happens at the stop boundary, under encoder
            backpressure, after a session failure, and on battery power? The
            repository’s ongoing work keeps those limits visible.
          </p>
          <Link className="project-link" href="/projects">
            Back to selected work <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
