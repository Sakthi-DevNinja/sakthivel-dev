// The street behind the scooter. Each strip repeats, so it can move forever.

const houses = [ // x, width, height, roof
  [0, 92, 150, 'flat'], [96, 70, 204, 'step'], [170, 110, 124, 'peak'], [284, 76, 236, 'flat'], [364, 96, 168, 'step'],
  [464, 64, 214, 'round'], [532, 120, 140, 'flat'], [656, 82, 190, 'peak'], [742, 74, 250, 'step'], [820, 104, 132, 'round'], [928, 72, 196, 'flat'],
];
const roofs = {
  flat: () => '',
  step: (x, w, y) => `M${x + w * 0.2} ${y} v-16 h${w * 0.6} v16z M${x + w * 0.48} ${y - 16} v-26 h4 v26z`,
  peak: (x, w, y) => `M${x - 5} ${y} L${x + w / 2} ${y - 38} L${x + w + 5} ${y}z`,
  round: (x, w, y) => `M${x} ${y} a${w / 2} ${w / 2.6} 0 0 1 ${w} 0z`,
};

const City = () => (
  <svg viewBox="0 0 1000 300" className="trk-tile">
    {houses.map(([x, width, height, roof]) => {
      const top = 300 - height;
      const rows = Math.floor((height - 40) / 34);
      return (
        <g key={x}>
          <path d={`M${x} ${top} h${width} V300 h${-width}z ${roofs[roof](x, width, top)}`} fill="var(--trk-city)" />
          {Array.from({ length: rows * 3 }, (_, i) => (
            <rect key={i} x={x + width * (0.16 + (i % 3) * 0.26)} y={top + 18 + Math.floor(i / 3) * 34} width={width * 0.15} height="17" rx="3" fill="var(--trk-window)" opacity={(i * 7 + x) % 5 < 2 ? 1 : 0.4} />
          ))}
        </g>
      );
    })}
  </svg>
);

const Tree = ({ x, size = 1 }) => (
  <g transform={`translate(${x} 160) scale(${size})`}>
    <path d="M-4 0 V-52 h8 V0z" fill="#8a4b12" />
    <circle cy="-78" r="36" fill="var(--trk-tree)" /><circle cx="-20" cy="-60" r="24" fill="var(--trk-tree)" /><circle cx="22" cy="-60" r="24" fill="var(--trk-tree-dark)" />
    <circle cx="-12" cy="-90" r="13" fill="#fff" opacity="0.22" />
  </g>
);
const Lamp = ({ x }) => (
  <g transform={`translate(${x} 160)`} fill="none" stroke="var(--trk-ink)" strokeWidth="5" strokeLinecap="round">
    <path d="M0 0 V-128 q0 -16 16 -16 h14" /><path d="M24 -140 h20" stroke="#fff6c9" strokeWidth="9" />
  </g>
);
const Street = () => (
  <svg viewBox="0 0 1000 160" className="trk-tile">
    <Tree x={90} /><Lamp x={250} /><Tree x={380} size={0.8} /><Tree x={452} size={1.1} /><Lamp x={640} /><Tree x={760} size={0.9} /><Tree x={905} size={0.72} />
    <rect y="146" width="1000" height="14" fill="var(--trk-kerb)" />
  </svg>
);

const four = [0, 1, 2, 3];
const Strip = ({ name, children: Tile }) => <div className={`trk-strip trk-${name}`}>{four.map((n) => <Tile key={n} />)}</div>;

export const Backdrop = () => (
  <div className="trk-backdrop" aria-hidden="true">
    <span className="trk-sun" />
    <svg className="trk-cloud" viewBox="0 0 200 80"><path d="M30 78 a28 28 0 0 1 4 -56 a40 40 0 0 1 74 -8 a32 32 0 0 1 50 22 a21 21 0 0 1 10 42z" fill="#fff" /></svg>
    <svg className="trk-cloud trk-cloud-two" viewBox="0 0 200 80"><path d="M30 78 a28 28 0 0 1 4 -56 a40 40 0 0 1 74 -8 a32 32 0 0 1 50 22 a21 21 0 0 1 10 42z" fill="#fff" /></svg>
    <Strip name="city">{City}</Strip>
    <Strip name="street">{Street}</Strip>
    <div className="trk-lane" />
    <div className="trk-storm" />
    <div className="trk-rain" />
  </div>
);

