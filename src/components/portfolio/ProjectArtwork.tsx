export function ProjectArtwork({
  kind,
}: {
  kind:
    | 'recorder'
    | 'memory'
    | 'protocol'
    | 'audit'
    | 'environment'
    | 'assistant';
}) {
  if (kind === 'recorder') {
    return (
      <div
        className="art-recorder"
        role="img"
        aria-label="Illustration: capture, encode and write; bounded queues"
      >
        <div className="art-frame">
          <div className="art-window">
            <i />
            <i />
            <i />
          </div>
          <div className="art-wave">
            <svg viewBox="0 0 520 110" fill="none" aria-hidden="true">
              <path
                d="M0 62 C25 62 25 38 50 38 S75 82 100 82 125 20 150 20 175 70 200 70 225 44 250 44 275 91 300 91 325 30 350 30 375 75 400 75 425 48 450 48 475 65 520 65"
                stroke="var(--green)"
                strokeWidth="2"
              />
              <path
                d="M0 77 C26 77 26 71 52 71 S78 55 104 55 130 68 156 68 182 39 208 39 234 76 260 76 286 58 312 58 338 82 364 82 390 46 416 46 442 68 468 68 494 60 520 60"
                stroke="var(--gold)"
                strokeWidth="1.5"
                opacity=".75"
              />
              <path d="M260 0V110" stroke="var(--line)" strokeDasharray="4 5" />
            </svg>
          </div>
          <div className="art-labels">
            <span>Capture / encode / write</span>
            <span>bounded queues</span>
          </div>
        </div>
      </div>
    );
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
        className="art-protocol"
        role="img"
        aria-label="Conceptual flow: Workspace, read-only scope, Review tools, typed inputs, Heuristic findings and human review still matters"
      >
        <div className="protocol-node">
          <strong>Workspace</strong>
          <small>read-only scope</small>
        </div>
        <div className="protocol-arrow" aria-hidden="true">
          →
        </div>
        <div className="protocol-node">
          <strong>Review tools</strong>
          <small>typed inputs</small>
        </div>
        <div className="protocol-node protocol-wide">
          <strong>Heuristic findings</strong>
          <small>human review still matters · conceptual flow</small>
        </div>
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
      className="art-protocol"
      role="img"
      aria-label="Conceptual flow: Health API, permissioned data, MCP tools, typed operations, Local client and user-controlled access"
    >
      <div className="protocol-node">
        <strong>Health API</strong>
        <small>permissioned data</small>
      </div>
      <div className="protocol-arrow" aria-hidden="true">
        ↔
      </div>
      <div className="protocol-node">
        <strong>MCP tools</strong>
        <small>typed operations</small>
      </div>
      <div className="protocol-node protocol-wide">
        <strong>Local client</strong>
        <small>user-controlled access · conceptual flow</small>
      </div>
    </div>
  );
}
