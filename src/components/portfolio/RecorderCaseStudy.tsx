import Link from 'next/link';
import { RecorderArchitecture } from './RecorderArchitecture';

export function RecorderCaseStudy() {
  return (
    <main
      id="main-content"
      className="page-wrap project-case project-case-screen-recorder"
    >
      <nav
        aria-label="Breadcrumb"
        className="eyebrow"
        style={{ paddingTop: 26 }}
      >
        <Link href="/">Home</Link> / <Link href="/projects">Work</Link> /{' '}
        ScreenRecorder
      </nav>
      <header className="case-hero">
        <p className="eyebrow">Native systems · Windows · C++20</p>
        <p className="case-status">Released · ongoing systems work</p>
        <h1 className="display">ScreenRecorder</h1>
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
          Source code <span aria-hidden="true">↗</span>
        </Link>
        <Link
          className="project-link"
          href="https://screenrecording.pages.dev/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Project website <span aria-hidden="true">↗</span>
        </Link>
        <Link
          className="project-link"
          href="https://github.com/priyanshuchawda/screen-recorder/releases/latest"
          target="_blank"
          rel="noopener noreferrer"
        >
          Downloads <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <div className="case-banner has-diagram">
        <RecorderArchitecture />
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
            The Windows path prefers compatible hardware H.264 encoders,
            including Intel Quick Sync where available, and keeps a software
            fallback. The repository also maintains a separate Fedora Wayland
            edition using PipeWire and GStreamer.
          </p>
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
        <div className="case-side">03 / The measurement lab</div>
        <div className="case-body">
          <h2>Measure the system, not just the frame rate.</h2>
          <p>
            The repository includes probes and documented workflows for CPU
            topology, graphics memory, system memory, CPU/GPU traces and power
            state. Those help frame questions about utilization, latency and
            resource pressure, but they are not all completed benchmarks.
          </p>
          <div className="evidence-callout">
            The hardware lab marks matched CPU/GPU trace analysis and direct
            watt or energy measurements as incomplete. The five-minute frame
            rate run above is a separate result, not proof of power efficiency.
          </div>
        </div>
      </section>

      <section className="case-grid">
        <div className="case-side">04 / What I learned</div>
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
