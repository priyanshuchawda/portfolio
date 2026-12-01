const streams = [
  { id: 'capture', label: 'Capture', detail: 'Windows Graphics Capture' },
  { id: 'graphics', label: 'Graphics', detail: 'D3D11 surfaces' },
  { id: 'encode', label: 'Encode', detail: 'Media Foundation' },
  { id: 'container', label: 'Write', detail: 'MP4 output' },
] as const;

export function RecorderArchitecture() {
  return (
    <figure className="recorder-diagram">
      <figcaption>
        Simplified architecture · video and audio paths, not a runtime trace
      </figcaption>
      <div className="recorder-stream" aria-label="Video processing path">
        <div className="recorder-stream-line" aria-hidden="true">
          <svg viewBox="0 0 720 104" preserveAspectRatio="none">
            <path d="M18 66H158C183 66 183 28 208 28H332C355 28 355 66 379 66H518C544 66 544 42 568 42H702" />
            <path
              className="recorder-stream-glint"
              d="M18 66H158C183 66 183 28 208 28H332C355 28 355 66 379 66H518C544 66 544 42 568 42H702"
            />
          </svg>
          <span className="stream-node stream-node-capture" />
          <span className="stream-node stream-node-graphics" />
          <span className="stream-node stream-node-encode" />
          <span className="stream-node stream-node-write" />
        </div>
        <div className="recorder-stream-stages">
          {streams.map((stage, index) => (
            <div
              className={`recorder-stream-stage stage-${stage.id}`}
              key={stage.id}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{stage.label}</strong>
              <small>{stage.detail}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="recorder-audio-stream">
        <span className="audio-source-mark" aria-hidden="true">
          ◖
        </span>
        <strong>WASAPI audio</strong>
        <span className="audio-stream-line" aria-hidden="true" />
        <span className="audio-sync-mark" aria-hidden="true">
          ◉
        </span>
        <strong>Shared MP4 output</strong>
      </div>
    </figure>
  );
}
