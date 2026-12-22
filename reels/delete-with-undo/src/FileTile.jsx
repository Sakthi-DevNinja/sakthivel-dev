// The small preview of a file. It is also what flies into the bin.
export default function FileTile({ kind }) {
  return (
    <span className="tile" data-kind={kind}>
      {(kind === 'image' || kind === 'video') && (
        <svg viewBox="0 0 40 50" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={kind === 'image' ? '#7cc4ff' : '#4a3f9e'} />
              <stop offset="0.6" stopColor={kind === 'image' ? '#ffe2c4' : '#f08a8a'} />
            </linearGradient>
          </defs>
          <path d="M0 0h40v50H0z" fill={`url(#sky-${kind})`} />
          {kind === 'image' && <circle cx="28" cy="15" r="4.500" fill="#fff6d8" />}
          <path d="M0 31 11 18l8 9 6-6 15 14v15H0z" fill={kind === 'image' ? '#5a86b5' : '#54408a'} />
          <path d="M0 38 9 30l10 7 9-6 12 9v10H0z" fill={kind === 'image' ? '#2d5a7c' : '#2f2557'} />
        </svg>
      )}
      {kind === 'video' && (
        <svg className="play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.500 3.800v8.400L12 8z" fill="#fff" /></svg>
      )}
      {(kind === 'pdf' || kind === 'zip') && <span className="lines" />}
      <b>{{ image: 'PNG', video: 'MP4', pdf: 'PDF', zip: 'ZIP' }[kind]}</b>
    </span>
  );
}
