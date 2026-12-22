import React, { useEffect, useRef } from 'react';

/**
 * Tech icons orbiting behind the hero photo, like electrons around an atom.
 * Three tilted elliptical orbits. An icon on the far side of its orbit is smaller and fainter,
 * on the near side bigger and brighter, so the orbit reads as depth.
 * Decorative only (aria-hidden). Pauses off-screen; stands still under reduced motion.
 */

type Tech = { key: string; label: string; node: React.ReactNode };

const Badge: React.FC<{ bg: string; fg?: string; children: React.ReactNode }> = ({ bg, fg = '#fff', children }) => (
  <span className="w-full h-full grid place-items-center rounded-[10px] font-bold text-[13px] leading-none" style={{ background: bg, color: fg }}>{children}</span>
);

const TECH: Tech[] = [
  { key: 'js', label: 'JavaScript', node: <Badge bg="#F7DF1E" fg="#111">JS</Badge> },
  {
    key: 'react', label: 'React', node: (
      <svg viewBox="-12 -12 24 24" className="w-7 h-7"><g fill="none" stroke="#61DAFB" strokeWidth="1.2"><ellipse rx="10" ry="4" /><ellipse rx="10" ry="4" transform="rotate(60)" /><ellipse rx="10" ry="4" transform="rotate(120)" /></g><circle r="2" fill="#61DAFB" /></svg>
    ),
  },
  { key: 'php', label: 'PHP', node: <Badge bg="#777BB4">php</Badge> },
  { key: 'mysql', label: 'MySQL', node: <Badge bg="#00758F">SQL</Badge> },
  { key: 'html', label: 'HTML5', node: <Badge bg="#E34F26">5</Badge> },
  { key: 'css', label: 'CSS3', node: <Badge bg="#1572B6">3</Badge> },
  { key: 'jquery', label: 'jQuery', node: <Badge bg="#0769AD">jQ</Badge> },
  {
    key: 'figma', label: 'Figma', node: (
      <svg viewBox="0 0 38 57" className="h-7 w-auto">
        <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1119 0 9.5 9.5 0 01-19 0z" />
        <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 019.5 38H19v9.5a9.5 9.5 0 01-19 0z" />
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 000-19H19z" />
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 009.5 19H19V0H9.5A9.5 9.5 0 000 9.5z" />
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 009.5 38H19V19H9.5A9.5 9.5 0 000 28.5z" />
      </svg>
    ),
  },
  {
    key: 'tailwind', label: 'Tailwind CSS', node: (
      <svg viewBox="0 0 24 24" className="w-7 h-7"><path fill="#38BDF8" d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z" /></svg>
    ),
  },
];

/* rx / ry: radii as a fraction of the box; tilt in degrees; speed in radians per second */
const ORBITS = [
  { rx: 0.56, ry: 0.17, tilt: -16, speed: 0.3, items: ['js', 'react', 'php'] },
  { rx: 0.5, ry: 0.15, tilt: 24, speed: -0.24, items: ['mysql', 'figma', 'html'] },
  { rx: 0.44, ry: 0.13, tilt: 70, speed: 0.2, items: ['css', 'jquery', 'tailwind'] },
];

const CENTER = { x: 0.5, y: 0.33 }; // orbit centre, as a fraction of the box (around the head and shoulders)

export const TechOrbit: React.FC = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let running = true;
    let last = performance.now();
    let elapsed = 0;

    const place = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      const cx = w * CENTER.x;
      const cy = h * CENTER.y;
      let i = 0;
      ORBITS.forEach((o) => {
        const tilt = (o.tilt * Math.PI) / 180;
        const a = w * o.rx;
        const b = w * o.ry;
        o.items.forEach((_, j) => {
          const t = elapsed * o.speed + (j * 2 * Math.PI) / o.items.length;
          const ex = a * Math.cos(t);
          const ey = b * Math.sin(t);
          const x = cx + ex * Math.cos(tilt) - ey * Math.sin(tilt);
          const y = cy + ex * Math.sin(tilt) + ey * Math.cos(tilt);
          const depth = (Math.sin(t) + 1) / 2; // 0 = far side, 1 = near side
          const el = itemRefs.current[i++];
          if (el) {
            el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.72 + depth * 0.38})`;
            el.style.opacity = String(0.22 + depth * 0.68);
            el.style.zIndex = String(Math.round(depth * 10));
          }
        });
      });
      const svg = svgRef.current;
      if (svg) {
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        [...svg.children].forEach((el, k) => {
          const o = ORBITS[k];
          el.setAttribute('cx', String(cx));
          el.setAttribute('cy', String(cy));
          el.setAttribute('rx', String(w * o.rx));
          el.setAttribute('ry', String(w * o.ry));
          el.setAttribute('transform', `rotate(${o.tilt} ${cx} ${cy})`);
        });
      }
    };

    const tick = (now: number) => {
      elapsed += Math.min(now - last, 64) / 1000;
      last = now;
      place();
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduce || !running) return;
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    place();
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running) start(); else cancelAnimationFrame(raf);
    });
    io.observe(box);
    const ro = new ResizeObserver(place);
    ro.observe(box);
    start();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  let n = 0;
  return (
    <div ref={boxRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg ref={svgRef} className="absolute inset-0 w-full h-full overflow-visible">
        {ORBITS.map((_, k) => (
          <ellipse key={k} fill="none" stroke="rgba(96,165,250,0.16)" strokeWidth="1" strokeDasharray="2 6" />
        ))}
      </svg>
      {ORBITS.map((o) =>
        o.items.map((key) => {
          const tech = TECH.find((t) => t.key === key)!;
          const idx = n++;
          return (
            <div
              key={key}
              ref={(el) => { itemRefs.current[idx] = el; }}
              title={tech.label}
              style={{ opacity: 0 }} // hidden until the script places it on its orbit
              className="absolute left-0 top-0 w-11 h-11 rounded-xl grid place-items-center bg-neutral-950/80 border border-white/10 backdrop-blur-sm shadow-lg shadow-black/50 will-change-transform"
            >
              <span className="w-7 h-7 grid place-items-center">{tech.node}</span>
            </div>
          );
        }),
      )}
    </div>
  );
};
