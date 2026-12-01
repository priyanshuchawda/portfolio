import type { PortfolioStudy } from '@/data/project-studies';

export function ProjectArt({ project }: { project: PortfolioStudy }) {
  switch (project.slug) {
    case 'screen-recorder':
      return (
        <div
          role="img"
          className="art-recorder"
          aria-label="Illustrative screen capture and encode sequence"
        >
          <div className="recorder-screen">
            <i />
            <i />
            <i />
            <span>CAPTURE / 60 FPS TARGET</span>
            <b>00:31.240</b>
            <small>DISPLAY 01 · 1920 × 1080</small>
          </div>
          <div className="recorder-timeline">
            <span>WGC</span>
            <i />
            <span>D3D11</span>
            <i />
            <span>MFT</span>
            <i />
            <span>MP4</span>
          </div>
          <div className="recorder-wave">
            <b>VIDEO</b>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <em>AUDIO · WASAPI</em>
          </div>
        </div>
      );
    case 'portfolio':
      return (
        <div
          role="img"
          className="art-portfolio"
          aria-label="Illustrative portfolio layout and design system"
        >
          <div className="portfolio-browser">
            <div className="browser-bar">
              <i />
              <i />
              <i />
              <span>priyanshuworks.tech</span>
            </div>
            <div className="browser-content">
              <small>COMPUTER ENGINEERING / PUNE</small>
              <b>
                Building software.
                <br />
                Learning how it works.
              </b>
              <div className="browser-projects">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="portfolio-token">
            <small>TYPE / COLOR / SPACE</small>
            <b>Aa</b>
            <span>
              <i />
              <i />
              <i />
            </span>
            <em>DESIGN SYSTEM · IN PROGRESS</em>
          </div>
        </div>
      );
    case 'nimbule':
      return (
        <div
          role="img"
          className="art-widgets"
          aria-label="Synthetic Android widget composition with demonstration data"
        >
          <div className="widget-phone">
            <div className="widget-status">
              9:41 <span>◔ ◔ ▰</span>
            </div>
            <small>MONDAY, MAY 18</small>
            <b>Good morning</b>
            <div className="widget-weather">
              <span>◒</span>
              <div>
                <b>24°</b>
                <small>Partly cloudy</small>
              </div>
            </div>
            <div className="widget-row">
              <span>UP NEXT</span>
              <b>Design review · 10:30</b>
            </div>
            <div className="widget-row">
              <span>NOW PLAYING</span>
              <b>Quiet morning mix</b>
            </div>
          </div>
          <div className="widget-note">
            <span>WIDGET SYSTEM</span>
            <b>
              At a glance.
              <br />
              On your terms.
            </b>
            <i>synthetic demo data</i>
          </div>
        </div>
      );
    case 'google-health-mcp':
      return (
        <div
          role="img"
          className="art-health"
          aria-label="Synthetic health data request view"
        >
          <div className="health-origin">
            <span>CLIENT REQUEST</span>
            <b>get_daily_summary</b>
            <small>date: 2026-05-18</small>
          </div>
          <div className="health-boundary">
            <span>OAUTH · USER-GRANTED SCOPES</span>
            <i />
            <b>MCP SERVER</b>
            <small>local stdio / authenticated Worker</small>
          </div>
          <div className="health-result">
            <span>SYNTHETIC RESPONSE</span>
            <b>
              Steps <strong>6,240</strong>
            </b>
            <b>
              Sleep <strong>7h 42m</strong>
            </b>
            <small>Illustrative values · no personal record</small>
          </div>
        </div>
      );
    case 'velox-camera':
      return (
        <div
          role="img"
          className="art-camera"
          aria-label="Illustrative camera sensor and lens geometry"
        >
          <div className="camera-lens">
            <i />
            <i />
            <i />
            <b>
              CAMERA2
              <br />
              CAPABILITY STUDY
            </b>
          </div>
          <div className="camera-readout">
            <span>DEVICE AUDIT / TEST DEVICE</span>
            <b>
              APP-VISIBLE
              <br />
              CAMERA STREAMS
            </b>
            <div>
              <i />
              <i />
              <i />
              <i />
            </div>
            <small>
              1080p30 · stable video baseline
              <br />
              GPU processing · future direction
            </small>
          </div>
          <em>OPTICAL LAYOUT / ILLUSTRATIVE</em>
        </div>
      );
    default:
      return (
        <div
          role="img"
          className="art-gemma"
          aria-label="Illustrative local action review interaction"
        >
          <div className="gemma-input">
            <span>NOTIFICATION</span>
            <b>“Could you send me the notes?”</b>
          </div>
          <div className="gemma-model">
            <span>ON DEVICE</span>
            <b>FunctionGemma</b>
            <small>proposal · reply_to_message</small>
          </div>
          <div className="gemma-confirm">
            <span>YOUR REVIEW</span>
            <b>Send a suggested reply?</b>
            <button type="button" disabled>
              Review before sending
            </button>
          </div>
          <em>ILLUSTRATIVE FLOW · ACTION REQUIRES CONFIRMATION</em>
        </div>
      );
  }
}

export function ProjectKicker({ project }: { project: PortfolioStudy }) {
  return (
    <div className="project-kicker">
      <span>{project.number}</span>
      <span>{project.field}</span>
    </div>
  );
}