export const Shop = () => (
  <svg className="trk-shop" viewBox="0 0 300 300" aria-hidden="true">
    <rect x="14" y="40" width="272" height="260" rx="8" fill="#fff3d6" />
    <rect x="34" y="150" width="140" height="106" rx="6" fill="#9fd6ff" /><path d="M50 240 L110 160 h26 L76 240z" fill="#fff" opacity="0.5" />
    <rect x="196" y="150" width="68" height="150" rx="6" fill="#7a3b12" /><circle cx="250" cy="228" r="5" fill="#ffd23c" />
    <rect x="52" y="54" width="196" height="38" rx="8" fill="var(--trk-ink)" /><path d="M126 73 h48" stroke="#ffd23c" strokeWidth="9" strokeLinecap="round" />
    {four.concat(4, 5, 6).map((n) => <path key={n} d={`M${6 + n * 41.200} 98 h41.200 v28 a20.600 18 0 0 1 -41.200 0z`} fill={n % 2 ? '#fff' : 'var(--trk-paint)'} />)}
  </svg>
);

export const Home = () => (
  <svg className="trk-home" viewBox="0 0 300 330" aria-hidden="true">
    <path d="M206 60 v-44 h32 v70z" fill="#b3401f" />
    <path d="M30 130 L150 26 L270 130 V330 H30z" fill="#fffaf0" />
    <path d="M10 142 L150 18 L290 142" fill="none" stroke="var(--trk-paint)" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="150" cy="102" r="20" fill="#9fd6ff" stroke="#e3d9c4" strokeWidth="6" />
    <rect x="60" y="164" width="62" height="70" rx="6" fill="#9fd6ff" stroke="#e3d9c4" strokeWidth="7" /><path d="M91 164 v70 M60 199 h62" stroke="#e3d9c4" strokeWidth="5" />
    <rect x="158" y="164" width="82" height="166" rx="8" fill="#e3d9c4" />
    <rect x="166" y="172" width="66" height="158" rx="5" fill="#ffe08a" />
    <g className="trk-door"><rect x="166" y="172" width="66" height="158" rx="5" fill="#15704f" /><rect x="177" y="186" width="44" height="44" rx="4" fill="#0e5a3e" /><circle cx="221" cy="256" r="5" fill="#ffd23c" /></g>
  </svg>
);

export const Parcel = () => (
  <div className="trk-parcel" aria-hidden="true">
    <svg viewBox="0 0 140 170">
      <path d="M22 84 h96 v18 h-96z" fill="#7d4a1c" />
      <g className="trk-coin"><circle cx="70" cy="70" r="33" fill="#0b8f57" /><circle cx="70" cy="66" r="33" fill="#1fc47c" /><path d="M55 67 l11 11 l20 -22" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /><path d="M48 52 q8 -13 21 -14" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" /></g>
      <path d="M20 88 h100 v70 a8 8 0 0 1 -8 8 h-84 a8 8 0 0 1 -8 -8z" fill="#dba165" />
      <path d="M62 88 h16 v78 h-16z" fill="#f2cf9d" /><path d="M30 146 h20 M30 154 h12" stroke="#a86f36" strokeWidth="4" strokeLinecap="round" />
      <path className="trk-flap-left" d="M20 88 h50 v-1 h-50z" fill="#c98b4d" stroke="#c98b4d" strokeWidth="9" strokeLinejoin="round" />
      <path className="trk-flap-right" d="M70 88 h50 v-1 h-50z" fill="#c98b4d" stroke="#c98b4d" strokeWidth="9" strokeLinejoin="round" />
    </svg>
  </div>
);
