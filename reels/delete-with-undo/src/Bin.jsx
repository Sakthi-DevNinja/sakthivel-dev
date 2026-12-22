// A glass bin in two layers. Files are drawn between them, so you can still see
// what you deleted until the undo time is over.
const BODY = 'M27 50 H123 L114 146 Q112.500 160 98.500 160 H51.500 Q37.500 160 36 146 Z';

export function BinBack() {
  return (
    <svg className="bin" viewBox="0 0 150 172" aria-hidden="true">
      <defs>
        <linearGradient id="bin-inside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, #1a0510 34%, var(--tone))' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, #fff 34%, var(--tone))' }} />
        </linearGradient>
      </defs>
      <ellipse className="bin-shadow" cx="75" cy="162" rx="58" ry="8" />
      <path d={BODY} fill="url(#bin-inside)" fillOpacity="0.62" />
      <ellipse cx="75" cy="50" rx="48" ry="9" fill="url(#bin-inside)" />
    </svg>
  );
}

export function BinFront() {
  return (
    <svg className="bin" viewBox="0 0 150 172" aria-hidden="true">
      <defs>
        <clipPath id="bin-clip"><path d={BODY} /></clipPath>
        <linearGradient id="bin-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, #fff 45%, var(--tone))' }} stopOpacity="0.16" />
          <stop offset="0.6" style={{ stopColor: 'var(--tone)' }} stopOpacity="0.2" />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, #30000c 14%, var(--tone))' }} stopOpacity="0.56" />
        </linearGradient>
        <linearGradient id="bin-side" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.16" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.72" stopColor="#3a0010" stopOpacity="0" />
          <stop offset="1" stopColor="#3a0010" stopOpacity="0.36" />
        </linearGradient>
        <linearGradient id="bin-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, #fff 48%, var(--tone))' }} />
          <stop offset="0.45" style={{ stopColor: 'var(--tone)' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, #30000c 26%, var(--tone))' }} />
        </linearGradient>
        <linearGradient id="bin-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <filter id="bin-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.600" /></filter>
      </defs>

      <g clipPath="url(#bin-clip)">
        <path d={BODY} fill="url(#bin-glass)" />
        <path d={BODY} fill="url(#bin-side)" />
        <g strokeLinecap="round" strokeWidth="7" fill="none">
          <g stroke="#4a0014" strokeOpacity="0.13">
            <path d="M54.500 76 58.500 138" /><path d="M76.500 76V138" /><path d="M98.500 76 94.500 138" />
          </g>
          <g stroke="#fff" strokeOpacity="0.34" strokeWidth="5">
            <path d="M52.500 76 56.500 138" /><path d="M74.500 76V138" /><path d="M96.500 76 92.500 138" />
          </g>
        </g>
        <path d={BODY} fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="6" filter="url(#bin-soft)" />
        <ellipse cx="75" cy="157" rx="34" ry="6" fill="#fff" opacity="0.5" filter="url(#bin-soft)" />
        <path d="M37 62 44.500 140" stroke="url(#bin-shine)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M27 50c0 5 21.500 9 48 9s48-4 48-9" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2.200" />
      <path d={BODY} fill="none" stroke="#4a0014" strokeOpacity="0.12" />

      <path
        className="bin-tick"
        d="M55 106 70 121 97 91"
        pathLength="1"
        fill="none"
        stroke="#fff"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g className="bin-lid">
        <path d="M58 30v-7q0-9 9-9h16q9 0 9 9v7" fill="none" stroke="url(#bin-lid)" strokeWidth="8" strokeLinecap="round" />
        <path d="M61 25q1-8 8-8h11" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
        <rect x="19" y="28" width="112" height="24" rx="12" fill="url(#bin-lid)" />
        <rect x="26" y="30.500" width="98" height="8" rx="4" fill="url(#bin-shine)" opacity="0.72" />
        <rect x="19.500" y="28.500" width="111" height="23" rx="11.500" fill="none" stroke="#fff" strokeOpacity="0.4" />
      </g>
    </svg>
  );
}
