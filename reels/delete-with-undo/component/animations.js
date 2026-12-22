// Every movement of the card, made with GSAP (https://gsap.com).
// useDeleteWithUndo.js decides when each one plays.
import gsap from 'gsap';

const ROW = { height: 58, gap: 8 }; // the same as .dwu-row in the CSS
const PICTURE = { width: 40, height: 50 };

// Where the files rest in the bin, measured from its middle. The seventh file starts a new layer.
const PLACES = [
  { x: -15, y: 19, turn: -12 },
  { x: 16, y: 18, turn: 10 },
  { x: 1, y: 2, turn: -5 },
  { x: -17, y: -9, turn: 9 },
  { x: 18, y: -10, turn: -11 },
  { x: 0, y: -16, turn: 6 },
];

export function createAnimations(card, feedback) {
  const find = (name) => card.querySelector(`.dwu-${name}`);
  const lid = find('bin-lid');
  const check = find('bin-check');
  const inFront = find('front'); // files in the air
  const inside = find('inside'); // files behind the glass
  let flying = []; // { copy, row, picture, home } for each file in the bin
  let playing;
  let countdown;

  // The lid turns on a hinge at its right end.
  gsap.set(lid, { svgOrigin: '125 46', smoothOrigin: false });

  // 0 is closed, 1 is wide open.
  const moveLid = (open, options) =>
    gsap.to(lid, { rotation: open * 58, y: open * -9, duration: 0.42, ease: 'back.out(1.8)', overwrite: true, ...options });

  const squash = () =>
    gsap.fromTo(
      card.querySelectorAll('.dwu-bin'),
      { scaleX: 1.07, scaleY: 0.93 },
      { scaleX: 1, scaleY: 1, transformOrigin: '50% 95%', duration: 0.5, ease: 'elastic.out(1.1, 0.4)', overwrite: true },
    );

  const play = (timeline) => {
    playing = timeline;
    // People who ask for less motion see the result at once.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) timeline.progress(1);
  };

  // Positions inside the card, even when the card is scaled.
  const measure = () => {
    const box = card.getBoundingClientRect();
    const scale = box.width / card.offsetWidth;
    return (element) => {
      const r = element.getBoundingClientRect();
      return { x: (r.left - box.left) / scale, y: (r.top - box.top) / scale, width: r.width / scale, height: r.height / scale };
    };
  };

  return {
    moveLid,

    dropIntoBin(ids, whenDone) {
      const positionOf = measure();
      const bin = positionOf(find('bin'));
      const centre = bin.x + bin.width / 2 - PICTURE.width / 2;
      const middle = bin.y + bin.height * 0.62 - PICTURE.height / 2;
      const aboveBin = bin.y - 46;
      const timeline = gsap.timeline({ onComplete: whenDone });
      timeline.add(moveLid(1), 0);

      flying = ids.map((id, i) => {
        const row = card.querySelector(`[data-file="${CSS.escape(id)}"]`);
        const picture = row.querySelector('.dwu-picture');
        const { x, y } = positionOf(picture);
        const home = { x, y };
        const place = PLACES[i % PLACES.length];
        const layer = Math.floor(i / PLACES.length);
        const side = i % 2 ? 1 : -1;
        const start = 0.12 + i * 0.13; // one after another
        const top = start + 0.46;

        const copy = picture.cloneNode(true);
        copy.classList.add('dwu-flying');
        inFront.append(copy);
        gsap.set(copy, { ...home, rotation: 0, scale: 1 });
        gsap.set(picture, { opacity: 0 });

        timeline
          // up and over the bin
          .to(copy, { x: centre + side * 14, duration: 0.46, ease: 'power1.inOut' }, start)
          .to(copy, { y: aboveBin, scale: 1.12, rotation: side * -16, duration: 0.46, ease: 'power3.out' }, start)
          // behind the glass, then down
          .call(() => inside.append(copy), null, top)
          .to(copy, { x: centre + place.x, y: middle + place.y - layer * 4, scale: 0.8, rotation: place.turn, duration: 0.3, ease: 'power2.in' }, top)
          .call(() => { feedback('land'); squash(); }, null, start + 0.75)
          // the empty row closes
          .to(row, { height: 0, opacity: 0, marginBottom: 0, duration: 0.4, ease: 'power3.inOut' }, start + 0.14);

        return { copy, row, picture, home };
      });

      timeline
        .add(moveLid(0, { duration: 0.3, ease: 'power3.in', overwrite: false }), '>-0.02')
        .call(() => { feedback('close'); squash(); });
      play(timeline);
    },

    countDown(seconds, whenDone) {
      const time = { left: seconds };
      countdown = gsap.to(time, {
        left: 0,
        duration: seconds,
        ease: 'none',
        onUpdate() {
          const ring = find('ring-left');
          if (!ring) return;
          ring.style.strokeDashoffset = 1 - time.left / seconds;
          find('seconds').textContent = Math.max(1, Math.ceil(time.left));
        },
        onComplete: whenDone,
      });
    },

    bringBack(whenDone) {
      countdown?.kill();
      const aboveBin = find('stage').offsetTop - 6;
      const timeline = gsap.timeline({
        onComplete() {
          flying.forEach(({ copy, row, picture }) => {
            copy.remove();
            gsap.set([row, picture], { clearProps: 'all' });
          });
          flying = [];
          whenDone();
        },
      });
      timeline.add(moveLid(1, { duration: 0.3 }), 0);

      // The last one in comes out first.
      [...flying].reverse().forEach(({ copy, row, home }, i) => {
        const start = 0.14 + i * 0.1;
        const top = start + 0.28;
        timeline
          .to(copy, { y: aboveBin, scale: 1.1, rotation: i % 2 ? 14 : -14, duration: 0.28, ease: 'power2.out' }, start)
          .to(row, { height: ROW.height, marginBottom: ROW.gap, opacity: 1, duration: 0.42, ease: 'power3.out' }, start + 0.1)
          .call(() => inFront.append(copy), null, top)
          .to(copy, { x: home.x, duration: 0.44, ease: 'power1.inOut' }, top)
          .to(copy, { y: home.y, scale: 1, rotation: 0, duration: 0.44, ease: 'back.out(1.1)' }, top);
      });

      timeline.add(moveLid(0, { duration: 0.32, ease: 'power3.in', overwrite: false }), 0.4 + flying.length * 0.1);
      play(timeline);
    },

    emptyBin(whenDone) {
      const copies = flying.map((file) => file.copy);
      play(
        gsap
          .timeline({
            onComplete() {
              copies.forEach((copy) => copy.remove());
              flying = [];
              gsap.set(check, { opacity: 1, strokeDashoffset: 1 });
              whenDone();
            },
          })
          .to(copies, { scale: 0.1, opacity: 0, y: '+=14', duration: 0.34, ease: 'power2.in', stagger: 0.03 })
          .to(check, { strokeDashoffset: 0, duration: 0.36, ease: 'power2.out' }, 0.3)
          .add(squash, 0.36)
          .to(check, { opacity: 0, duration: 0.25 }, 1.9),
      );
    },

    stop() {
      playing?.kill();
      countdown?.kill();
    },
  };
}
