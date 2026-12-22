import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Moves a pointer over the real buttons and clicks them, for screen recording.
export default function DemoCursor({ page, onEnd }) {
  const cursor = useRef(null);
  const end = useRef(onEnd);

  useEffect(() => {
    let stopped = false;
    const find = (selector) => page.current.querySelector(selector);
    const wait = (s) => new Promise((r) => { gsap.delayedCall(s, r); });
    const click = async (selector, spot = 0.5) => {
      const el = find(selector);
      if (stopped || !el) return;
      const r = el.getBoundingClientRect();
      const p = page.current.getBoundingClientRect();
      await gsap.to(cursor.current, { x: r.left - p.left + r.width * spot, y: r.top - p.top + r.height * 0.55, duration: 0.5, ease: 'power3.inOut' });
      if (stopped) return;
      gsap.fromTo(cursor.current, { scale: 0.8 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
      el.click();
      await wait(0.16);
    };
    const until = async (selector) => { while (!stopped && !find(selector)) await wait(0.05); };

    (async () => {
      const p = page.current.getBoundingClientRect();
      gsap.set(cursor.current, { x: p.width * 0.8, y: p.height * 0.9 });
      await wait(0.9);
      await click('[data-row="video"]', 0.62);
      await click('[data-row="zip"]', 0.62);
      await click('[data-row="photo"]', 0.62);
      await wait(0.25);
      await click('.delete');
      await until('[data-phase="undo"]');
      await wait(1);
      await click('.undo button');
      await until('[data-phase="pick"]');
      await wait(0.7);
      await click('[data-row="video"]', 0.62);
      await click('[data-row="zip"]', 0.62);
      await click('.delete');
      gsap.to(cursor.current, { x: p.width * 0.9, y: p.height * 0.97, duration: 0.8, delay: 0.3 });
      await until('[data-phase="freed"]');
      await until('[data-phase="pick"]');
      await wait(1.4);
      if (!stopped) end.current();
    })();
    return () => { stopped = true; };
  }, [page]);

  return (
    <svg className="cursor" ref={cursor} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 2.500 19.500 14l-7 .9-4 6z" fill="#101018" stroke="#fff" strokeWidth="1.700" strokeLinejoin="round" />
    </svg>
  );
}
