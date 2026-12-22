// The glass bin. Files are drawn between BinBack and BinFront, so they look like they are inside it.
import { useId } from 'react';

const SHAPE = 'M27 50 H123 L114 146 Q112.5 160 98.5 160 H51.5 Q37.5 160 36 146 Z';

export function BinBack() {
  const id = useId();
  return (
    <svg className="dwu-bin" viewBox="0 0 150 172" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-inside`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, #1a0510 34%, var(--dwu-glow))' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, #fff 34%, var(--dwu-glow))' }} />
        </linearGradient>
      </defs>
      <ellipse className="dwu-bin-shadow" cx="75" cy="162" rx="58" ry="8" />
      <path d={SHAPE} fill={`url(#${id}-inside)`} fillOpacity="0.62" />
      <ellipse cx="75" cy="50" rx="48" ry="9" fill={`url(#${id}-inside)`} />
    </svg>
  );
}

export function BinFront() {
  const id = useId();
  return (
    <svg className="dwu-bin" viewBox="0 0 150 172" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-clip`}><path d={SHAPE} /></clipPath>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, #fff 45%, var(--dwu-glow))' }} stopOpacity="0.16" />
          <stop offset="0.6" style={{ stopColor: 'var(--dwu-glow)' }} stopOpacity="0.2" />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, #30000c 14%, var(--dwu-glow))' }} stopOpacity="0.56" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.16" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.72" stopColor="#3a0010" stopOpacity="0" />
          <stop offset="1" stopColor="#3a0010" stopOpacity="0.36" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, #fff 48%, var(--dwu-glow))' }} />
          <stop offset="0.45" style={{ stopColor: 'var(--dwu-glow)' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, #30000c 26%, var(--dwu-glow))' }} />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6" /></filter>
      </defs>

      <g clipPath={`url(#${id}-clip)`}>
        <path d={SHAPE} fill={`url(#${id}-glass)`} />
        <path d={SHAPE} fill={`url(#${id}-side)`} />
        <g strokeLinecap="round" strokeWidth="7" fill="none">
          <g stroke="#4a0014" strokeOpacity="0.13">
            <path d="M54.5 76 58.5 138" /><path d="M76.5 76V138" /><path d="M98.5 76 94.5 138" />
          </g>
          <g stroke="#fff" strokeOpacity="0.34" strokeWidth="5">
            <path d="M52.5 76 56.5 138" /><path d="M74.5 76V138" /><path d="M96.5 76 92.5 138" />
          </g>
        </g>
        <path d={SHAPE} fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="6" filter={`url(#${id}-soft)`} />
        <ellipse cx="75" cy="157" rx="34" ry="6" fill="#fff" opacity="0.5" filter={`url(#${id}-soft)`} />
        <path d="M37 62 44.5 140" stroke={`url(#${id}-shine)`} strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M27 50c0 5 21.5 9 48 9s48-4 48-9" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2.2" />
      <path d={SHAPE} fill="none" stroke="#4a0014" strokeOpacity="0.12" />

      <path
        className="dwu-bin-check"
        d="M55 106 70 121 97 91"
        pathLength="1"
        fill="none"
        stroke="#fff"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g className="dwu-bin-lid">
        <path d="M58 30v-7q0-9 9-9h16q9 0 9 9v7" fill="none" stroke={`url(#${id}-lid)`} strokeWidth="8" strokeLinecap="round" />
        <path d="M61 25q1-8 8-8h11" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
        <rect x="19" y="28" width="112" height="24" rx="12" fill={`url(#${id}-lid)`} />
        <rect x="26" y="30.5" width="98" height="8" rx="4" fill={`url(#${id}-shine)`} opacity="0.72" />
        <rect x="19.5" y="28.5" width="111" height="23" rx="11.5" fill="none" stroke="#fff" strokeOpacity="0.4" />
      </g>
    </svg>
  );
}
