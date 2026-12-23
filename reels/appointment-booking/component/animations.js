// Every movement of the card, made with GSAP (https://gsap.com).
// useAppointmentBooking.js decides when each one plays.
import gsap from 'gsap';

const TURNED = 125; // how far a page turns over the rings, in degrees
const AWAY = { x: 112, y: -46, rotation: 26, opacity: 0 }; // where the stamp waits when nobody needs it
const READY = { x: 70, y: -40, rotation: 17, opacity: 1 }; // above the page, while the server answers

export function createAnimations(card, feedback) {
  const find = (name) => card.querySelector(`.bok-${name}`);
  const pages = [...card.querySelectorAll('.bok-page')];
  const calendar = find('calendar');
  const stamp = find('stamp');
  const marks = card.querySelectorAll('.bok-mark');
  let current = null;
  let turning;
  let holding;
  let stamping;

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const play = (timeline) => {
    // People who ask for less motion see the result at once.
    if (calm()) timeline.progress(1);
    return timeline;
  };

  const press = (depth) =>
    gsap.fromTo(
      calendar,
      { scaleX: 1 + depth, scaleY: 1 - depth, y: depth * 40 },
      { scaleX: 1, scaleY: 1, y: 0, transformOrigin: '50% 100%', duration: 0.55, ease: 'elastic.out(1.1, 0.4)', overwrite: 'auto' },
    );

  const reset = () => {
    holding?.kill();
    stamping?.kill();
    gsap.set(marks, { opacity: 0 });
    gsap.set(stamp, AWAY);
  };

  const popTimes = () =>
    gsap.fromTo(
      card.querySelectorAll('.bok-time'),
      { opacity: 0, y: 9, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.3, stagger: 0.025, ease: 'back.out(1.8)', overwrite: true, clearProps: 'all' },
    );

  gsap.set(pages, { transformPerspective: 620, transformOrigin: '50% -7px' });
  reset();

  return {
    reset,

    // Pages before the chosen day lie behind the calendar. The others are still in front.
    showDay(index) {
      const first = current === null;
      const forward = index > current;
      current = index;
      turning?.kill();
      const place = (page) => (pages.indexOf(page) < index ? { rotationX: TURNED, '--bok-seen': 0 } : { rotationX: 0, '--bok-seen': 1 });
      if (first || calm()) {
        pages.forEach((page) => gsap.set(page, place(page)));
        return;
      }
      popTimes();
      const moving = pages.filter((page) => Math.abs(gsap.getProperty(page, 'rotationX') - place(page).rotationX) > 0.5);
      if (!forward) moving.reverse();
      turning = gsap.timeline();
      moving.forEach((page, order) => {
        const { rotationX, '--bok-seen': seen } = place(page);
        const start = order * 0.13;
        turning
          .call(feedback, ['flip'], start + 0.01)
          .to(page, { rotationX, duration: 0.5, ease: seen ? 'power2.out' : 'power1.in' }, start)
          .to(page, { '--bok-seen': seen, duration: 0.09, ease: 'none' }, seen ? start : start + 0.41);
      });
      turning.add(press(0.02), '>-0.05');
    },

    // The stamp comes in and waits above the page for the answer.
    holdStamp() {
      reset();
      if (calm()) return;
      holding = gsap
        .timeline()
        .to(stamp, { ...READY, duration: 0.4, ease: 'back.out(1.5)' })
        .to(stamp, { y: READY.y - 7, rotation: READY.rotation + 3, duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    },

    stamp(index, whenItHits) {
      const mark = pages[index].querySelector('.bok-mark');
      const pagesLeft = turning?.isActive() ? turning.duration() - turning.time() : 0;
      holding?.kill();
      stamping = play(
        gsap
          .timeline({ delay: calm() ? 0 : pagesLeft })
          .to(stamp, { x: 62, y: -58, rotation: 8, opacity: 1, duration: 0.2, ease: 'power2.out' })
          .to(stamp, { x: 0, y: 0, rotation: -9, duration: 0.13, ease: 'power3.in' })
          .call(() => {
            gsap.set(mark, { opacity: 1 });
            if (!calm()) press(0.07);
            whenItHits();
          })
          .to(stamp, { y: 2, duration: 0.16 })
          .to(stamp, { ...AWAY, duration: 0.42, ease: 'power2.in' }),
      );
    },

    // Taken or failed: the stamp leaves without touching the page.
    putStampAway() {
      holding?.kill();
      const timeline = gsap
        .timeline()
        .to(stamp, { ...AWAY, duration: 0.3, ease: 'power2.in' })
        .fromTo(calendar, { x: -6 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.4, 0.2)' }, 0);
      stamping = play(timeline);
    },

    stop() {
      [turning, holding, stamping].forEach((animation) => animation?.kill());
      gsap.killTweensOf([calendar, stamp, ...pages]);
    },
  };
}
