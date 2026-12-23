// The scooter and its rider, drawn in SVG. Change the colours in OrderTracking.css.
import { useId } from 'react';

const Wheel = ({ x, paint }) => (
  <g className="trk-wheel" data-x={x}>
    <circle cx={x} cy="340" r="47" fill={paint('tyre')} />
    <circle cx={x} cy="340" r="30" fill="#3a3744" />
    <circle cx={x} cy="340" r="27" fill={paint('chrome')} />
    {[0, 72, 144, 216, 288].map((turn) => <path key={turn} d={`M${x - 4} 336 L${x - 6} 317 h12 L${x + 4} 336z`} fill="#8d8a99" transform={`rotate(${turn} ${x} 340)`} />)}
    <circle cx={x} cy="340" r="8" fill="#fff" stroke="#8d8a99" strokeWidth="3" />
  </g>
);

export default function Scooter() {
  const id = useId();
  const paint = (name) => `url(#${id}${name})`;
  return (
    <svg className="trk-scooter" viewBox="0 0 520 400" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}red`} x2="0.15" y2="1">
          <stop stopColor="var(--trk-paint-light)" /><stop offset="0.42" stopColor="var(--trk-paint)" /><stop offset="1" stopColor="var(--trk-paint-dark)" />
        </linearGradient>
        <linearGradient id={`${id}chrome`} y2="1" x2="0.3"><stop stopColor="#fff" /><stop offset="0.5" stopColor="#c9c8d4" /><stop offset="1" stopColor="#efeff5" /></linearGradient>
        <radialGradient id={`${id}tyre`}><stop offset="0.7" stopColor="#17151d" /><stop offset="0.86" stopColor="#34313e" /><stop offset="1" stopColor="#121017" /></radialGradient>
        <linearGradient id={`${id}box`} y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#dcdbe8" /></linearGradient>
        <linearGradient id={`${id}boxside`} y2="1"><stop stopColor="#c3c1d6" /><stop offset="1" stopColor="#9a97b3" /></linearGradient>
        <linearGradient id={`${id}coat`} x2="0.5" y2="1"><stop stopColor="#3f8cff" /><stop offset="0.55" stopColor="#1c5fe0" /><stop offset="1" stopColor="#123f9e" /></linearGradient>
        <linearGradient id={`${id}jeans`} y2="1"><stop stopColor="#3b3957" /><stop offset="1" stopColor="#211f36" /></linearGradient>
        <radialGradient id={`${id}helmet`} cx="0.36" cy="0.26" r="0.85"><stop stopColor="#fff" /><stop offset="0.55" stopColor="#eceaf4" /><stop offset="1" stopColor="#a9a5c0" /></radialGradient>
        <linearGradient id={`${id}visor`} x2="0.6" y2="1"><stop stopColor="#5c5a86" /><stop offset="0.5" stopColor="#24213c" /><stop offset="1" stopColor="#141225" /></linearGradient>
        <linearGradient id={`${id}beam`} x2="1"><stop stopColor="#fff3b0" stopOpacity="0.85" /><stop offset="1" stopColor="#fff3b0" stopOpacity="0" /></linearGradient>
        <filter id={`${id}soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>

      <path className="trk-beam" d="M418 146 L760 90 L760 330z" fill={paint('beam')} />

      <Wheel x={118} paint={paint} />
      <Wheel x={410} paint={paint} />

      <g className="trk-body">
        {/* exhaust */}
        <path d="M150 346 h-78 a11 11 0 0 1 0 -22 h70z" fill={paint('chrome')} stroke="#8d8a99" strokeWidth="1.5" />

        {/* fork, front fender */}
        <path d="M384 178 L410 336" stroke={paint('chrome')} strokeWidth="15" strokeLinecap="round" />
        <path d="M349 326 C350 284 382 264 414 268 C448 273 466 298 468 328 C452 308 434 300 410 301 C384 302 364 310 349 326z" fill={paint('red')} />
        <path d="M372 288 C390 274 424 272 444 290" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="6" strokeLinecap="round" />

        {/* floor */}
        <path d="M206 306 H336 a13 13 0 0 1 0 28 H206z" fill="var(--trk-paint-dark)" />
        <path d="M218 302 H338" stroke="#2a2735" strokeWidth="10" strokeLinecap="round" />

        {/* the round back */}
        <path d="M54 296 C48 232 104 200 176 200 L262 206 C276 238 282 276 276 332 L186 332 C188 288 158 270 122 272 C92 274 74 292 68 318 C58 314 55 306 54 296z" fill={paint('red')} />
        <path d="M80 254 C96 226 136 214 180 215" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="9" strokeLinecap="round" filter={paint('soft')} />
        <path d="M194 252 C222 246 244 250 256 260 C262 280 262 300 258 314 C238 318 220 316 208 310 C204 288 200 270 194 252z" fill="var(--trk-paint-dark)" opacity="0.35" />
        <path d="M204 262 h40 M207 275 h42 M209 288 h42" stroke="var(--trk-paint-dark)" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 262 h16 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-12 a8 8 0 0 1 -8 -8 v-10 a6 6 0 0 1 4 -6z" fill="#ff9d3c" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />

        {/* seat */}
        <path d="M150 204 C146 184 164 178 196 180 C226 182 246 178 268 184 C286 190 282 208 266 210 L160 210z" fill="#2b2838" />
        <path d="M166 190 C200 186 230 190 262 190" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />

        {/* delivery box */}
        <path d="M40 200 h112" stroke="#4a4757" strokeWidth="8" strokeLinecap="round" />
        <path d="M26 84 L38 72 H150 L162 84z" fill="#fff" />
        <rect x="26" y="84" width="112" height="112" rx="10" fill={paint('box')} />
        <path d="M134 84 h20 a8 8 0 0 1 8 8 v96 a8 8 0 0 1 -8 8 h-20z" fill={paint('boxside')} />
        <g className="trk-lid"><path d="M20 78 a12 12 0 0 1 12 -14 H154 a12 12 0 0 1 12 14 v8 a6 6 0 0 1 -6 6 H26 a6 6 0 0 1 -6 -6z" fill={paint('red')} /><path d="M34 72 H120" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" /></g>
        <path d="M60 146 l17 17 l32 -34" fill="none" stroke="var(--trk-paint)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />

        {/* front shield and headset */}
        <path d="M322 334 C350 324 354 288 352 250 C350 212 350 186 356 156 L386 150 C398 192 406 236 400 276 C395 310 372 336 340 338z" fill={paint('red')} />
        <path d="M376 172 C386 206 390 240 386 270" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="7" strokeLinecap="round" filter={paint('soft')} />
        <path d="M344 152 C340 130 354 116 378 116 C404 116 416 128 414 146 C412 162 398 168 376 166 C358 166 346 162 344 152z" fill={paint('red')} />
        <ellipse cx="406" cy="141" rx="13" ry="18" fill="#fff8d6" stroke={paint('chrome')} strokeWidth="5" />
        <path d="M366 122 L384 72" stroke="#6a6779" strokeWidth="5" strokeLinecap="round" />
        <circle cx="386" cy="64" r="15" fill="#3a3744" /><circle cx="385" cy="63" r="10.500" fill="#cfe6ff" />

        {/* rider */}
        <g className="trk-rider">
          <path d="M216 178 C246 186 282 192 304 206 C312 214 308 244 302 284" fill="none" stroke={paint('jeans')} strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M282 280 h36 c18 0 28 6 30 20 h-66z" fill="#fff" /><path d="M280 298 h70 v5 a3 3 0 0 1 -3 3 h-64 a3 3 0 0 1 -3 -3z" fill="var(--trk-paint)" />
          <path d="M184 186 C176 142 186 104 214 90 C242 80 268 92 272 120 C276 150 262 174 256 192 C234 200 204 198 184 186z" fill={paint('coat')} />
          <path d="M190 166 C214 176 240 176 262 170" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="8" />
          <path d="M240 116 C252 146 276 158 302 152 C320 146 334 138 346 130" fill="none" stroke="#123f9e" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M240 113 C252 143 276 154 302 148 C320 143 334 135 344 128" fill="none" stroke={paint('coat')} strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M340 128 L372 120" stroke="#2b2838" strokeWidth="11" strokeLinecap="round" />
          <circle cx="350" cy="126" r="14" fill="#2b2838" />
          <path d="M232 92 h30 v-14 h-30z" fill="#c98a5e" />
          <g className="trk-head">
            <path d="M206 50 C206 18 230 2 258 4 C288 6 306 26 306 54 C306 78 292 90 268 90 L236 90 C216 88 206 74 206 50z" fill={paint('helmet')} />
            <path d="M262 28 C284 26 302 34 306 50 C307 62 304 70 296 74 L266 72 C254 66 250 40 262 28z" fill={paint('visor')} />
            <path d="M272 38 C282 36 292 40 296 48" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="5" strokeLinecap="round" />
            <path d="M212 40 C224 32 240 28 256 28" fill="none" stroke="var(--trk-paint)" strokeWidth="10" />
            <path d="M226 20 C234 13 244 11 252 11" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}
