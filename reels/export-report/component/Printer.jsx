// The printer. The paper comes out between this drawing and the reader.
import { useId } from 'react';

const TRAY = 'M58 118H162L177 154Q180 167 167 167H53Q40 167 43 154Z';

export default function Printer() {
  const id = useId();
  const mix = (other, share) => ({ stopColor: `color-mix(in srgb, ${other} ${share}%, var(--exr-glow))` });

  return (
    <svg className="exr-printer" viewBox="0 0 220 184" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={mix('#fff', 38)} />
          <stop offset="0.4" style={{ stopColor: 'var(--exr-glow)' }} />
          <stop offset="1" style={mix('#04143c', 34)} />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={mix('#fff', 62)} />
          <stop offset="1" style={mix('#fff', 14)} />
        </linearGradient>
        <linearGradient id={`${id}-tray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={mix('#04143c', 58)} />
          <stop offset="0.75" style={mix('#fff', 12)} />
          <stop offset="1" style={mix('#fff', 46)} />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.1" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.86" stopColor="#04143c" stopOpacity="0" />
          <stop offset="1" stopColor="#04143c" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={`${id}-sheet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#d5deee" />
        </linearGradient>
      </defs>

      <ellipse className="exr-printer-shadow" cx="110" cy="168" rx="92" ry="9" />

      {/* Blank paper at the back. It sinks while the report is printed. */}
      <path d="M58 60 64 22q1-8 9-8h74q8 0 9 8l6 38z" fill={`url(#${id}-tray)`} />
      <g className="exr-feed">
        <rect x="70" y="5" width="80" height="70" rx="5" fill="#c9d4e8" />
        <rect x="67" y="8" width="86" height="70" rx="5" fill={`url(#${id}-sheet)`} />
      </g>

      {/* Body */}
      <rect x="20" y="46" width="180" height="104" rx="27" fill={`url(#${id}-body)`} />
      <rect x="20" y="46" width="180" height="104" rx="27" fill={`url(#${id}-side)`} />
      <rect x="20" y="46" width="180" height="32" rx="16" fill={`url(#${id}-lid)`} />
      <rect x="30" y="49" width="160" height="10" rx="5" fill={`url(#${id}-shine)`} opacity="0.8" />
      <rect x="20.700" y="46.700" width="178.600" height="102.600" rx="26.300" fill="none" stroke="#fff" strokeOpacity="0.42" strokeWidth="1.400" />

      {/* Small screen and light */}
      <rect x="38" y="85" width="50" height="20" rx="7" fill="#071533" />
      <rect x="38.500" y="85.500" width="49" height="19" rx="6.500" fill="none" stroke="#fff" strokeOpacity="0.28" />
      <text className="exr-screen" x="63" y="99.300" textAnchor="middle" />
      <rect x="148" y="91" width="16" height="8" rx="4" fill="#fff" fillOpacity="0.42" />
      <circle cx="177" cy="95" r="6.500" fill="#04143c" fillOpacity="0.4" />
      <circle className="exr-light" cx="177" cy="95" r="4.200" />

      {/* Tray and slot */}
      <path d={TRAY} fill={`url(#${id}-tray)`} />
      <path d="M53 163.500h114q7 0 7-6" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
      <rect x="46" y="110" width="128" height="13" rx="6.500" fill="#050f28" />
      <path d="M53 122.200h114" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.400" strokeLinecap="round" />
    </svg>
  );
}
