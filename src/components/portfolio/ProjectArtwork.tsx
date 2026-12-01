import { RecorderArchitecture } from './RecorderArchitecture';

type ArtworkKind =
  | 'recorder'
  | 'memory'
  | 'protocol'
  | 'audit'
  | 'environment'
  | 'assistant'
  | 'portfolio'
  | 'widgets'
  | 'camera';

export function ProjectArtwork({ kind }: { kind: ArtworkKind }) {
  if (kind === 'portfolio') {
    return (
      <div
        className="art-portfolio"
        role="img"
        aria-label="Illustrative portfolio design system study showing a page layout, project previews and this website's palette; not a screenshot."
      >
        <p className="eyebrow">Portfolio · design system study</p>
        <div className="portfolio-composition">
          <div className="portfolio-window">
            <div className="portfolio-window-top" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="portfolio-window-body">
              <aside aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
              </aside>
              <div className="portfolio-window-main">
                <span>Selected work</span>
                <strong>
                  Software,
                  <br />
                  systems &amp; devices
                </strong>
                <div aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
          <div className="portfolio-swatches" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <span>Type · color · layout</span>
          </div>
        </div>
        <small>Illustrative layout study · not a captured page</small>
      </div>
    );
  }

  if (kind === 'widgets') {
    return (
      <div
        className="art-widgets"
        role="img"
        aria-label="Illustrative Android widget composition for Nimbule. The sample time, calendar item and music label are synthetic demonstration content, not a product screenshot."
      >
        <p className="eyebrow">Nimbule · widget studies</p>
        <div className="widget-composition">
          <div className="widget-time">
            <span>Tuesday</span>
            <strong>10:28</strong>
            <small>Illustrative local time</small>
          </div>
          <div className="widget-calendar">
            <span>UP NEXT</span>
            <strong>Design review</strong>
            <small>Calendar example · synthetic</small>
          </div>
          <div className="widget-music">
            <i aria-hidden="true">▶</i>
            <span>
              <strong>Now playing</strong>
              <small>Sample audio · demo</small>
            </span>
            <b aria-hidden="true">•••</b>
          </div>
        </div>
        <small>
          Illustrative widget layout · all sample content is synthetic
        </small>
      </div>
    );
  }

  if (kind === 'camera') {
    return (
      <div
        className="art-camera"
        role="img"
        aria-label="VeloxCamera research illustration: camera lens and sensor geometry with a device capability audit. A CameraX application and GPU image processing are future work."
      >
        <p className="eyebrow">VeloxCamera · device research</p>
        <div className="camera-lens" aria-hidden="true">
          <i />
        </div>
        <div className="camera-flow">
          <span>Camera2 capability audit</span>
          <i aria-hidden="true">→</i>
          <span>CameraX app · planned</span>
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
        aria-label="Local by design concept sketch for a personal memory application."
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
        aria-label="Air quality concept sketch based on source estimates, not a live reading."
      >
        <p className="eyebrow">Air quality · concept sketch</p>
        <div className="air-bands" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <i key={index} />
          ))}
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
        aria-label="Illustrative GemmaControl Android interaction showing a synthetic notification, a locally generated proposed action and an explicit user review step."
      >
        <div className="assistant-phone">
          <div className="assistant-notification">
            <span>DEMO NOTIFICATION · SYNTHETIC</span>
            <strong>Team chat</strong>
            <p>Could you share the notes from today?</p>
          </div>
          <div className="assistant-suggestion">
            <span>LOCAL PROPOSAL</span>
            <strong>Open notes and draft a reply?</strong>
            <span className="assistant-review">Review action</span>
          </div>
        </div>
        <small>Illustrative interaction · action requires user review</small>
      </div>
    );
  }

  return (
    <div
      className="art-health"
      role="img"
      aria-label="Google Health MCP connection summary: an MCP client connects through local stdio or a Cloudflare Worker, authorization uses OAuth, and Google Health access is separate. No health records are shown."
    >
      <div className="art-health-head">
        <span>ACCESS BOUNDARIES</span>
        <span>NO HEALTH RECORDS</span>
      </div>
      <div className="health-boundaries">
        <div>
          <span>01</span>
          <strong>MCP client</strong>
          <small>Local stdio or remote connection</small>
        </div>
        <div>
          <span>02</span>
          <strong>Authorization</strong>
          <small>OAuth scopes · user controlled</small>
        </div>
        <div>
          <span>03</span>
          <strong>Google Health API</strong>
          <small>Structured access · records not shown</small>
        </div>
      </div>
      <small>Connection boundaries summarized from the public repository</small>
    </div>
  );
}
