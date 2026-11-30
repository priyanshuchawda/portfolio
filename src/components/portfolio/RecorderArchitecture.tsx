const stages = [
  ['Capture', 'Windows Graphics Capture'],
  ['Schedule', 'D3D11 · bounded queue'],
  ['Encode', 'Media Foundation'],
  ['Write', 'MP4 mux / writer'],
] as const;

export function RecorderArchitecture() {
  return (
    <figure className="recorder-diagram">
      <figcaption>
        Simplified architecture · not a measured runtime trace
      </figcaption>
      <div className="recorder-video-flow" aria-label="Video processing path">
        {stages.map(([name, detail], index) => (
          <div className="recorder-stage-wrap" key={name}>
            <div className="recorder-stage">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{name}</strong>
              <small>{detail}</small>
            </div>
            {index < stages.length - 1 ? (
              <span aria-hidden="true" className="recorder-arrow">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="recorder-audio-flow">
        <span>Audio capture · WASAPI</span>
        <span aria-hidden="true">──────────────→</span>
        <span>MP4 writer</span>
      </div>
    </figure>
  );
}
