// The movements made with GSAP (https://gsap.com).
import gsap from 'gsap';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createAnimations(root) {
  const find = (name) => root.querySelector(`.otp-${name}`);
  const tiles = () => [...root.querySelectorAll('.otp-tile')];
  const flap = () => find('flap');
  const falling = new Set();
  let entrance;
  let leaving;

  // The flap turns over the top edge. Halfway it changes from behind the letter to in front of it.
  const turnFlap = (timeline, open, at) => timeline
    .to(flap(), { rotationX: open ? 180 : 0, duration: 0.55, ease: 'power2.inOut' }, at)
    .set(flap(), { zIndex: open ? 1 : 4 }, at === undefined ? '<0.27' : at + 0.27);

  const shut = () => { gsap.set(flap(), { rotationX: 0, zIndex: 4 }); gsap.set(find('letter'), { yPercent: 72 }); };
  const wide = () => { gsap.set(flap(), { rotationX: 180, zIndex: 1 }); gsap.set(find('letter'), { yPercent: 0 }); };

  const openUp = (timeline, at) => {
    turnFlap(timeline, true, at);
    return timeline.to(find('letter'), { yPercent: 0, duration: 0.85, ease: 'back.out(1.5)' }, at + 0.36);
  };

  return {
    // The envelope drops in, opens, and the letter comes out.
    arrive() {
      if (calm()) { wide(); return; }
      shut();
      entrance = gsap.timeline()
        .from(find('mail'), { y: -90, rotation: -7, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' }, 0)
        .from(root.querySelectorAll('.otp-well'), { y: 26, opacity: 0, duration: 0.45, stagger: 0.045, ease: 'back.out(1.8)', clearProps: 'all' }, 0.35)
        .from(find('seal'), { scale: 0, duration: 0.5, ease: 'back.out(2)' }, 0.95)
        .from(find('badge'), { scale: 0, duration: 0.45, ease: 'back.out(3)' }, 1.15);
      openUp(entrance, 0.4);
    },

    // Typed digits drop into the box. A pasted code jumps out of the envelope.
    land(places, together) {
      if (calm()) return;
      const mail = find('body').getBoundingClientRect();
      places.forEach((place, i) => {
        const tile = root.querySelector(`[data-place="${place}"] .otp-tile`);
        if (!tile) return;
        gsap.killTweensOf(tile);
        if (!together) {
          gsap.fromTo(tile, { y: -34, scale: 1.18, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.34, ease: 'back.out(2.2)', clearProps: 'all' });
          return;
        }
        const box = tile.getBoundingClientRect();
        const x = mail.left + mail.width * (0.3 + 0.08 * i) - box.left - box.width / 2;
        const y = mail.top + mail.height * 0.2 - box.top - box.height / 2;
        const up = Math.min(y, 0) - box.height * 1.7;
        gsap.timeline({ delay: i * 0.075, defaults: { overwrite: false } })
          .fromTo(tile, { x }, { x: 0, duration: 0.62, ease: 'sine.inOut' }, 0)
          .fromTo(tile, { y }, { y: up, duration: 0.24, ease: 'power2.out' }, 0)
          .to(tile, { y: 0, duration: 0.38, ease: 'power2.in' }, 0.24)
          .fromTo(tile, { rotation: (i % 2 ? 1 : -1) * 38, scale: 0.55, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power1.out' }, 0)
          .to(tile, { scaleY: 0.82, scaleX: 1.08, transformOrigin: '50% 100%', duration: 0.07 }, 0.61)
          .to(tile, { scaleY: 1, scaleX: 1, duration: 0.32, ease: 'back.out(3)', clearProps: 'all' });
      });
    },

    // A wrong code: the tiles shake, then fall out of the boxes.
    // `still` is false when someone is already typing again.
    async refuse(still) {
      if (calm()) { await new Promise((done) => { setTimeout(done, 500); }); return; }
      await gsap.to(find('wells'), { keyframes: { x: [0, -11, 10, -8, 6, -3, 0] }, duration: 0.42, delay: 0.12, ease: 'none', clearProps: 'x' });
      if (!still()) return;
      const page = root.getBoundingClientRect();
      tiles().forEach((tile, i) => {
        const box = tile.getBoundingClientRect();
        const copy = tile.cloneNode(true);
        Object.assign(copy.style, { position: 'absolute', left: `${box.left - page.left}px`, top: `${box.top - page.top}px`, width: `${box.width}px`, height: `${box.height}px`, fontSize: getComputedStyle(tile).fontSize, margin: 0, zIndex: 6 });
        root.append(copy);
        falling.add(copy);
        const side = i % 2 ? 1 : -1;
        const gone = () => { copy.remove(); falling.delete(copy); };
        gsap.timeline({ delay: ((i * 5) % 6) * 0.045, onComplete: gone })
          .to(copy, { x: side * (14 + i * 7), rotation: side * (50 + i * 16), duration: 1, ease: 'none' }, 0)
          .to(copy, { y: -26, duration: 0.17, ease: 'power2.out' }, 0)
          .to(copy, { y: page.bottom - box.top + 90, duration: 0.8, ease: 'power2.in' }, 0.17);
      });
    },

    // The right code: the letter goes in, the flap closes, the seal is pressed on.
    close() {
      if (calm()) { shut(); return Promise.resolve(); }
      entrance?.progress(1);
      leaving?.progress(1);
      const timeline = gsap.timeline();
      timeline
        .to(find('seal'), { scale: 0, duration: 0.2, ease: 'power2.in' }, 0)
        .to(find('badge'), { scale: 0, autoAlpha: 0, duration: 0.2 }, 0)
        .to(find('letter'), { yPercent: 72, duration: 0.36, ease: 'power2.in' }, 0.02);
      turnFlap(timeline, false, 0.14);
      return timeline
        .fromTo(find('seal'), { scale: 2.5, opacity: 0, rotation: -28 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.24, ease: 'power3.in', immediateRender: false }, 0.46)
        .to(find('mail'), { scale: 0.955, duration: 0.08, ease: 'power2.out' }, 0.7)
        .to(find('mail'), { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
        .fromTo(find('ring'), { scale: 0.5, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, 0.7)
        .to(tiles(), { y: -14, duration: 0.15, stagger: 0.045, ease: 'power2.out' }, 0.72)
        .to(tiles(), { y: 0, duration: 0.3, stagger: 0.045, ease: 'bounce.out', clearProps: 'all' }, 0.87);
    },

    // Send again: this envelope leaves, and a new one comes.
    async swap() {
      if (calm()) return;
      entrance?.progress(1);
      const away = root.offsetWidth * 0.5 + find('mail').offsetWidth;
      const timeline = gsap.timeline();
      leaving = timeline;
      timeline
        .to(find('letter'), { yPercent: 72, duration: 0.28, ease: 'power2.in' }, 0)
        .to(find('badge'), { scale: 0, autoAlpha: 0, duration: 0.2 }, 0);
      turnFlap(timeline, false, 0.06);
      timeline
        .to(find('mail'), { x: away, rotation: 16, duration: 0.42, ease: 'power2.in' }, 0.5)
        .fromTo(find('mail'), { x: -away, rotation: -16 }, { x: 0, rotation: 0, duration: 0.6, ease: 'back.out(1.2)', immediateRender: false }, 0.98);
      openUp(timeline, 1.35);
      timeline.to(find('badge'), { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(3)' }, 2.05);
      await timeline;
    },

    stop() {
      entrance?.kill();
      leaving?.kill();
      falling.forEach((copy) => copy.remove());
      gsap.killTweensOf(root.querySelectorAll('*'));
    },
  };
}
