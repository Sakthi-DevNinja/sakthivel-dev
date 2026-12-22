// Optional: a pointer that uses the component by itself, for screen recording.
// Open the example with ?demo at the end of the address to see it.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const STORY = [
  { wait: 0.9 },
  { click: '[data-file="video"]', at: 0.62 },
  { click: '[data-file="zip"]', at: 0.62 },
  { click: '[data-file="photo"]', at: 0.62 },
  { wait: 0.25 },
  { click: '.dwu-delete' },
  { until: 'waiting' },
  { wait: 1 },
  { click: '.dwu-undo' },
  { until: 'choosing' },
  { wait: 0.7 },
  { click: '[data-file="video"]', at: 0.62 },
  { click: '[data-file="zip"]', at: 0.62 },
  { click: '.dwu-delete' },
  { rest: true },
  { until: 'deleted' },
  { until: 'choosing' },
  { wait: 1.4 },
];

export default function AutoPlay({ onEnd }) {
  const pointer = useRef(null);

  useEffect(() => {
    let running = true;
    const page = pointer.current.parentElement;
    const pause = (seconds) => new Promise((done) => { gsap.delayedCall(seconds, done); });
    const moveTo = (x, y, options) => gsap.to(pointer.current, { x, y, duration: 0.5, ease: 'power3.inOut', ...options });

    const act = {
      wait: ({ wait }) => pause(wait),
      async until({ until }) {
        while (running && !page.querySelector(`[data-step="${until}"]`)) await pause(0.05);
      },
      async click({ click, at = 0.5 }) {
        const target = page.querySelector(click);
        const box = target.getBoundingClientRect();
        const origin = page.getBoundingClientRect();
        await moveTo(box.left - origin.left + box.width * at, box.top - origin.top + box.height * 0.55);
        if (!running) return;
        gsap.fromTo(pointer.current, { scale: 0.8 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
        target.click();
        await pause(0.16);
      },
      rest() {
        moveTo(page.offsetWidth * 0.9, page.offsetHeight * 0.97, { duration: 0.8, delay: 0.3 });
      },
    };

    (async () => {
      gsap.set(pointer.current, { x: page.offsetWidth * 0.8, y: page.offsetHeight * 0.9 });
      while (running) {
        for (const part of STORY) {
          if (running) await act[Object.keys(part)[0]](part);
        }
        if (running) onEnd();
      }
    })();
    return () => { running = false; };
  }, []);

  return (
    <svg className="pointer" ref={pointer} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 2.5 19.5 14l-7 .9-4 6z" fill="#101018" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
