import { RecorderArchitecture } from './RecorderArchitecture';

export function ProjectArtwork({
  kind,
}: {
  kind:
    | 'recorder'
    | 'memory'
    | 'protocol'
    | 'audit'
    | 'environment'
    | 'assistant'
    | 'portfolio'
    | 'widgets'
    | 'camera';
}) {
  if (kind === 'portfolio') {
    return (
      <div
        className="art-portfolio"
        role="img"
        aria-label="Portfolio architecture diagram: typed content passes through validation into statically rendered pages, metadata, RSS and structured data."
      >
        <p className="eyebrow">Portfolio · build path</p>
        <div className="portfolio-flow">
          <span>Typed content</span>
          <i>→</i>
          <span>Validation</span>
          <i>→</i>
          <span>Static pages</span>
        </div>
        <div className="portfolio-output">
          <span>Metadata</span>
          <span>RSS</span>
          <span>Structured data</span>
        </div>
        <small>Diagram · generated from the website architecture</small>
      </div>
    );
  }

  if (kind === 'widgets') {
    return (
      <div
        className="art-widgets"
        role="img"
        aria-label="Nimbule engineering diagram: device events feed widget updates, rendering and Android home-screen surfaces."
      >
        <p className="eyebrow">Nimbule · widget lifecycle</p>
        <div className="widget-flow">
          <span>Device events</span>
          <i>→</i>
          <span>Widget updates</span>
          <i>→</i>
          <span>Bitmap rendering</span>
          <i>→</i>
          <span>Home screen</span>
        </div>
        <small>Engineering diagram · not an application screenshot</small>
      </div>
    );
  }

  if (kind === 'camera') {
    return (
      <div
        className="art-camera"
        role="img"
        aria-label="VeloxCamera research diagram: Camera2 device capabilities inform a planned CameraX capture path. GPU image processing is future work."
      >
        <p className="eyebrow">VeloxCamera · device research</p>
        <div className="camera-lens" aria-hidden="true">
          <i />
        </div>
        <div className="camera-flow">
          <span>Camera2 audit</span>
          <i>→</i>
          <span>Planned CameraX app</span>
        </div>
        <small>GPU image processing · future work</small>
      </div>
    );
  }

  if (kind === 'recorder') {
    return <RecorderArchitecture />;
  }

  if (kind === 'memory') {
    return (
      <div
        className="art-memory"
        role="img"
        aria-label="Local by design, concept sketch. Keep the thread. A thought arrives. A useful next step stays close, under your control."
      >
        <div className="memory-note">
          <small>Local by design · concept sketch</small>
          <p className="memory-title">Keep the thread.</p>
          <p>
            A thought arrives. A useful next step stays close, under your
            control.
          </p>
          <div className="memory-lines" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'audit') {
    return (
      <div
        className="art-codeaudit"
        role="img"
        aria-label="Three CodeAudit MCP tool names documented in the public README: detect_project, scan_repo and audit_docs_claims. These are names only, not captured tool output."
      >
        <div className="art-codeaudit-head">
          <span>DOCUMENTED MCP TOOLS</span>
          <span>READ-ONLY REVIEW</span>
        </div>
        <code>
          <span>01</span> detect_project
        </code>
        <code>
          <span>02</span> scan_repo
        </code>
        <code>
          <span>03</span> audit_docs_claims
        </code>
        <small>
          Tool names from the public README · no sample output shown
        </small>
      </div>
    );
  }

  if (kind === 'environment') {
    return (
      <div
        className="environment-sketch"
        role="img"
        aria-label="Air quality concept sketch: indoor, commute and daily guidance based on source estimates; not a live reading"
      >
        <p className="eyebrow">Air quality · concept sketch</p>
        <div className="air-bands" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="air-labels">
          <span>indoor</span>
          <span>commute</span>
          <span>daily guidance</span>
        </div>
        <small>Source estimates · not a live reading</small>
      </div>
    );
  }

  if (kind === 'assistant') {
    return (
      <div
        className="assistant-sketch"
        role="img"
        aria-label="Local assistant concept flow: INPUT notification, LOCAL MODEL suggestion, USER DECIDES confirm"
      >
        <div>
          <small>INPUT</small>
          <strong>Notification</strong>
        </div>
        <span aria-hidden="true">→</span>
        <div>
          <small>LOCAL MODEL</small>
          <strong>Suggestion</strong>
        </div>
        <span aria-hidden="true">→</span>
        <div className="assistant-approval">
          <small>USER DECIDES</small>
          <strong>Confirm</strong>
        </div>
      </div>
    );
  }

  return (
    <div
      className="art-health"
      role="img"
      aria-label="Documented Google Health MCP paths: a local MCP client connects over stdio using Desktop OAuth, or a remote MCP client connects through a Cloudflare Worker using MCP OAuth; Google Health access uses a separate Google OAuth authorization."
    >
      <div className="art-health-head">
        <span>DOCUMENTED CONNECTION MODES</span>
        <span>NO HEALTH RECORDS</span>
      </div>
      <div className="art-health-row">
        <span>MCP client</span>
        <i>→</i>
        <span>
          Local stdio<small>Desktop OAuth</small>
        </span>
        <i>→</i>
        <span>Google Health API</span>
      </div>
      <div className="art-health-row">
        <span>MCP client</span>
        <i>→</i>
        <span>
          Cloudflare Worker<small>MCP OAuth</small>
        </span>
        <i>→</i>
        <span>
          Google Health API<small>Google OAuth</small>
        </span>
      </div>
      <small>Architecture summarized from the public repository</small>
    </div>
  );
}
